<script lang="ts">
	import CopyButton from '$lib/components/resource/CopyButton.svelte';

	let mode = $state<'repeat' | 'auto-fit'>('repeat');
	let columns = $state(3);
	let rows = $state(1);
	let minWidth = $state(220);
	let gap = $state(24);
	let rowSize = $state(120);
	let rowMode = $state<'fixed' | 'auto'>('fixed');

	const columnValue = $derived.by(() => {
		const n = Math.min(8, Math.max(1, Math.round(columns)));
		if (mode === 'auto-fit')
			return `repeat(auto-fit, minmax(min(100%, ${Math.max(80, minWidth)}px), 1fr))`;
		return `repeat(${n}, minmax(0, 1fr))`;
	});
	const rowValue = $derived.by(() => {
		const n = Math.min(6, Math.max(1, Math.round(rows)));
		if (rowMode === 'auto') return 'auto';
		return `repeat(${n}, minmax(${Math.max(40, rowSize)}px, auto))`;
	});

	const css = $derived(
		`display: grid;\ngrid-template-columns: ${columnValue};\ngrid-template-rows: ${rowValue};\ngap: ${Math.max(0, gap)}px;`
	);
	const columnCount = $derived(
		mode === 'auto-fit' ? 4 : Math.min(8, Math.max(1, Math.round(columns)))
	);
	const rowCount = $derived(mode === 'auto-fit' ? 1 : Math.min(6, Math.max(1, Math.round(rows))));
	const cellCount = $derived(mode === 'auto-fit' ? 6 : Math.max(1, columnCount * rowCount));

	function reset() {
		mode = 'repeat';
		columns = 3;
		rows = 1;
		minWidth = 220;
		gap = 24;
		rowSize = 120;
		rowMode = 'fixed';
	}
</script>

<div class="tool-workspace">
	<div class="tool-grid tool-grid--two">
		<div class="tool-panel">
			<div class="tool-panel__head">
				<span class="tool-panel__label">Grid settings</span>
				<button type="button" class="tool-btn tool-btn--sm tool-btn--ghost" onclick={reset}
					>Reset</button
				>
			</div>
			<div class="tool-stack">
				<div class="tool-field">
					<label for="grid-mode">Column track mode</label>
					<select id="grid-mode" class="tool-select" bind:value={mode}>
						<option value="repeat">Fixed column count</option>
						<option value="auto-fit">Responsive auto-fit</option>
					</select>
				</div>
				{#if mode === 'repeat'}
					<div class="tool-grid tool-grid--two" style="gap:10px;">
						<div class="tool-field">
							<label for="grid-col">Columns · {columns}</label>
							<input
								id="grid-col"
								class="tool-range"
								type="range"
								min="1"
								max="8"
								bind:value={columns}
							/>
						</div>
						<div class="tool-field">
							<label for="grid-row">Rows · {rows}</label>
							<input
								id="grid-row"
								class="tool-range"
								type="range"
								min="1"
								max="6"
								bind:value={rows}
							/>
						</div>
					</div>
				{:else}
					<div class="tool-field">
						<label for="grid-min">Minimum column width · {minWidth}px</label>
						<input
							id="grid-min"
							class="tool-range"
							type="range"
							min="120"
							max="360"
							step="10"
							bind:value={minWidth}
						/>
					</div>
				{/if}
				<div class="tool-grid tool-grid--two" style="gap:10px;">
					<div class="tool-field">
						<label for="grid-gap">Gap · {gap}px</label>
						<input
							id="grid-gap"
							class="tool-range"
							type="range"
							min="0"
							max="64"
							bind:value={gap}
						/>
					</div>
					<div class="tool-field">
						<label for="grid-row-mode">Row sizing</label>
						<select id="grid-row-mode" class="tool-select" bind:value={rowMode}>
							<option value="fixed">Fixed minimum height</option>
							<option value="auto">Auto</option>
						</select>
					</div>
				</div>
				{#if rowMode === 'fixed' && mode === 'repeat'}
					<div class="tool-field">
						<label for="grid-row-size">Minimum row height · {rowSize}px</label>
						<input
							id="grid-row-size"
							class="tool-range"
							type="range"
							min="60"
							max="260"
							step="10"
							bind:value={rowSize}
						/>
					</div>
				{/if}
			</div>
		</div>

		<div class="tool-stack">
			<div class="tool-panel">
				<div class="tool-panel__head"><span class="tool-panel__label">Preview</span></div>
				<div
					class="grid-preview"
					style={`display:grid; grid-template-columns:${columnValue}; grid-template-rows:${mode === 'repeat' ? rowValue : 'auto'}; gap:${Math.max(0, gap)}px;`}
				>
					{#each Array.from({ length: cellCount }, (_, i) => i) as cell (cell)}
						<div class="grid-preview__cell">{cell + 1}</div>
					{/each}
				</div>
			</div>
			<div class="tool-panel">
				<div class="tool-panel__head">
					<span class="tool-panel__label">CSS output</span>
					<CopyButton text={css} label="Copy CSS" resourceId="grid-generator" />
				</div>
				<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
				<pre class="tool-output" tabindex="0">{css}</pre>
			</div>
		</div>
	</div>
</div>

<style>
	.grid-preview {
		min-height: 220px;
		padding: 4px;
	}
	.grid-preview__cell {
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 64px;
		border: 1px solid var(--border-interactive);
		border-radius: 8px;
		background: color-mix(in srgb, var(--surface) 70%, transparent);
		color: var(--text-secondary);
		font-family: var(--font-mono);
		font-size: 11px;
	}
</style>
