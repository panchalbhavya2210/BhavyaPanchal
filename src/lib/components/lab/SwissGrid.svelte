<script lang="ts">
	const rows = 4;
	const cols = 8;
	const cells = Array.from({ length: rows * cols }, (_, i) => i);
	const words = ['GRID', 'TYPE', 'FORM', 'SPACE', 'LINE', 'COLOR', 'MODULE', 'SWISS'];
	const accents = ['var(--p1)', 'var(--p2)', 'var(--p3)', 'var(--text)', 'var(--surface)'];
	let active = $state<number | null>(null);
	let tapped = $state<number[]>([]);

	function toggle(index: number) {
		tapped = tapped.includes(index) ? tapped.filter((x) => x !== index) : [...tapped, index];
	}

	function reset() {
		active = null;
		tapped = [];
	}
</script>

<div class="lab-toolbar">
	<div class="lab-toolbar__controls">
		<span class="lab-control">Hover, focus or tap cells · {tapped.length} marked</span>
	</div>
	<div class="tool-row">
		<button type="button" class="tool-btn tool-btn--sm tool-btn--ghost" onclick={reset}
			>Reset grid</button
		>
	</div>
</div>
<div class="swiss-stage" role="group" aria-label="Interactive Swiss grid experiment">
	{#each cells as cell (cell)}
		{@const isTapped = tapped.includes(cell)}
		{@const isActive = active === cell || isTapped}
		<button
			type="button"
			class="swiss-cell"
			class:is-active={isActive}
			style={isActive ? `--cell-accent:${accents[cell % accents.length]};` : ''}
			aria-pressed={isTapped}
			aria-label={`Grid cell ${cell + 1}${isActive ? `, ${words[cell % words.length]}` : ''}`}
			onpointerenter={() => (active = cell)}
			onpointerleave={() => (active = active === cell ? null : active)}
			onfocus={() => (active = cell)}
			onblur={() => (active = active === cell ? null : active)}
			onclick={() => toggle(cell)}
		>
			<span class="swiss-index">{String(cell + 1).padStart(2, '0')}</span>
			<span class="swiss-word">{isActive ? words[cell % words.length] : ''}</span>
		</button>
	{/each}
</div>

<style>
	.swiss-stage {
		display: grid;
		grid-template-columns: repeat(8, minmax(0, 1fr));
		border: 1px solid var(--border);
		border-radius: 16px;
		overflow: hidden;
		background: var(--border);
		gap: 1px;
	}
	.swiss-cell {
		position: relative;
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		justify-content: space-between;
		min-height: clamp(78px, 12vw, 132px);
		padding: 8px;
		border: 0;
		background: var(--canvas);
		color: var(--text-secondary);
		text-align: left;
		cursor: pointer;
		transition:
			background-color 240ms var(--ease-out-expo),
			color 240ms var(--ease-out-expo);
	}
	.swiss-cell:hover,
	.swiss-cell:focus-visible {
		outline: none;
		box-shadow: inset 0 0 0 2px var(--focus);
		z-index: 1;
	}
	.swiss-cell.is-active {
		background: var(--cell-accent, var(--text));
		color: var(--canvas);
	}
	.swiss-index {
		font-family: var(--font-mono);
		font-size: 9.5px;
		letter-spacing: 0.04em;
	}
	.swiss-word {
		font-family: var(--font-display);
		font-size: clamp(12px, 1.4vw, 18px);
		font-weight: 600;
		line-height: 1;
		letter-spacing: -0.04em;
	}
	@media (max-width: 47.999rem) {
		.swiss-stage {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}
</style>
