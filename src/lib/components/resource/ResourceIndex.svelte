<script lang="ts">
	import { onMount } from 'svelte';
	import Search from '@lucide/svelte/icons/search';
	import X from '@lucide/svelte/icons/x';
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import ExternalLink from '@lucide/svelte/icons/external-link';
	import FavoriteButton from './FavoriteButton.svelte';
	import { getFavorites, subscribeStorage, type FavoriteKind } from '$lib/storage';
	import { socialDateLabel } from '$lib/tools/format';

	export type ResourceIndexItem = {
		slug: string;
		title: string;
		shortDescription: string;
		description?: string;
		href: string;
		category: string;
		tags: readonly string[];
		publishedAt: string;
		updatedAt: string;
		featured?: boolean;
		meta?: string;
		external?: boolean;
	};

	let {
		items,
		categories = [],
		favoriteKind,
		placeholder = 'Search…',
		showDate = false,
		searchLabel = 'Search resources'
	}: {
		items: readonly ResourceIndexItem[];
		categories?: readonly string[];
		favoriteKind?: FavoriteKind;
		placeholder?: string;
		showDate?: boolean;
		searchLabel?: string;
	} = $props();

	let query = $state('');
	let activeCategory = $state('All');
	let savedOnly = $state(false);
	let favorites = $state<string[]>([]);

	onMount(() => {
		const refresh = () => {
			favorites = getFavorites()
				.filter((entry) => !favoriteKind || entry.kind === favoriteKind)
				.map((entry) => entry.slug);
		};
		refresh();
		return subscribeStorage(refresh);
	});

	const allCategories = $derived(['All', ...categories.filter((c) => c !== 'All')]);
	const hasSaved = $derived(
		favoriteKind ? items.some((item) => favorites.includes(item.slug)) : false
	);

	const filtered = $derived.by(() => {
		const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
		return items.filter((item) => {
			if (activeCategory !== 'All' && item.category !== activeCategory) return false;
			if (savedOnly && favoriteKind && !favorites.includes(item.slug)) return false;
			if (!tokens.length) return true;
			const haystack = [
				item.title,
				item.shortDescription,
				item.description ?? '',
				item.category,
				item.meta ?? '',
				...item.tags
			]
				.join(' ')
				.toLowerCase();
			return tokens.every((token) => haystack.includes(token));
		});
	});

	function clearFilters() {
		query = '';
		activeCategory = 'All';
		savedOnly = false;
	}
</script>

<div class="resource-search">
	<div class="resource-search__bar">
		<Search
			size={17}
			strokeWidth={1.7}
			aria-hidden="true"
			style="color: var(--text-muted); flex: none;"
		/>
		<input
			type="search"
			bind:value={query}
			{placeholder}
			aria-label={searchLabel}
			autocomplete="off"
			spellcheck="false"
		/>
		{#if query}
			<button
				type="button"
				class="tool-btn tool-btn--sm tool-btn--ghost"
				onclick={() => (query = '')}
				aria-label="Clear search"
			>
				<X size={13} aria-hidden="true" />
			</button>
		{/if}
	</div>

	{#if allCategories.length > 1 || (favoriteKind && hasSaved)}
		<div class="resource-search__filters" role="group" aria-label="Filter resources">
			{#each allCategories as category (category)}
				<button
					type="button"
					class="resource-search__chip"
					class:is-active={activeCategory === category}
					aria-pressed={activeCategory === category}
					onclick={() => (activeCategory = category)}
				>
					{category}
				</button>
			{/each}
			{#if favoriteKind && hasSaved}
				<button
					type="button"
					class="resource-search__chip"
					class:is-active={savedOnly}
					aria-pressed={savedOnly}
					onclick={() => (savedOnly = !savedOnly)}
				>
					Saved
				</button>
			{/if}
		</div>
	{/if}

	<p class="resource-search__count" role="status">
		{filtered.length}
		{filtered.length === 1 ? 'result' : 'results'}
	</p>
</div>

{#if filtered.length === 0}
	<div class="resource-empty">
		<p>No resources match {query ? `“${query}”` : 'the current filters'}.</p>
		<button type="button" class="tool-btn tool-btn--sm tool-btn--ghost" onclick={clearFilters}
			>Clear filters</button
		>
	</div>
{:else}
	<ul class="resource-grid">
		{#each filtered as item (item.slug)}
			<li class="resource-index-item">
				<div class="resource-index-row">
					<a
						class="resource-index-link"
						href={item.href}
						target={item.external ? '_blank' : undefined}
						rel={item.external ? 'noopener noreferrer' : undefined}
					>
						<div class="resource-index-meta">
							<span>{item.category}</span>
							{#if showDate}
								<span>Updated {socialDateLabel(item.updatedAt)}</span>
							{/if}
							{#if item.featured}
								<span class="resource-featured-mark">Featured</span>
							{/if}
						</div>
						<div>
							<h2 class="resource-index-title">
								{item.title}
								{#if item.external}
									<ExternalLink
										size={15}
										strokeWidth={1.7}
										aria-hidden="true"
										style="display:inline; vertical-align:-2px; margin-left:5px;"
									/>
								{:else}
									<ArrowUpRight
										size={15}
										strokeWidth={1.7}
										aria-hidden="true"
										style="display:inline; vertical-align:-2px; margin-left:5px;"
									/>
								{/if}
							</h2>
							<p class="resource-index-desc">{item.shortDescription}</p>
							<div class="resource-index-foot">
								<div class="resource-tags" aria-label="Tags">
									{#each item.tags.slice(0, 5) as tag (tag)}
										<span class="resource-tag">{tag}</span>
									{/each}
								</div>
								{#if item.meta}
									<span class="resource-index-meta">{item.meta}</span>
								{/if}
							</div>
						</div>
					</a>
					{#if favoriteKind}
						<div class="resource-index-save">
							<FavoriteButton kind={favoriteKind} slug={item.slug} compact />
						</div>
					{/if}
				</div>
			</li>
		{/each}
	</ul>
{/if}

<style>
	.resource-search__count {
		margin: 0;
		color: var(--text-muted);
		font-family: var(--font-mono);
		font-size: 10.5px;
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}

	.resource-index-row {
		position: relative;
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		align-items: start;
		gap: 12px;
	}

	.resource-index-row .resource-index-link {
		grid-column: 1 / -1;
		grid-row: 1;
		padding-right: 48px;
	}

	.resource-index-save {
		grid-column: 2;
		grid-row: 1;
		align-self: start;
		margin-top: 12px;
		margin-right: 4px;
		z-index: 1;
	}

	.resource-empty .tool-btn {
		margin-top: 14px;
	}

	@media (min-width: 48rem) {
		.resource-index-row .resource-index-link {
			grid-template-columns: minmax(150px, 0.32fr) minmax(0, 1fr);
			column-gap: 36px;
		}
	}
</style>
