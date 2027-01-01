<script lang="ts">
	import CopyButton from '$lib/components/resource/CopyButton.svelte';

	const presets = [
		{ label: 'Linear', v: [0, 0, 1, 1] },
		{ label: 'Ease', v: [0.25, 0.1, 0.25, 1] },
		{ label: 'Ease in', v: [0.42, 0, 1, 1] },
		{ label: 'Ease out', v: [0, 0, 0.58, 1] },
		{ label: 'Ease in-out', v: [0.42, 0, 0.58, 1] },
		{ label: 'Out expo', v: [0.16, 1, 0.3, 1] },
		{ label: 'Spring-ish', v: [0.34, 1.45, 0.64, 1] },
		{ label: 'Anticipate', v: [0.68, -0.55, 0.27, 1.55] }
	] as const;

	let x1 = $state(0.16);
	let y1 = $state(1);
	let x2 = $state(0.3);
	let y2 = $state(1);
	let duration = $state(700);
	let runKey = $state(0);
	let dragging = $state<'p1' | 'p2' | null>(null);
	let svgEl = $state<SVGSVGElement | null>(null);

	const bezier = $derived(`cubic-bezier(${x1}, ${y1}, ${x2}, ${y2})`);
	const declaration = $derived(
		`transition-timing-function: ${bezier};\ntransition-duration: ${duration}ms;`
	);
	const fullExample = $derived(`transition: transform ${duration}ms ${bezier};`);

	const p1 = $derived({ x: 10 + x1 * 100, y: 110 - y1 * 100 });
	const p2 = $derived({ x: 10 + x2 * 100, y: 110 - y2 * 100 });

	function setValue(which: 'x1' | 'y1' | 'x2' | 'y2', value: number) {
		const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
		if (which === 'x1') x1 = clamp(value, 0, 1);
		else if (which === 'x2') x2 = clamp(value, 0, 1);
		else if (which === 'y1') y1 = clamp(value, -0.5, 1.5);
		else y2 = clamp(value, -0.5, 1.5);
		runKey++;
	}

	function applyPreset(values: readonly number[]) {
		[x1, y1, x2, y2] = values;
		runKey++;
	}

	function svgPoint(event: PointerEvent) {
		if (!svgEl) return null;
		const rect = svgEl.getBoundingClientRect();
		const viewBox = { x: 0, y: -50, w: 120, h: 180 };
		return {
			x: viewBox.x + ((event.clientX - rect.left) / rect.width) * viewBox.w,
			y: viewBox.y + ((event.clientY - rect.top) / rect.height) * viewBox.h
		};
	}

	function startDrag(event: PointerEvent, handle: 'p1' | 'p2') {
		event.preventDefault();
		dragging = handle;
		(event.currentTarget as Element).setPointerCapture(event.pointerId);
	}

	function moveDrag(event: PointerEvent) {
		if (!dragging) return;
		const point = svgPoint(event);
		if (!point) return;
		const nx = Math.min(1, Math.max(0, (point.x - 10) / 100));
		const ny = Math.min(1.5, Math.max(-0.5, (110 - point.y) / 100));
		if (dragging === 'p1') {
			x1 = Number(nx.toFixed(2));
			y1 = Number(ny.toFixed(2));
		} else {
			x2 = Number(nx.toFixed(2));
			y2 = Number(ny.toFixed(2));
		}
	}

	function endDrag(event: PointerEvent) {
		if (!dragging) return;
		dragging = null;
		(event.currentTarget as Element).releasePointerCapture?.(event.pointerId);
		runKey++;
	}

	function reset() {
		[x1, y1, x2, y2] = [0.16, 1, 0.3, 1];
		duration = 700;
		runKey++;
	}

	function replay() {
		runKey++;
	}
</script>

<div class="tool-workspace">
	<div class="tool-grid tool-grid--two">
		<div class="tool-panel">
			<div class="tool-panel__head">
				<span class="tool-panel__label">Cubic Bézier curve</span>
				<CopyButton text={bezier} label="Copy bezier" resourceId="easing-generator" />
			</div>
			<div class="ease-graph-wrap">
				<svg
					bind:this={svgEl}
					class="ease-graph"
					viewBox="0 -50 120 180"
					role="img"
					aria-label={`Cubic bezier curve with control points (${x1}, ${y1}) and (${x2}, ${y2})`}
				>
					<defs>
						<linearGradient id="ease-gradient" x1="0" y1="1" x2="1" y2="0">
							<stop offset="0%" stop-color="var(--p1)" />
							<stop offset="55%" stop-color="var(--p2)" />
							<stop offset="100%" stop-color="var(--p3)" />
						</linearGradient>
					</defs>
					<rect
						x="10"
						y="10"
						width="100"
						height="100"
						fill="none"
						stroke="var(--border)"
						stroke-width="1"
					/>
					{#each [0.25, 0.5, 0.75] as mark (mark)}
						<line
							x1={10 + mark * 100}
							y1="10"
							x2={10 + mark * 100}
							y2="110"
							stroke="var(--border)"
							stroke-width="0.5"
							stroke-dasharray="2 2"
						/>
						<line
							x1="10"
							y1={110 - mark * 100}
							x2="110"
							y2={110 - mark * 100}
							stroke="var(--border)"
							stroke-width="0.5"
							stroke-dasharray="2 2"
						/>
					{/each}
					<line
						x1="10"
						y1="110"
						x2={p1.x}
						y2={p1.y}
						stroke="var(--text-muted)"
						stroke-width="1"
						stroke-dasharray="3 3"
					/>
					<line
						x1="110"
						y1="10"
						x2={p2.x}
						y2={p2.y}
						stroke="var(--text-muted)"
						stroke-width="1"
						stroke-dasharray="3 3"
					/>
					<path
						d={`M 10 110 C ${p1.x} ${p1.y}, ${p2.x} ${p2.y}, 110 10`}
						fill="none"
						stroke="url(#ease-gradient)"
						stroke-width="3"
						stroke-linecap="round"
					/>
					<circle
						cx={p1.x}
						cy={p1.y}
						r="8"
						fill="var(--canvas)"
						stroke="var(--p1)"
						stroke-width="3"
						role="presentation"
						style="cursor:grab; touch-action:none;"
						tabindex="-1"
						onpointerdown={(event) => startDrag(event, 'p1')}
						onpointermove={moveDrag}
						onpointerup={endDrag}
						onpointercancel={endDrag}
					/>
					<circle
						cx={p2.x}
						cy={p2.y}
						r="8"
						fill="var(--canvas)"
						stroke="var(--p3)"
						stroke-width="3"
						role="presentation"
						style="cursor:grab; touch-action:none;"
						tabindex="-1"
						onpointerdown={(event) => startDrag(event, 'p2')}
						onpointermove={moveDrag}
						onpointerup={endDrag}
						onpointercancel={endDrag}
					/>
				</svg>
			</div>
			<p class="tool-muted" style="text-align:center;">
				Drag the two control points or use the numeric fields for precise values. X values stay
				between 0 and 1; Y values can overshoot.
			</p>
			<div class="tool-grid tool-grid--two" style="gap:10px; margin-top:12px;">
				<div class="tool-field">
					<label for="ease-x1">x1</label>
					<input
						id="ease-x1"
						class="tool-input"
						type="number"
						min="0"
						max="1"
						step="0.01"
						value={x1}
						oninput={(event) => setValue('x1', Number(event.currentTarget.value))}
					/>
				</div>
				<div class="tool-field">
					<label for="ease-y1">y1</label>
					<input
						id="ease-y1"
						class="tool-input"
						type="number"
						min="-0.5"
						max="1.5"
						step="0.01"
						value={y1}
						oninput={(event) => setValue('y1', Number(event.currentTarget.value))}
					/>
				</div>
				<div class="tool-field">
					<label for="ease-x2">x2</label>
					<input
						id="ease-x2"
						class="tool-input"
						type="number"
						min="0"
						max="1"
						step="0.01"
						value={x2}
						oninput={(event) => setValue('x2', Number(event.currentTarget.value))}
					/>
				</div>
				<div class="tool-field">
					<label for="ease-y2">y2</label>
					<input
						id="ease-y2"
						class="tool-input"
						type="number"
						min="-0.5"
						max="1.5"
						step="0.01"
						value={y2}
						oninput={(event) => setValue('y2', Number(event.currentTarget.value))}
					/>
				</div>
			</div>
		</div>

		<div class="tool-stack">
			<div class="tool-panel">
				<div class="tool-panel__head">
					<span class="tool-panel__label">Motion preview</span>
					<button type="button" class="tool-btn tool-btn--sm" onclick={replay}>Play again</button>
				</div>
				<div class="ease-stage">
					{#key runKey}
						<div
							class="ease-ball"
							style={`animation-duration:${duration}ms; animation-timing-function:${bezier};`}
						></div>
					{/key}
				</div>
				<div class="ease-grid">
					{#key runKey}
						<span
							class="ease-bar"
							style={`animation-duration:${duration}ms; animation-timing-function:${bezier}; animation-delay:80ms;`}
						></span>
						<span
							class="ease-fade"
							style={`animation-duration:${duration}ms; animation-timing-function:${bezier}; animation-delay:160ms;`}
							>Opacity + translate</span
						>
					{/key}
				</div>
				<div class="tool-field" style="margin-top:12px;">
					<label for="ease-dur">Duration · {duration}ms</label>
					<input
						id="ease-dur"
						class="tool-range"
						type="range"
						min="150"
						max="2000"
						step="50"
						bind:value={duration}
						oninput={replay}
					/>
				</div>
				<div class="resource-search__filters" style="margin-top:8px;">
					{#each presets as preset (preset.label)}
						<button
							type="button"
							class="resource-search__chip"
							onclick={() => applyPreset(preset.v)}>{preset.label}</button
						>
					{/each}
					<button type="button" class="tool-btn tool-btn--sm tool-btn--ghost" onclick={reset}
						>Reset</button
					>
				</div>
			</div>

			<div class="tool-panel">
				<div class="tool-panel__head">
					<span class="tool-panel__label">CSS output</span>
					<CopyButton text={fullExample} label="Copy CSS" resourceId="easing-generator" />
				</div>
				<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
				<pre class="tool-output" tabindex="0">{declaration}

/* Full example */
{fullExample}</pre>
			</div>
		</div>
	</div>
</div>

<style>
	.ease-graph-wrap {
		display: flex;
		justify-content: center;
		padding: 8px;
	}
	.ease-graph {
		width: min(100%, 300px);
		aspect-ratio: 120 / 180;
		overflow: visible;
		user-select: none;
	}
	.ease-stage {
		position: relative;
		height: 52px;
		border: 1px solid var(--border);
		border-radius: 999px;
		background: var(--canvas);
		overflow: hidden;
	}
	.ease-ball {
		position: absolute;
		top: 50%;
		left: 8px;
		width: 30px;
		height: 30px;
		margin-top: -15px;
		border-radius: 50%;
		background: linear-gradient(135deg, var(--p1), var(--p2), var(--p3));
		animation-name: ease-move;
		animation-fill-mode: both;
	}
	@keyframes ease-move {
		from {
			transform: translateX(0);
		}
		to {
			transform: translateX(calc(100cqw - 46px));
		}
	}
	.ease-stage {
		container-type: inline-size;
	}
	.ease-grid {
		display: flex;
		flex-direction: column;
		gap: 10px;
		margin-top: 12px;
	}
	.ease-bar {
		display: block;
		width: 46px;
		height: 6px;
		border-radius: 999px;
		background: var(--text);
		animation-name: ease-width;
		animation-fill-mode: both;
	}
	@keyframes ease-width {
		from {
			transform: translateX(0);
		}
		to {
			transform: translateX(220px);
		}
	}
	.ease-fade {
		display: block;
		padding: 10px 12px;
		border: 1px solid var(--border);
		border-radius: 8px;
		background: var(--surface);
		color: var(--text);
		font-family: var(--font-mono);
		font-size: 11px;
		animation-name: ease-reveal;
		animation-fill-mode: both;
	}
	@keyframes ease-reveal {
		from {
			opacity: 0;
			transform: translateY(12px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.ease-ball,
		.ease-bar,
		.ease-fade {
			animation-duration: 0.01ms !important;
		}
	}
</style>
