<script lang="ts">
	import { lineDiff, diffStats } from '$lib/tools/diff';

	let left = $state(`The quick brown fox\njumps over the lazy dog.\nLine three stays the same.`);
	let right = $state(
		`The quick brown fox\njumps over the very lazy dog.\nLine three stays the same.\nAdded fourth line.`
	);
	const diff = $derived(lineDiff(left, right));
	const stats = $derived(diffStats(diff));

	function swap() {
		const temp = left;
		left = right;
		right = temp;
	}
</script>

<div class="tool-workspace">
	<div class="tool-grid tool-grid--two">
		<div class="tool-field">
			<label for="diff-left">Original text</label>
			<textarea
				id="diff-left"
				class="tool-textarea"
				style="min-height:180px;"
				bind:value={left}
				spellcheck="false"
			></textarea>
		</div>
		<div class="tool-field">
			<label for="diff-right">Changed text</label>
			<textarea
				id="diff-right"
				class="tool-textarea"
				style="min-height:180px;"
				bind:value={right}
				spellcheck="false"
			></textarea>
		</div>
	</div>
	<div class="tool-row">
		<button type="button" class="tool-btn tool-btn--sm tool-btn--ghost" onclick={swap}
			>Swap texts</button
		>
		<button
			type="button"
			class="tool-btn tool-btn--sm tool-btn--ghost"
			onclick={() => {
				left = '';
				right = '';
			}}>Clear both</button
		>
		<span class="tool-muted"
			>+{stats.added} added · −{stats.removed} removed · {stats.unchanged} unchanged</span
		>
	</div>
	<div class="tool-panel">
		<div class="tool-panel__head"><span class="tool-panel__label">Line diff</span></div>
		<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
		<div class="diff-output" tabindex="0" role="region" aria-label="Line by line difference">
			{#if diff.length === 0}
				<p class="tool-muted">Add text to compare.</p>
			{:else}
				{#each diff as line, index (index)}
					<div class="diff-line diff-line--{line.type}">
						<span class="diff-marker" aria-hidden="true"
							>{line.type === 'add' ? '+' : line.type === 'remove' ? '−' : ' '}</span
						>
						<span class="diff-text">{line.text || ' '}</span>
					</div>
				{/each}
			{/if}
		</div>
	</div>
</div>

<style>
	.diff-output {
		max-height: 380px;
		overflow: auto;
		border: 1px solid var(--border);
		border-radius: 10px;
		background: var(--canvas);
		font-family: var(--font-mono);
		font-size: 12.5px;
		line-height: 1.65;
	}
	.diff-output:focus-visible {
		outline: 2px solid var(--focus);
		outline-offset: 2px;
	}
	.diff-line {
		display: grid;
		grid-template-columns: 26px minmax(0, 1fr);
		min-height: 26px;
	}
	.diff-line--add {
		background: color-mix(in srgb, var(--success) 12%, transparent);
	}
	.diff-line--remove {
		background: color-mix(in srgb, var(--error) 10%, transparent);
	}
	.diff-marker {
		text-align: center;
		color: var(--text-muted);
		user-select: none;
	}
	.diff-line--add .diff-marker {
		color: var(--success);
	}
	.diff-line--remove .diff-marker {
		color: var(--error);
	}
	.diff-text {
		padding-right: 12px;
		white-space: pre-wrap;
		overflow-wrap: anywhere;
		color: var(--text);
	}
</style>
