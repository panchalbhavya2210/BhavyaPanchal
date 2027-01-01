<script lang="ts">
	import { onMount } from 'svelte';
	import CopyButton from '$lib/components/resource/CopyButton.svelte';
	import { PALETTES, PALETTE_BY_DAY, getPaletteForDay, type PaletteId } from '$lib/palettes';

	let selected = $state<PaletteId>('afterglow');
	const palette = $derived(PALETTES[selected]);
	const currentDay = $derived(
		PALETTE_BY_DAY.map((id, index) => ({ id, index, day: PALETTES[id].weekday }))
	);
	let todayId = $state<PaletteId | null>(null);

	onMount(() => {
		todayId = getPaletteForDay(new Date().getDay()).id;
	});

	const css = $derived(
		`:root {\n  --p1: ${palette.art[0]};\n  --p2: ${palette.art[1]};\n  --p3: ${palette.art[2]};\n  --t1: ${palette.lightText[0]};\n  --t2: ${palette.lightText[1]};\n  --t3: ${palette.lightText[2]};\n}`
	);
</script>

<div class="lab-toolbar">
	<div class="lab-toolbar__controls">
		{#each currentDay as day (day.id)}
			<button
				type="button"
				class="resource-search__chip"
				class:is-active={selected === day.id}
				onclick={() => (selected = day.id)}
			>
				{day.day.slice(0, 3)}{#if todayId === day.id}
					· today{/if}
			</button>
		{/each}
	</div>
	<div class="tool-row">
		<button
			type="button"
			class="tool-btn tool-btn--sm tool-btn--ghost"
			onclick={() => (selected = 'afterglow')}>Reset</button
		>
	</div>
</div>

<div
	class="palette-stage"
	style={`background: linear-gradient(110deg, ${palette.art[0]}, ${palette.art[1]}, ${palette.art[2]});`}
>
	<div class="palette-card">
		<p class="type-label" style="color:var(--text-muted);">Weekday palette</p>
		<h2 class="palette-heading" style={`color:${palette.lightText[0]};`}>
			{palette.weekday}<span>.</span>
		</h2>
		<div class="palette-swatches">
			{#each [palette.art[0], palette.art[1], palette.art[2]] as color, i (i)}
				<div class="palette-swatch-row">
					<span class="palette-dot" style={`background:${color};`}></span>
					<span class="tool-mono">{color}</span>
				</div>
			{/each}
		</div>
		<div class="palette-swatches">
			{#each [palette.lightText[0], palette.lightText[1], palette.lightText[2]] as color, i (i)}
				<div class="palette-swatch-row">
					<span class="palette-dot" style={`background:${color};`}></span>
					<span class="tool-mono">{color}</span>
				</div>
			{/each}
		</div>
	</div>
</div>
<div class="tool-panel" style="margin-top:12px;">
	<div class="tool-panel__head">
		<span class="tool-panel__label">CSS variables</span>
		<CopyButton text={css} label="Copy variables" resourceId="day-palette" />
	</div>
	<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
	<pre class="tool-output" tabindex="0">{css}</pre>
</div>

<style>
	.palette-stage {
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: min(56vh, 440px);
		padding: 24px;
		border-radius: 16px;
		border: 1px solid var(--border);
		transition: background 500ms var(--ease-out-expo);
	}
	.palette-card {
		width: min(100%, 440px);
		padding: 22px;
		border: 1px solid rgba(255, 255, 255, 0.4);
		border-radius: 16px;
		background: rgba(255, 255, 255, 0.82);
		backdrop-filter: blur(18px);
		box-shadow: 0 24px 50px -30px rgba(0, 0, 0, 0.35);
	}
	.palette-heading {
		margin-top: 6px;
		font-family: var(--font-display);
		font-size: clamp(36px, 5vw, 52px);
		font-weight: 500;
		line-height: 1;
		letter-spacing: -0.05em;
	}
	.palette-swatches {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 8px;
		margin-top: 18px;
	}
	.palette-swatch-row {
		display: flex;
		flex-direction: column;
		gap: 5px;
		color: var(--text-secondary);
	}
	.palette-dot {
		height: 32px;
		border-radius: 7px;
		border: 1px solid rgba(16, 16, 16, 0.12);
	}
</style>
