<script lang="ts">
	import { onDestroy } from 'svelte';
	import { formatBytes, downloadBlob } from '$lib/tools/format';
	import {
		encodeCanvas,
		drawImageToCanvas,
		loadImageFile,
		type LoadedImage
	} from '$lib/tools/image';
	import { trackEvent } from '$lib/analytics';

	let loaded = $state<LoadedImage | null>(null);
	let inputUrl = $state('');
	let outputUrl = $state('');
	let outputBlob = $state<Blob | null>(null);
	let width = $state(0);
	let height = $state(0);
	let lockAspect = $state(true);
	let format = $state<'image/webp' | 'image/jpeg' | 'image/png'>('image/webp');
	let quality = $state(0.85);
	let error = $state('');
	let busy = $state(false);
	let outputDims = $state<{ w: number; h: number } | null>(null);

	function revoke(url: string) {
		if (url) URL.revokeObjectURL(url);
	}
	function resetOutput() {
		revoke(outputUrl);
		outputUrl = '';
		outputBlob = null;
		outputDims = null;
	}

	async function onFile(event: Event) {
		const input = event.currentTarget as HTMLInputElement;
		const file = input.files?.[0];
		if (!file) return;
		error = '';
		resetOutput();
		try {
			const image = await loadImageFile(file);
			revoke(inputUrl);
			inputUrl = URL.createObjectURL(file);
			loaded = image;
			width = image.width;
			height = image.height;
		} catch (err) {
			error = err instanceof Error ? err.message : 'Could not read that image.';
			loaded = null;
			revoke(inputUrl);
			inputUrl = '';
		}
	}

	function updateWidth(value: number) {
		width = value;
		if (lockAspect && loaded && value > 0)
			height = Math.round((value * loaded.height) / loaded.width);
	}
	function updateHeight(value: number) {
		height = value;
		if (lockAspect && loaded && value > 0)
			width = Math.round((value * loaded.width) / loaded.height);
	}
	function applyPercent(percent: number) {
		if (!loaded || percent <= 0) return;
		width = Math.max(1, Math.round((loaded.width * percent) / 100));
		height = Math.max(1, Math.round((loaded.height * percent) / 100));
	}

	async function resize() {
		if (!loaded) return;
		const w = Math.round(width);
		const h = Math.round(height);
		if (!Number.isFinite(w) || !Number.isFinite(h) || w < 1 || h < 1) {
			error = 'Enter valid width and height values greater than zero.';
			return;
		}
		if (w > 10000 || h > 10000) {
			error = 'Output dimensions are capped at 10,000px on each side.';
			return;
		}
		busy = true;
		error = '';
		try {
			const canvas = drawImageToCanvas(
				loaded.image,
				w,
				h,
				format === 'image/jpeg' ? '#ffffff' : undefined
			);
			const blob = await encodeCanvas(canvas, format, quality);
			resetOutput();
			outputBlob = blob;
			outputDims = { w, h };
			outputUrl = URL.createObjectURL(blob);
			trackEvent('tool_action', { tool: 'image-resizer', action: 'resize' });
		} catch (err) {
			error = err instanceof Error ? err.message : 'Resize failed.';
		} finally {
			busy = false;
		}
	}

	function download() {
		if (!outputBlob || !loaded) return;
		const ext = format === 'image/jpeg' ? 'jpg' : format === 'image/webp' ? 'webp' : 'png';
		const base = loaded.name.replace(/\.[^.]+$/, '');
		downloadBlob(outputBlob, `${base}-${outputDims?.w ?? width}x${outputDims?.h ?? height}.${ext}`);
		trackEvent('tool_download', { tool: 'image-resizer', action: 'download' });
	}

	onDestroy(() => {
		revoke(inputUrl);
		revoke(outputUrl);
	});
</script>

<div class="tool-workspace">
	<div class="tool-grid tool-grid--two">
		<div class="tool-panel">
			<div class="tool-panel__head"><span class="tool-panel__label">Resize image</span></div>
			<div class="tool-field">
				<label for="imgr-file">PNG, JPEG or WebP · up to 20 MB</label>
				<input
					id="imgr-file"
					class="tool-input"
					type="file"
					accept="image/png,image/jpeg,image/webp"
					onchange={onFile}
				/>
			</div>
			{#if loaded}
				<div class="tool-grid tool-grid--two" style="gap:10px; margin-top:12px;">
					<div class="tool-field">
						<label for="imgr-w">Width (px)</label>
						<input
							id="imgr-w"
							class="tool-input"
							type="number"
							min="1"
							max="10000"
							value={width}
							oninput={(event) => updateWidth(Number(event.currentTarget.value))}
						/>
					</div>
					<div class="tool-field">
						<label for="imgr-h">Height (px)</label>
						<input
							id="imgr-h"
							class="tool-input"
							type="number"
							min="1"
							max="10000"
							value={height}
							oninput={(event) => updateHeight(Number(event.currentTarget.value))}
						/>
					</div>
				</div>
				<div class="tool-row" style="margin-top:10px;">
					<label class="tool-muted"
						><input type="checkbox" bind:checked={lockAspect} /> Lock aspect ratio</label
					>
					<span class="tool-muted">·</span>
					<button
						type="button"
						class="tool-btn tool-btn--sm tool-btn--ghost"
						onclick={() => applyPercent(50)}>50%</button
					>
					<button
						type="button"
						class="tool-btn tool-btn--sm tool-btn--ghost"
						onclick={() => applyPercent(75)}>75%</button
					>
					<button
						type="button"
						class="tool-btn tool-btn--sm tool-btn--ghost"
						onclick={() => {
							if (loaded) {
								width = loaded.width;
								height = loaded.height;
							}
						}}>Original</button
					>
				</div>
				<div class="tool-grid tool-grid--two" style="gap:10px; margin-top:12px;">
					<div class="tool-field">
						<label for="imgr-format">Output format</label>
						<select id="imgr-format" class="tool-select" bind:value={format} onchange={resetOutput}>
							<option value="image/webp">WebP</option>
							<option value="image/jpeg">JPEG</option>
							<option value="image/png">PNG</option>
						</select>
					</div>
					<div class="tool-field">
						<label for="imgr-quality">Quality · {Math.round(quality * 100)}%</label>
						<input
							id="imgr-quality"
							class="tool-range"
							type="range"
							min="0.2"
							max="1"
							step="0.05"
							bind:value={quality}
							oninput={resetOutput}
							disabled={format === 'image/png'}
						/>
					</div>
				</div>
				<div class="tool-row" style="margin-top:12px;">
					<button type="button" class="tool-btn tool-btn--primary" onclick={resize} disabled={busy}
						>{busy ? 'Resizing…' : 'Resize image'}</button
					>
					<button
						type="button"
						class="tool-btn tool-btn--ghost"
						onclick={download}
						disabled={!outputBlob}>Download resized</button
					>
				</div>
			{/if}
			{#if error}<p class="tool-status tool-status--error" role="alert" style="margin-top:10px;">
					{error}
				</p>{/if}
			<p class="tool-notice" style="margin-top:10px;">
				Resizing runs locally in your browser. Upscaling cannot add real detail, so output at or
				below the original size when possible.
			</p>
		</div>
		<div class="tool-panel">
			<div class="tool-panel__head"><span class="tool-panel__label">Preview</span></div>
			{#if loaded}
				<div class="imgr-stats">
					<span>Original: {loaded.width} × {loaded.height}px · {formatBytes(loaded.size)}</span>
					{#if outputBlob && outputDims}<span
							>Output: {outputDims.w} × {outputDims.h}px · {formatBytes(outputBlob.size)}</span
						>{/if}
				</div>
				<div class="imgr-pair">
					<figure>
						<img src={inputUrl} alt={`Original upload ${loaded.name}`} />
						<figcaption>Original</figcaption>
					</figure>
					{#if outputUrl}
						<figure>
							<img src={outputUrl} alt="Resized output preview" />
							<figcaption>Resized</figcaption>
						</figure>
					{/if}
				</div>
			{:else}
				<div class="tool-output">Choose an image to resize and preview it.</div>
			{/if}
		</div>
	</div>
</div>

<style>
	.imgr-stats {
		display: flex;
		flex-wrap: wrap;
		gap: 6px 18px;
		margin-bottom: 12px;
		color: var(--text-secondary);
		font-family: var(--font-mono);
		font-size: 11px;
	}
	.imgr-pair {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 12px;
	}
	.imgr-pair figure {
		border: 1px solid var(--border);
		border-radius: 10px;
		padding: 8px;
		background: var(--canvas);
	}
	.imgr-pair img {
		width: 100%;
		max-height: 220px;
		object-fit: contain;
		border-radius: 6px;
		background: repeating-conic-gradient(var(--surface) 0% 25%, transparent 0% 50%) 50% / 16px 16px;
	}
	.imgr-pair figcaption {
		margin-top: 6px;
		color: var(--text-secondary);
		font-family: var(--font-mono);
		font-size: 10.5px;
	}
</style>
