<script lang="ts">
	import CopyButton from '$lib/components/resource/CopyButton.svelte';

	const presets = [
		{ label: '16:9', w: 16, h: 9 },
		{ label: '16:10', w: 16, h: 10 },
		{ label: '4:3', w: 4, h: 3 },
		{ label: '1:1', w: 1, h: 1 },
		{ label: '3:2', w: 3, h: 2 },
		{ label: 'Open Graph', w: 1200, h: 630 }
	] as const;

	let ratioW = $state(16);
	let ratioH = $state(9);
	let width = $state(1280);
	let height = $state(720);

	const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
	const normalized = $derived.by(() => {
		if (ratioW <= 0 || ratioH <= 0 || !Number.isFinite(ratioW) || !Number.isFinite(ratioH))
			return { w: 1, h: 1 };
		const factor = gcd(Math.round(ratioW), Math.round(ratioH)) || 1;
		return { w: Math.round(ratioW) / factor, h: Math.round(ratioH) / factor };
	});
	const decimal = $derived(ratioH > 0 ? ratioW / ratioH : 0);

	function applyRatio(w: number, h: number, keep: 'width' | 'height' = 'width') {
		ratioW = w;
		ratioH = h;
		if (keep === 'width') height = Math.round(((width * h) / w) * 100) / 100;
		else width = Math.round(((height * w) / h) * 100) / 100;
	}

	function onWidthInput(value: number) {
		width = value;
		if (ratioW > 0) height = Math.round(((value * ratioH) / ratioW) * 100) / 100;
	}

	function onHeightInput(value: number) {
		height = value;
		if (ratioH > 0) width = Math.round(((value * ratioW) / ratioH) * 100) / 100;
	}

	function useDimensionsAsRatio() {
		if (width > 0 && height > 0) applyRatio(width, height, 'width');
	}

	function reset() {
		ratioW = 16;
		ratioH = 9;
		width = 1280;
		height = 720;
	}

	const css = $derived(`aspect-ratio: ${normalized.w} / ${normalized.h};`);
	const maxPreview = 360;
	const previewWidth = $derived(decimal >= 1 ? maxPreview : maxPreview * decimal);
	const previewHeight = $derived(decimal >= 1 ? maxPreview / decimal : maxPreview);
</script>

<div class="tool-workspace">
	<div class="tool-grid tool-grid--two">
		<div class="tool-panel">
			<div class="tool-panel__head">
				<span class="tool-panel__label">Dimensions & ratio</span>
				<button type="button" class="tool-btn tool-btn--sm tool-btn--ghost" onclick={reset}
					>Reset</button
				>
			</div>
			<div class="resource-search__filters" style="margin-bottom:12px;">
				{#each presets as preset (preset.label)}
					<button
						type="button"
						class="resource-search__chip"
						onclick={() => applyRatio(preset.w, preset.h, 'width')}>{preset.label}</button
					>
				{/each}
			</div>
			<div class="tool-grid tool-grid--two" style="gap:10px;">
				<div class="tool-field">
					<label for="ar-w">Width (px)</label>
					<input
						id="ar-w"
						class="tool-input"
						type="number"
						min="1"
						step="any"
						value={width}
						oninput={(event) => onWidthInput(Number(event.currentTarget.value))}
					/>
				</div>
				<div class="tool-field">
					<label for="ar-h">Height (px)</label>
					<input
						id="ar-h"
						class="tool-input"
						type="number"
						min="1"
						step="any"
						value={height}
						oninput={(event) => onHeightInput(Number(event.currentTarget.value))}
					/>
				</div>
				<div class="tool-field">
					<label for="ar-rw">Ratio width</label>
					<input
						id="ar-rw"
						class="tool-input"
						type="number"
						min="0.01"
						step="any"
						value={ratioW}
						oninput={(event) => applyRatio(Number(event.currentTarget.value), ratioH, 'width')}
					/>
				</div>
				<div class="tool-field">
					<label for="ar-rh">Ratio height</label>
					<input
						id="ar-rh"
						class="tool-input"
						type="number"
						min="0.01"
						step="any"
						value={ratioH}
						oninput={(event) => applyRatio(ratioW, Number(event.currentTarget.value), 'height')}
					/>
				</div>
			</div>
			<div class="tool-row" style="margin-top:12px;">
				<button
					type="button"
					class="tool-btn tool-btn--sm tool-btn--ghost"
					onclick={useDimensionsAsRatio}>Use width × height as ratio</button
				>
			</div>
			<div class="tool-panel" style="margin-top:14px;">
				<p class="tool-muted">Simplified ratio</p>
				<p
					style="font-family:var(--font-display); font-size:36px; letter-spacing:-0.04em; color:var(--text);"
				>
					{normalized.w} / {normalized.h}
				</p>
				<p class="tool-muted">≈ {decimal.toFixed(3)}:1</p>
				<div class="tool-row" style="margin-top:10px;">
					<CopyButton text={css} label="Copy CSS" resourceId="aspect-ratio" />
				</div>
				<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
				<pre class="tool-output" tabindex="0" style="margin-top:10px;">{css}</pre>
			</div>
		</div>

		<div class="tool-panel">
			<div class="tool-panel__head">
				<span class="tool-panel__label">Proportional preview</span>
			</div>
			<div class="ar-stage">
				<div class="ar-box" style={`width:${previewWidth}px; height:${previewHeight}px;`}>
					<span>{Math.round(width)} × {Math.round(height)}</span>
				</div>
			</div>
			<p class="tool-muted" style="margin-top:12px;">
				Open Graph images are commonly 1200 × 630px (about 1.91:1). Editorial photos often use 3:2
				or 4:3; video thumbnails use 16:9.
			</p>
		</div>
	</div>
</div>

<style>
	.ar-stage {
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 390px;
		padding: 18px;
		border: 1px solid var(--border);
		border-radius: 10px;
		background: color-mix(in srgb, var(--surface) 60%, transparent);
	}
	.ar-box {
		display: flex;
		align-items: center;
		justify-content: center;
		max-width: 100%;
		border: 2px solid var(--border-interactive);
		border-radius: 10px;
		background: linear-gradient(
			135deg,
			color-mix(in srgb, var(--p1) 22%, transparent),
			color-mix(in srgb, var(--p3) 22%, transparent)
		);
		color: var(--text);
		font-family: var(--font-mono);
		font-size: 12px;
		transition:
			width 180ms var(--ease-out-expo),
			height 180ms var(--ease-out-expo);
	}
</style>
