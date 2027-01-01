<script lang="ts">
	import CopyButton from '$lib/components/resource/CopyButton.svelte';
	import { downloadText, formatBytes } from '$lib/tools/format';
	import { trackEvent } from '$lib/analytics';

	const sample = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
  <!-- Generated icon -->
  <title>Sample icon</title>
  <metadata>author: demo</metadata>
  <rect x="10" y="10" width="100" height="100" rx="24" fill="#875cff" />
  <path d="M36 62 L52 78 L84 42" fill="none" stroke="#ffffff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" />
</svg>`;

	let input = $state(sample);
	let output = $state('');
	let error = $state('');
	let previewUrl = $state('');
	let optimizeState = $state({
		removeComments: true,
		removeMetadata: true,
		collapseWhitespace: true,
		roundNumbers: false,
		removeWidthHeight: false
	});

	const originalBytes = $derived(new TextEncoder().encode(input).length);
	const optimizedBytes = $derived(new TextEncoder().encode(output).length);
	const reduction = $derived(
		originalBytes > 0 && optimizedBytes > 0
			? Math.max(0, ((originalBytes - optimizedBytes) / originalBytes) * 100)
			: 0
	);

	$effect(() => {
		const svg = output || (error ? '' : input);
		if (!svg || typeof window === 'undefined') {
			previewUrl = '';
			return;
		}
		const blob = new Blob([svg], { type: 'image/svg+xml' });
		const url = URL.createObjectURL(blob);
		previewUrl = url;
		return () => URL.revokeObjectURL(url);
	});

	function sanitize(svgText: string): { ok: true; svg: string } | { ok: false; error: string } {
		if (svgText.length > 1_000_000)
			return { ok: false, error: 'SVG is larger than the 1 MB limit.' };
		const parser = new DOMParser();
		const doc = parser.parseFromString(svgText, 'image/svg+xml');
		const parserError = doc.querySelector('parsererror');
		if (parserError)
			return { ok: false, error: 'Could not parse SVG markup. Check that the file is valid XML.' };
		const root = doc.documentElement;
		if (!root || root.localName.toLowerCase() !== 'svg')
			return { ok: false, error: 'The root element must be <svg>.' };
		root
			.querySelectorAll('script, foreignObject, iframe, object, embed')
			.forEach((node) => node.remove());
		for (const el of [root, ...Array.from(root.querySelectorAll('*'))]) {
			for (const attr of Array.from(el.attributes)) {
				const name = attr.name.toLowerCase();
				if (name.startsWith('on')) el.removeAttribute(attr.name);
				if ((name === 'href' || name === 'xlink:href') && /^\s*javascript:/i.test(attr.value))
					el.removeAttribute(attr.name);
			}
		}
		if (optimizeState.removeComments) {
			const walker = doc.createTreeWalker(root, NodeFilter.SHOW_COMMENT);
			const comments: Comment[] = [];
			while (walker.nextNode()) comments.push(walker.currentNode as Comment);
			comments.forEach((comment) => comment.remove());
		}
		if (optimizeState.removeMetadata) {
			root.querySelectorAll('metadata, title, desc').forEach((node) => node.remove());
		}
		if (optimizeState.removeWidthHeight) {
			root.removeAttribute('width');
			root.removeAttribute('height');
		}
		let serialized = new XMLSerializer().serializeToString(root);
		if (optimizeState.collapseWhitespace) {
			serialized = serialized
				.replace(/>\s+</g, '><')
				.replace(/\s{2,}/g, ' ')
				.trim();
		}
		if (optimizeState.roundNumbers) {
			serialized = serialized.replace(/(\d+\.\d{3,})/g, (match) =>
				Number(match)
					.toFixed(2)
					.replace(/\.?0+$/, '')
			);
		}
		return { ok: true, svg: serializeClean(serialized) };
	}

	function serializeClean(value: string): string {
		return value.startsWith('<?xml') ? value : value.replace(/^<\?xml[^>]*>\s*/i, '');
	}

	function optimize() {
		const result = sanitize(input);
		if (!result.ok) {
			error = result.error;
			output = '';
			return;
		}
		error = '';
		output = result.svg;
		trackEvent('tool_action', { tool: 'svg-optimizer', action: 'optimize' });
	}

	async function onFile(event: Event) {
		const inputEl = event.currentTarget as HTMLInputElement;
		const file = inputEl.files?.[0];
		inputEl.value = '';
		if (!file) return;
		if (!/\.svg$/i.test(file.name) && file.type !== 'image/svg+xml') {
			error = 'Please choose an .svg file.';
			return;
		}
		if (file.size > 1_000_000) {
			error = 'SVG is larger than the 1 MB limit.';
			return;
		}
		input = await file.text();
		error = '';
		output = '';
	}

	function download() {
		if (!output) return;
		downloadText(output, 'optimized.svg', 'image/svg+xml');
		trackEvent('tool_download', { tool: 'svg-optimizer', action: 'download' });
	}

	$effect(() => {
		// Initial optimization after mount when input exists.
		if (typeof window !== 'undefined' && !output && !error && input) optimize();
	});
</script>

<div class="tool-workspace">
	<div class="tool-panel">
		<div class="tool-panel__head">
			<span class="tool-panel__label">Original SVG</span>
			<div class="tool-row">
				<label class="tool-btn tool-btn--sm tool-btn--ghost" for="svg-file">Upload SVG</label>
				<input
					id="svg-file"
					type="file"
					accept=".svg,image/svg+xml"
					class="visually-hidden"
					onchange={onFile}
				/>
				<button
					type="button"
					class="tool-btn tool-btn--sm tool-btn--ghost"
					onclick={() => {
						input = sample;
						output = '';
						error = '';
					}}>Sample</button
				>
			</div>
		</div>
		<label class="visually-hidden" for="svg-input">SVG markup</label>
		<textarea
			id="svg-input"
			class="tool-textarea"
			style="min-height:180px;"
			bind:value={input}
			spellcheck="false"
			placeholder="Paste SVG markup..."
		></textarea>
		<div class="tool-row" style="margin-top:12px;">
			<label class="tool-muted"
				><input type="checkbox" bind:checked={optimizeState.removeComments} /> Remove comments</label
			>
			<label class="tool-muted"
				><input type="checkbox" bind:checked={optimizeState.removeMetadata} /> Remove metadata/title/desc</label
			>
			<label class="tool-muted"
				><input type="checkbox" bind:checked={optimizeState.collapseWhitespace} /> Collapse whitespace</label
			>
			<label class="tool-muted"
				><input type="checkbox" bind:checked={optimizeState.roundNumbers} /> Round decimals</label
			>
			<label class="tool-muted"
				><input type="checkbox" bind:checked={optimizeState.removeWidthHeight} /> Remove width/height
				(keep viewBox)</label
			>
		</div>
		<div class="tool-row" style="margin-top:12px;">
			<button type="button" class="tool-btn tool-btn--primary" onclick={optimize}
				>Optimize SVG</button
			>
			<button
				type="button"
				class="tool-btn tool-btn--ghost"
				onclick={() => {
					input = '';
					output = '';
					error = '';
				}}>Clear</button
			>
		</div>
		{#if error}<p class="tool-status tool-status--error" role="alert" style="margin-top:10px;">
				{error}
			</p>{/if}
		<p class="tool-notice" style="margin-top:10px;">
			Preview is rendered through an isolated image source; raw SVG markup is never injected into
			the page. Scripts, event attributes and foreign objects are removed for safety.
		</p>
	</div>

	<div class="tool-grid tool-grid--two">
		<div class="tool-panel">
			<div class="tool-panel__head">
				<span class="tool-panel__label">Preview</span>
				<span class="tool-muted"
					>Original: {formatBytes(originalBytes)} · Optimized: {formatBytes(optimizedBytes)} · {reduction.toFixed(
						1
					)}% smaller</span
				>
			</div>
			<div class="svg-preview">
				{#if previewUrl}
					<img src={previewUrl} alt="Safe SVG preview" />
				{:else}
					<span class="tool-muted">No valid SVG preview</span>
				{/if}
			</div>
			{#if output}
				<div class="tool-row" style="margin-top:12px;">
					<CopyButton text={output} label="Copy optimized SVG" resourceId="svg-optimizer" />
					<button type="button" class="tool-btn tool-btn--sm tool-btn--ghost" onclick={download}
						>Download SVG</button
					>
				</div>
			{/if}
		</div>
		<div class="tool-panel">
			<div class="tool-panel__head"><span class="tool-panel__label">Optimized output</span></div>
			{#if output}
				<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
				<pre class="tool-output" tabindex="0" style="max-height:300px;">{output}</pre>
			{:else}
				<div class="tool-output">Optimized SVG markup will appear here.</div>
			{/if}
		</div>
	</div>
</div>

<style>
	.svg-preview {
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 200px;
		padding: 18px;
		border: 1px solid var(--border);
		border-radius: 10px;
		background-color: var(--canvas);
		background-image:
			linear-gradient(45deg, var(--surface) 25%, transparent 25%),
			linear-gradient(-45deg, var(--surface) 25%, transparent 25%),
			linear-gradient(45deg, transparent 75%, var(--surface) 75%),
			linear-gradient(-45deg, transparent 75%, var(--surface) 75%);
		background-size: 18px 18px;
		background-position:
			0 0,
			0 9px,
			9px -9px,
			-9px 0;
	}
	.svg-preview img {
		max-width: min(100%, 320px);
		max-height: 260px;
		width: auto;
		height: auto;
	}
</style>
