<script lang="ts">
	import CopyButton from '$lib/components/resource/CopyButton.svelte';

	let minViewport = $state(320);
	let maxViewport = $state(1280);
	let minValue = $state(2);
	let maxValue = $state(4);
	let unit = $state<'rem' | 'px'>('rem');
	let rootSize = $state(16);
	let mode = $state<'typography' | 'spacing'>('typography');
	let previewViewport = $state(768);

	const valid = $derived(
		minViewport > 0 &&
			maxViewport > minViewport &&
			minValue >= 0 &&
			maxValue >= minValue &&
			rootSize > 0
	);

	const computed = $derived.by(() => {
		if (!valid) return null;
		const minPx = unit === 'rem' ? minValue * rootSize : minValue;
		const maxPx = unit === 'rem' ? maxValue * rootSize : maxValue;
		const minOut = unit === 'rem' ? minPx / rootSize : minPx;
		const maxOut = unit === 'rem' ? maxPx / rootSize : maxPx;
		const slopeOutPerPx = (maxOut - minOut) / (maxViewport - minViewport);
		const intercept = minOut - slopeOutPerPx * minViewport;
		const vw = slopeOutPerPx * 100;
		const preferred = `calc(${intercept.toFixed(3).replace(/\.?0+$/, '')}${unit} + ${vw.toFixed(3).replace(/\.?0+$/, '')}vw)`;
		const clamp = `clamp(${minOut.toFixed(3).replace(/\.?0+$/, '')}${unit}, ${preferred}, ${maxOut.toFixed(3).replace(/\.?0+$/, '')}${unit})`;
		return {
			minPx,
			maxPx,
			slopePxPerViewport: (maxPx - minPx) / (maxViewport - minViewport),
			clamp
		};
	});

	const previewPx = $derived.by(() => {
		if (!computed) return 0;
		const raw = computed.minPx + computed.slopePxPerViewport * (previewViewport - minViewport);
		return Math.min(computed.maxPx, Math.max(computed.minPx, raw));
	});

	const declaration = $derived.by(() => {
		if (!computed) return '';
		return mode === 'typography'
			? `font-size: ${computed.clamp};`
			: `--space-fluid: ${computed.clamp};`;
	});

	function reset() {
		minViewport = 320;
		maxViewport = 1280;
		minValue = 2;
		maxValue = 4;
		unit = 'rem';
		rootSize = 16;
		mode = 'typography';
		previewViewport = 768;
	}
</script>

<div class="tool-workspace">
	<div class="tool-grid tool-grid--two">
		<div class="tool-panel">
			<div class="tool-panel__head">
				<span class="tool-panel__label">Fluid clamp settings</span>
			</div>
			<div class="tool-grid tool-grid--two" style="gap:10px;">
				<div class="tool-field">
					<label for="clamp-min-vp">Min viewport (px)</label>
					<input
						id="clamp-min-vp"
						class="tool-input"
						type="number"
						min="200"
						bind:value={minViewport}
					/>
				</div>
				<div class="tool-field">
					<label for="clamp-max-vp">Max viewport (px)</label>
					<input
						id="clamp-max-vp"
						class="tool-input"
						type="number"
						min="320"
						bind:value={maxViewport}
					/>
				</div>
				<div class="tool-field">
					<label for="clamp-min-val">Min value ({unit})</label>
					<input
						id="clamp-min-val"
						class="tool-input"
						type="number"
						step={unit === 'rem' ? 0.05 : 1}
						min="0"
						bind:value={minValue}
					/>
				</div>
				<div class="tool-field">
					<label for="clamp-max-val">Max value ({unit})</label>
					<input
						id="clamp-max-val"
						class="tool-input"
						type="number"
						step={unit === 'rem' ? 0.05 : 1}
						min="0"
						bind:value={maxValue}
					/>
				</div>
			</div>
			<div class="tool-grid tool-grid--two" style="gap:10px; margin-top:10px;">
				<div class="tool-field">
					<label for="clamp-unit">Unit</label>
					<select id="clamp-unit" class="tool-select" bind:value={unit}>
						<option value="rem">rem</option>
						<option value="px">px</option>
					</select>
				</div>
				<div class="tool-field">
					<label for="clamp-root">Root font size (px)</label>
					<input
						id="clamp-root"
						class="tool-input"
						type="number"
						min="12"
						max="24"
						bind:value={rootSize}
					/>
				</div>
			</div>
			<div class="tool-field" style="margin-top:10px;">
				<label for="clamp-mode">Use for</label>
				<select id="clamp-mode" class="tool-select" bind:value={mode}>
					<option value="typography">Typography (font-size)</option>
					<option value="spacing">Spacing token</option>
				</select>
			</div>
			<div class="tool-row" style="margin-top:12px;">
				<button type="button" class="tool-btn tool-btn--sm tool-btn--ghost" onclick={reset}
					>Reset</button
				>
			</div>
		</div>

		<div class="tool-stack">
			<div class="tool-panel">
				<div class="tool-panel__head">
					<span class="tool-panel__label">Generated CSS</span>
					<CopyButton text={declaration} label="Copy CSS" resourceId="clamp-calculator" />
				</div>
				{#if computed}
					<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
					<pre class="tool-output" tabindex="0">{declaration}</pre>
				{:else}
					<p class="tool-status tool-status--error">
						Check that max viewport is greater than min viewport and max value is at least min
						value.
					</p>
				{/if}
				<p class="tool-muted" style="margin-top:8px;">
					Min output: {computed ? `${computed.minPx.toFixed(1)}px` : '—'} · Max output: {computed
						? `${computed.maxPx.toFixed(1)}px`
						: '—'}.
				</p>
			</div>
			<div class="tool-panel">
				<div class="tool-panel__head">
					<span class="tool-panel__label">Live preview · viewport {previewViewport}px</span>
				</div>
				<input
					class="tool-range"
					type="range"
					min="320"
					max="1920"
					step="1"
					bind:value={previewViewport}
					aria-label="Preview viewport width"
				/>
				<div
					class="clamp-preview"
					style={mode === 'typography' ? `font-size:${previewPx}px;` : `padding:${previewPx}px;`}
				>
					{#if mode === 'typography'}
						<p class="clamp-sample" style={`font-size:${previewPx}px; line-height:1.1;`}>
							Fluid typography scales with the viewport.
						</p>
					{:else}
						<div class="clamp-box" style={`padding:${previewPx}px;`}>
							Spacing preview · {previewPx.toFixed(1)}px
						</div>
					{/if}
				</div>
				<p class="tool-muted" style="margin-top:10px;">
					Computed value at {previewViewport}px: <strong>{previewPx.toFixed(1)}px</strong>
				</p>
			</div>
		</div>
	</div>
</div>

<style>
	.clamp-preview {
		margin-top: 14px;
		padding: 18px;
		border: 1px solid var(--border);
		border-radius: 10px;
		background: var(--canvas);
		overflow: hidden;
	}
	.clamp-sample {
		color: var(--text);
		font-family: var(--font-display);
		font-weight: 500;
		letter-spacing: -0.04em;
		transition: font-size 120ms linear;
	}
	.clamp-box {
		border: 1px dashed var(--border-interactive);
		border-radius: 8px;
		background: var(--surface);
		color: var(--text-secondary);
		font-family: var(--font-mono);
		font-size: 12px;
		text-align: center;
	}
</style>
