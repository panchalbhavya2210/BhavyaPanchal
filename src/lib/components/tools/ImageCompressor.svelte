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
	let format = $state<'image/webp' | 'image/jpeg' | 'image/png'>('image/webp');
	let quality = $state(0.8);
	let error = $state('');
	let busy = $state(false);
	let done = $state(false);

	function revoke(url: string) {
		if (url) URL.revokeObjectURL(url);
	}

	function resetOutput() {
		revoke(outputUrl);
		outputUrl = '';
		outputBlob = null;
		done = false;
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
		} catch (err) {
			error = err instanceof Error ? err.message : 'Could not read that image.';
			loaded = null;
			revoke(inputUrl);
			inputUrl = '';
		}
	}

	async function compress() {
		if (!loaded) return;
		busy = true;
		error = '';
		try {
			const canvas = drawImageToCanvas(
				loaded.image,
				loaded.width,
				loaded.height,
				format === 'image/jpeg' ? '#ffffff' : undefined
			);
			const blob = await encodeCanvas(canvas, format, quality);
			resetOutput();
			outputBlob = blob;
			outputUrl = URL.createObjectURL(blob);
			done = true;
			trackEvent('tool_action', { tool: 'image-compressor', action: 'compress' });
		} catch (err) {
			error = err instanceof Error ? err.message : 'Compression failed.';
		} finally {
			busy = false;
		}
	}

	function download() {
		if (!outputBlob || !loaded) return;
		const ext = format === 'image/jpeg' ? 'jpg' : format === 'image/webp' ? 'webp' : 'png';
		const base = loaded.name.replace(/\.[^.]+$/, '');
		downloadBlob(outputBlob, `${base}-compressed.${ext}`);
		trackEvent('tool_download', { tool: 'image-compressor', action: 'download' });
	}

	onDestroy(() => {
		revoke(inputUrl);
		revoke(outputUrl);
	});
</script>

<div class="tool-workspace">
	<div class="tool-grid tool-grid--two">
		<div class="tool-panel">
			<div class="tool-panel__head"><span class="tool-panel__label">Choose image</span></div>
			<div class="tool-field">
				<label for="imgc-file">PNG, JPEG or WebP · up to 20 MB</label>
				<input
					id="imgc-file"
					class="tool-input"
					type="file"
					accept="image/png,image/jpeg,image/webp"
					onchange={onFile}
				/>
			</div>
			<div class="tool-grid tool-grid--two" style="gap:10px; margin-top:12px;">
				<div class="tool-field">
					<label for="imgc-format">Output format</label>
					<select id="imgc-format" class="tool-select" bind:value={format} onchange={resetOutput}>
						<option value="image/webp">WebP (recommended)</option>
						<option value="image/jpeg">JPEG</option>
						<option value="image/png">PNG (lossless)</option>
					</select>
				</div>
				<div class="tool-field">
					<label for="imgc-quality">Quality · {Math.round(quality * 100)}%</label>
					<input
						id="imgc-quality"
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
				<button
					type="button"
					class="tool-btn tool-btn--primary"
					onclick={compress}
					disabled={!loaded || busy}>{busy ? 'Compressing…' : 'Compress image'}</button
				>
				<button
					type="button"
					class="tool-btn tool-btn--ghost"
					onclick={download}
					disabled={!outputBlob}>Download compressed</button
				>
			</div>
			{#if error}<p class="tool-status tool-status--error" role="alert" style="margin-top:10px;">
					{error}
				</p>{/if}
			<p class="tool-notice" style="margin-top:10px;">
				Files are processed entirely in your browser with canvas APIs. Nothing is uploaded.
			</p>
		</div>

		<div class="tool-panel">
			<div class="tool-panel__head"><span class="tool-panel__label">Comparison</span></div>
			{#if loaded}
				<div class="img-stats">
					<span>Original: {loaded.width} × {loaded.height}px · {formatBytes(loaded.size)}</span>
					{#if done && outputBlob}<span
							>Output: {formatBytes(outputBlob.size)} · {Math.max(
								0,
								((loaded.size - outputBlob.size) / loaded.size) * 100
							).toFixed(1)}% smaller</span
						>{/if}
				</div>
				<div class="img-pair">
					<figure>
						<img src={inputUrl} alt={`Original upload ${loaded.name}`} />
						<figcaption>Original · {formatBytes(loaded.size)}</figcaption>
					</figure>
					{#if outputUrl && outputBlob}
						<figure>
							<img src={outputUrl} alt="Compressed output preview" />
							<figcaption>Compressed · {formatBytes(outputBlob.size)}</figcaption>
						</figure>
					{/if}
				</div>
			{:else}
				<div class="tool-output">Choose an image to see a preview and size comparison.</div>
			{/if}
		</div>
	</div>
</div>

<style>
	.img-stats {
		display: flex;
		flex-wrap: wrap;
		gap: 6px 18px;
		margin-bottom: 12px;
		color: var(--text-secondary);
		font-family: var(--font-mono);
		font-size: 11px;
	}
	.img-pair {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 12px;
	}
	.img-pair figure {
		border: 1px solid var(--border);
		border-radius: 10px;
		padding: 8px;
		background: var(--canvas);
	}
	.img-pair img {
		width: 100%;
		max-height: 220px;
		object-fit: contain;
		border-radius: 6px;
		background: repeating-conic-gradient(var(--surface) 0% 25%, transparent 0% 50%) 50% / 16px 16px;
	}
	.img-pair figcaption {
		margin-top: 6px;
		color: var(--text-secondary);
		font-family: var(--font-mono);
		font-size: 10.5px;
	}
</style>
