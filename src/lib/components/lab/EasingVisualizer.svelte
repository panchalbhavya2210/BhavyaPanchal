<script lang="ts">
	import CopyButton from '$lib/components/resource/CopyButton.svelte';

	const presets = [
		{ label: 'Ease out expo', v: [0.16, 1, 0.3, 1] },
		{ label: 'Ease', v: [0.25, 0.1, 0.25, 1] },
		{ label: 'Ease in-out', v: [0.42, 0, 0.58, 1] },
		{ label: 'Spring', v: [0.34, 1.45, 0.64, 1] },
		{ label: 'Anticipate', v: [0.68, -0.55, 0.27, 1.55] }
	] as const;

	let x1 = $state(0.16);
	let y1 = $state(1);
	let x2 = $state(0.3);
	let y2 = $state(1);
	let duration = $state(700);
	let run = $state(0);

	function apply(v: readonly number[]) {
		[x1, y1, x2, y2] = v;
		run++;
	}
	function reset() {
		[x1, y1, x2, y2] = [0.16, 1, 0.3, 1];
		duration = 700;
		run++;
	}
	const bezier = $derived(`cubic-bezier(${x1}, ${y1}, ${x2}, ${y2})`);
	const p1 = $derived({ x: 10 + x1 * 100, y: 110 - y1 * 100 });
	const p2 = $derived({ x: 10 + x2 * 100, y: 110 - y2 * 100 });
	const css = $derived(`transition: transform ${duration}ms ${bezier};`);
</script>

<div class="lab-toolbar">
	<div class="lab-toolbar__controls">
		{#each presets as preset (preset.label)}
			<button type="button" class="resource-search__chip" onclick={() => apply(preset.v)}
				>{preset.label}</button
			>
		{/each}
	</div>
	<div class="tool-row">
		<button type="button" class="tool-btn tool-btn--sm tool-btn--ghost" onclick={() => run++}
			>Replay</button
		>
		<button type="button" class="tool-btn tool-btn--sm tool-btn--ghost" onclick={reset}
			>Reset</button
		>
	</div>
</div>

<div class="ease-lab-grid">
	<div class="ease-lab-graph">
		<svg viewBox="0 -50 120 180" class="ease-svg" role="img" aria-label={`Curve ${bezier}`}>
			<rect x="10" y="10" width="100" height="100" fill="none" stroke="var(--border)" />
			<path
				d={`M 10 110 C ${p1.x} ${p1.y}, ${p2.x} ${p2.y}, 110 10`}
				fill="none"
				stroke="var(--link-accent)"
				stroke-width="3"
			/>
			<circle cx={p1.x} cy={p1.y} r="6" fill="var(--p1)" />
			<circle cx={p2.x} cy={p2.y} r="6" fill="var(--p3)" />
			<line
				x1="10"
				y1="110"
				x2={p1.x}
				y2={p1.y}
				stroke="var(--border-interactive)"
				stroke-dasharray="3 3"
			/>
			<line
				x1="110"
				y1="10"
				x2={p2.x}
				y2={p2.y}
				stroke="var(--border-interactive)"
				stroke-dasharray="3 3"
			/>
		</svg>
		<div class="ease-sliders">
			{#each [{ label: 'x1', key: 'x1', value: x1, min: 0, max: 1 }, { label: 'y1', key: 'y1', value: y1, min: -0.5, max: 1.5 }, { label: 'x2', key: 'x2', value: x2, min: 0, max: 1 }, { label: 'y2', key: 'y2', value: y2, min: -0.5, max: 1.5 }] as item (item.key)}
				<label class="lab-control">
					{item.label} · {item.key === 'x1'
						? x1
						: item.key === 'y1'
							? y1
							: item.key === 'x2'
								? x2
								: y2}
					<input
						type="range"
						min={item.min}
						max={item.max}
						step="0.01"
						value={item.value}
						oninput={(event) => {
							const value = Number(event.currentTarget.value);
							if (item.key === 'x1') x1 = value;
							else if (item.key === 'y1') y1 = value;
							else if (item.key === 'x2') x2 = value;
							else y2 = value;
							run++;
						}}
					/>
				</label>
			{/each}
			<label class="lab-control"
				>Duration · {duration}ms
				<input
					type="range"
					min="200"
					max="1800"
					step="50"
					bind:value={duration}
					oninput={() => run++}
				/></label
			>
		</div>
	</div>
	<div class="ease-lab-preview">
		<div class="ease-track">
			{#key run}
				<span
					class="ease-dot"
					style={`animation-duration:${duration}ms; animation-timing-function:${bezier};`}
				></span>
			{/key}
		</div>
		<div class="ease-preview-bars">
			{#key run}
				<span style={`animation-duration:${duration}ms; animation-timing-function:${bezier};`}
				></span>
				<span
					style={`animation-duration:${duration}ms; animation-timing-function:${bezier}; animation-delay:80ms;`}
				></span>
				<span
					style={`animation-duration:${duration}ms; animation-timing-function:${bezier}; animation-delay:160ms;`}
				></span>
			{/key}
		</div>
		<div class="tool-panel" style="margin-top:14px;">
			<div class="tool-panel__head">
				<span class="tool-panel__label">CSS output</span>
				<CopyButton text={css} label="Copy CSS" resourceId="easing-visualizer" />
			</div>
			<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
			<pre class="tool-output" tabindex="0">{css}</pre>
		</div>
	</div>
</div>

<style>
	.ease-lab-grid {
		display: grid;
		grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
		gap: 20px;
	}
	.ease-lab-graph,
	.ease-lab-preview {
		border: 1px solid var(--border);
		border-radius: 14px;
		padding: 16px;
		background: var(--surface);
	}
	.ease-svg {
		width: min(100%, 270px);
		display: block;
		margin: 0 auto;
	}
	.ease-sliders {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 10px 18px;
		margin-top: 12px;
	}
	.ease-track {
		position: relative;
		height: 48px;
		border: 1px solid var(--border);
		border-radius: 999px;
		background: var(--canvas);
		overflow: hidden;
		container-type: inline-size;
	}
	.ease-dot {
		position: absolute;
		top: 8px;
		left: 8px;
		width: 30px;
		height: 30px;
		border-radius: 50%;
		background: linear-gradient(135deg, var(--p1), var(--p2), var(--p3));
		animation-name: ease-lab-move;
		animation-fill-mode: both;
	}
	@keyframes ease-lab-move {
		to {
			transform: translateX(calc(100cqw - 46px));
		}
	}
	.ease-preview-bars {
		display: flex;
		flex-direction: column;
		gap: 8px;
		margin-top: 16px;
	}
	.ease-preview-bars span {
		height: 8px;
		width: 40%;
		border-radius: 999px;
		background: var(--text);
		animation-name: ease-lab-bar;
		animation-fill-mode: both;
	}
	.ease-preview-bars span:nth-child(2) {
		background: var(--p1);
	}
	.ease-preview-bars span:nth-child(3) {
		background: var(--p3);
	}
	@keyframes ease-lab-bar {
		from {
			transform: translateX(0);
		}
		to {
			transform: translateX(230px);
		}
	}
	@media (max-width: 63.999rem) {
		.ease-lab-grid {
			grid-template-columns: minmax(0, 1fr);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.ease-dot,
		.ease-preview-bars span {
			animation-duration: 0.01ms !important;
		}
	}
</style>
