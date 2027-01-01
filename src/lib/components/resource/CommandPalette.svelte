<script lang="ts">
	import { tick } from 'svelte';
	import { goto } from '$app/navigation';
	import Search from '@lucide/svelte/icons/search';
	import X from '@lucide/svelte/icons/x';
	import { loadSearchIndex, type SearchItem, type SearchKind } from '$lib/search';
	import { trackEvent } from '$lib/analytics';

	const kindOrder: SearchKind[] = [
		'Tool',
		'Project',
		'Snippet',
		'Guide',
		'Experiment',
		'Blog',
		'Service',
		'Bookmark',
		'Page'
	];

	let open = $state(false);
	let query = $state('');
	let items = $state<SearchItem[]>([]);
	let loading = $state(false);
	let loaded = $state(false);
	let activeIndex = $state(0);
	let inputEl = $state<HTMLInputElement | null>(null);
	let dialogEl = $state<HTMLDivElement | null>(null);
	let triggerBeforeOpen: HTMLElement | null = null;

	const filtered = $derived.by(() => {
		const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
		const groups: Array<{ kind: SearchKind; items: SearchItem[] }> = [];
		if (!tokens.length) {
			// Curated suggestions when the query is empty.
			for (const item of items) {
				if (item.kind === 'Bookmark') continue;
				let group = groups.find((entry) => entry.kind === item.kind);
				if (!group) {
					group = { kind: item.kind, items: [] };
					groups.push(group);
				}
				if (group.items.length < 3) group.items.push(item);
			}
			return groups.sort((a, b) => kindOrder.indexOf(a.kind) - kindOrder.indexOf(b.kind));
		}
		const scored = items
			.map((item) => {
				const title = item.title.toLowerCase();
				const haystack = `${item.title} ${item.description} ${item.tags.join(' ')}`.toLowerCase();
				if (!tokens.every((token) => haystack.includes(token))) return null;
				let score = 0;
				for (const token of tokens) {
					if (title === token) score += 14;
					else if (title.startsWith(token)) score += 10;
					else if (title.includes(token)) score += 6;
					else if (item.tags.some((tag) => tag.toLowerCase().includes(token))) score += 3;
					else score += 1;
				}
				return { item, score };
			})
			.filter((entry): entry is { item: SearchItem; score: number } => Boolean(entry))
			.sort((a, b) => b.score - a.score);
		for (const { item } of scored) {
			let group = groups.find((entry) => entry.kind === item.kind);
			if (!group) {
				group = { kind: item.kind, items: [] };
				groups.push(group);
			}
			if (group.items.length < 5) group.items.push(item);
		}
		return groups.sort((a, b) => kindOrder.indexOf(a.kind) - kindOrder.indexOf(b.kind));
	});

	const flat = $derived(filtered.flatMap((group) => group.items));
	const activeItem = $derived(flat[activeIndex] ?? null);
	const grouped = $derived.by(() => {
		let index = 0;
		return filtered.map((group) => ({
			kind: group.kind,
			items: group.items.map((item) => ({ item, index: index++ }))
		}));
	});

	$effect(() => {
		// Keep the active option visible when navigating with arrow keys.
		if (!open || activeIndex < 0) return;
		const el = dialogEl?.querySelector<HTMLElement>(`[data-result-index="${activeIndex}"]`);
		el?.scrollIntoView({ block: 'nearest' });
	});

	async function ensureIndex() {
		if (loaded || loading) return;
		loading = true;
		try {
			items = await loadSearchIndex();
			loaded = true;
		} finally {
			loading = false;
		}
	}

	async function openPalette() {
		if (open) return;
		triggerBeforeOpen =
			document.activeElement instanceof HTMLElement ? document.activeElement : null;
		open = true;
		activeIndex = 0;
		document.body.style.overflow = 'hidden';
		await ensureIndex();
		await tick();
		inputEl?.focus();
	}

	function closePalette(restoreFocus = true) {
		if (!open) return;
		open = false;
		document.body.style.overflow = '';
		if (restoreFocus) triggerBeforeOpen?.focus();
	}

	function updateQuery(value: string) {
		query = value;
		activeIndex = 0;
	}

	function selectItem(item: SearchItem) {
		trackEvent('site_search', { surface: 'command_palette', result_kind: item.kind });
		closePalette(false);
		if (/^https?:\/\//i.test(item.url)) window.open(item.url, '_blank', 'noopener,noreferrer');
		else goto(item.url);
	}

	function onKeydown(event: KeyboardEvent) {
		if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
			event.preventDefault();
			if (open) closePalette();
			else void openPalette();
			return;
		}
		if (!open) return;
		if (event.key === 'Escape') {
			event.preventDefault();
			closePalette();
		} else if (event.key === 'ArrowDown') {
			event.preventDefault();
			activeIndex = flat.length ? (activeIndex + 1) % flat.length : 0;
		} else if (event.key === 'ArrowUp') {
			event.preventDefault();
			activeIndex = flat.length ? (activeIndex - 1 + flat.length) % flat.length : 0;
		} else if (event.key === 'Enter' && activeItem) {
			event.preventDefault();
			selectItem(activeItem);
		} else if (event.key === 'Tab' && dialogEl) {
			// Keep keyboard focus inside the dialog while open.
			const focusable = Array.from(
				dialogEl.querySelectorAll<HTMLElement>(
					'input, button, a[href], [tabindex]:not([tabindex="-1"])'
				)
			).filter((el) => !el.hasAttribute('disabled'));
			if (!focusable.length) return;
			const first = focusable[0];
			const last = focusable[focusable.length - 1];
			if (event.shiftKey && document.activeElement === first) {
				event.preventDefault();
				last.focus();
			} else if (!event.shiftKey && document.activeElement === last) {
				event.preventDefault();
				first.focus();
			}
		}
	}

	$effect(() => {
		const onOpenEvent = () => void openPalette();
		window.addEventListener('bp:open-search', onOpenEvent);
		window.addEventListener('keydown', onKeydown);
		return () => {
			window.removeEventListener('bp:open-search', onOpenEvent);
			window.removeEventListener('keydown', onKeydown);
			document.body.style.overflow = '';
		};
	});
</script>

{#if open}
	<div
		class="command-palette"
		role="presentation"
		onclick={(event) => {
			if (event.target === event.currentTarget) closePalette();
		}}
	>
		<div
			class="command-palette__dialog"
			bind:this={dialogEl}
			role="dialog"
			aria-modal="true"
			aria-label="Site search"
		>
			<div class="command-palette__head">
				<Search
					size={18}
					strokeWidth={1.7}
					aria-hidden="true"
					style="color: var(--text-muted); flex: none;"
				/>
				<input
					bind:this={inputEl}
					type="search"
					value={query}
					oninput={(event) => updateQuery(event.currentTarget.value)}
					placeholder="Search tools, projects, snippets, guides…"
					aria-label="Search site"
					autocomplete="off"
					spellcheck="false"
				/>
				<button
					type="button"
					class="command-palette__close"
					onclick={() => closePalette()}
					aria-label="Close search"
				>
					<X size={17} strokeWidth={1.8} aria-hidden="true" />
				</button>
			</div>

			<div class="command-palette__results">
				{#if loading || (!loaded && query)}
					<p class="command-palette__empty">Loading search index…</p>
				{:else if flat.length === 0}
					<p class="command-palette__empty">
						No results for “{query}”. Try a tool name, topic or page.
					</p>
				{:else}
					{#each grouped as group (group.kind)}
						<p class="command-palette__group-label">
							{group.kind === 'Page'
								? 'Pages'
								: group.kind === 'Tool'
									? 'Tools'
									: group.kind === 'Project'
										? 'Projects'
										: group.kind === 'Snippet'
											? 'Snippets'
											: group.kind === 'Guide'
												? 'Guides'
												: group.kind === 'Experiment'
													? 'Experiments'
													: group.kind === 'Service'
														? 'Services'
														: group.kind === 'Bookmark'
															? 'Bookmarks'
															: 'Blog'}
						</p>
						{#each group.items as entry (entry.item.url)}
							{@const index = entry.index}
							{@const item = entry.item}
							<button
								type="button"
								class="command-palette__item"
								class:is-active={activeIndex === index}
								data-result-index={index}
								onclick={() => selectItem(item)}
								onmouseenter={() => (activeIndex = index)}
							>
								<span class="command-palette__item-title"
									>{item.title}<br /><span
										class="tool-muted"
										style="font-size:11.5px; font-family:var(--font-body);">{item.description}</span
									></span
								>
								<span class="command-palette__item-meta">{item.kind}</span>
							</button>
						{/each}
					{/each}
				{/if}
			</div>

			<div class="command-palette__foot">
				<span><span class="tool-kbd">↑</span> <span class="tool-kbd">↓</span> navigate</span>
				<span><span class="tool-kbd">Enter</span> open</span>
				<span><span class="tool-kbd">Esc</span> close</span>
				<span style="margin-left:auto;">Search stays on your device</span>
			</div>
		</div>
	</div>
{/if}
