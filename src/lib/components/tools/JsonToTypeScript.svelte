<script lang="ts">
	import CodeBlock from '$lib/components/resource/CodeBlock.svelte';
	import { downloadText } from '$lib/tools/format';
	import { jsonToTypeScript, parseJsonInput } from '$lib/tools/typescript';
	import { trackEvent } from '$lib/analytics';

	const sample = `{
  "id": 42,
  "name": "Example User",
  "email": "user@example.com",
  "active": true,
  "roles": ["admin", "editor"],
  "profile": {
    "avatar": "https://example.com/avatar.png",
    "bio": null
  }
}`;

	let raw = $state(sample);
	let rootName = $state('Root');
	let exportKeyword = $state(true);
	let useTypeAliases = $state(false);
	let optionalNullish = $state(true);

	const parsed = $derived(parseJsonInput(raw));
	const output = $derived.by(() => {
		if (!parsed.ok) return '';
		return jsonToTypeScript(parsed.value, {
			rootName: rootName || 'Root',
			exportKeyword,
			useTypeAliases,
			optionalNullish
		});
	});

	function download() {
		if (!output) return;
		downloadText(
			output,
			`${(rootName || 'types').replace(/[^A-Za-z0-9_-]/g, '') || 'types'}.ts`,
			'text/typescript;charset=utf-8'
		);
		trackEvent('tool_download', { tool: 'json-to-typescript', action: 'download' });
	}
</script>

<div class="tool-workspace">
	<div class="tool-grid tool-grid--two">
		<div class="tool-panel">
			<div class="tool-panel__head">
				<span class="tool-panel__label">JSON sample</span>
				<button
					type="button"
					class="tool-btn tool-btn--sm tool-btn--ghost"
					onclick={() => (raw = sample)}>Sample</button
				>
			</div>
			<label class="visually-hidden" for="jtt-input">JSON input</label>
			<textarea
				id="jtt-input"
				class="tool-textarea"
				style="min-height:280px;"
				bind:value={raw}
				spellcheck="false"
				placeholder="Paste JSON..."
			></textarea>
			{#if !parsed.ok}<p
					class="tool-status tool-status--error"
					role="alert"
					style="margin-top:10px;"
				>
					{parsed.error}
				</p>{/if}
			<div class="tool-grid tool-grid--two" style="gap:10px; margin-top:12px;">
				<div class="tool-field">
					<label for="jtt-root">Root type name</label>
					<input id="jtt-root" class="tool-input" bind:value={rootName} placeholder="Root" />
				</div>
				<div class="tool-field">
					<span class="tool-label">Options</span>
					<div class="tool-row">
						<label class="tool-muted"
							><input type="checkbox" bind:checked={exportKeyword} /> export</label
						>
						<label class="tool-muted"
							><input type="checkbox" bind:checked={useTypeAliases} /> type aliases</label
						>
						<label class="tool-muted"
							><input type="checkbox" bind:checked={optionalNullish} /> optional for nullable</label
						>
					</div>
				</div>
			</div>
			<p class="tool-notice" style="margin-top:12px;">
				Types are inferred only from this sample. Fields missing from the sample may become
				optional, and union types reflect only the values provided. Treat the result as a reviewed
				draft rather than ground truth.
			</p>
		</div>
		<div class="tool-panel">
			<div class="tool-panel__head">
				<span class="tool-panel__label">TypeScript output</span>
				<button
					type="button"
					class="tool-btn tool-btn--sm tool-btn--ghost"
					onclick={download}
					disabled={!output}>Download .ts</button
				>
			</div>
			{#if output}
				<CodeBlock
					code={output}
					language="ts"
					title="Generated TypeScript"
					resourceId="json-to-typescript"
				/>
			{:else}
				<div class="tool-output">Fix the JSON input to generate TypeScript.</div>
			{/if}
		</div>
	</div>
</div>
