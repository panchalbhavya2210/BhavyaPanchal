<script lang="ts">
	import CopyButton from '$lib/components/resource/CopyButton.svelte';

	const cases = [
		{ id: 'lower', label: 'lowercase' },
		{ id: 'upper', label: 'UPPERCASE' },
		{ id: 'title', label: 'Title Case' },
		{ id: 'sentence', label: 'Sentence case' },
		{ id: 'camel', label: 'camelCase' },
		{ id: 'pascal', label: 'PascalCase' },
		{ id: 'snake', label: 'snake_case' },
		{ id: 'kebab', label: 'kebab-case' },
		{ id: 'constant', label: 'CONSTANT_CASE' }
	] as const;
	type CaseId = (typeof cases)[number]['id'];

	let input = $state('User profile name');
	let active = $state<CaseId>('camel');

	function wordsOf(value: string): string[] {
		return value
			.replace(/([a-z0-9])([A-Z])/g, '$1 $2')
			.replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
			.split(/[^A-Za-z0-9]+/)
			.filter(Boolean);
	}

	function convert(value: string, id: CaseId): string {
		if (!value) return '';
		if (id === 'lower') return value.toLowerCase();
		if (id === 'upper') return value.toUpperCase();
		if (id === 'title') return value.toLowerCase().replace(/\b\w/g, (char) => char.toUpperCase());
		if (id === 'sentence') {
			const lower = value.toLowerCase();
			return lower.charAt(0).toUpperCase() + lower.slice(1);
		}
		const words = wordsOf(value);
		if (id === 'camel')
			return words
				.map((word, i) =>
					i === 0 ? word.toLowerCase() : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
				)
				.join('');
		if (id === 'pascal')
			return words
				.map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
				.join('');
		if (id === 'snake') return words.map((word) => word.toLowerCase()).join('_');
		if (id === 'kebab') return words.map((word) => word.toLowerCase()).join('-');
		return words.map((word) => word.toUpperCase()).join('_');
	}

	const outputs = $derived(cases.map((item) => ({ ...item, value: convert(input, item.id) })));
	const current = $derived(outputs.find((item) => item.id === active) ?? outputs[0]);
</script>

<div class="tool-workspace">
	<div class="tool-panel">
		<div class="tool-panel__head">
			<span class="tool-panel__label">Text input</span>
			<button
				type="button"
				class="tool-btn tool-btn--sm tool-btn--ghost"
				onclick={() => (input = '')}>Clear</button
			>
		</div>
		<label class="visually-hidden" for="case-input">Text to convert</label>
		<textarea
			id="case-input"
			class="tool-textarea tool-textarea--wrap"
			style="min-height:90px;"
			bind:value={input}
			placeholder="Type text or an identifier..."
		></textarea>
		<div class="tool-row" style="margin-top:12px;">
			<span class="tool-muted">Select target case:</span>
		</div>
		<div class="resource-search__filters" style="margin-top:8px;">
			{#each cases as item (item.id)}
				<button
					type="button"
					class="resource-search__chip"
					class:is-active={active === item.id}
					aria-pressed={active === item.id}
					onclick={() => (active = item.id)}>{item.label}</button
				>
			{/each}
		</div>
		<div class="tool-field" style="margin-top:14px;">
			<span class="tool-label">Result · {current.label}</span>
			<div class="tool-row">
				<code
					class="tool-code"
					style="flex:1; padding:12px; min-height:44px; white-space:pre-wrap; overflow-wrap:anywhere;"
					>{current.value || '—'}</code
				>
				<CopyButton text={current.value} label="Copy" resourceId="case-converter" />
			</div>
		</div>
	</div>
	<div class="tool-panel">
		<div class="tool-panel__head"><span class="tool-panel__label">All conversions</span></div>
		<div class="tool-stack">
			{#each outputs as item (item.id)}
				<div class="case-row">
					<span class="tool-panel__label">{item.label}</span>
					<div class="tool-row" style="justify-content:space-between;">
						<code class="tool-mono" style="color:var(--text); overflow-wrap:anywhere;"
							>{item.value || '—'}</code
						>
						<CopyButton text={item.value} label="Copy" resourceId="case-converter" />
					</div>
				</div>
			{/each}
		</div>
	</div>
</div>

<style>
	.case-row {
		display: flex;
		flex-direction: column;
		gap: 5px;
		padding-bottom: 10px;
		border-bottom: 1px solid var(--border);
	}
	.case-row:last-child {
		border-bottom: 0;
		padding-bottom: 0;
	}
</style>
