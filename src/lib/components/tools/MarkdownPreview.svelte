<script lang="ts">
	import CopyButton from '$lib/components/resource/CopyButton.svelte';
	import { renderMarkdown } from '$lib/tools/markdown';

	const sample = `## Markdown preview

Write **Markdown** and inspect a safe rendered preview locally.

## Why this tool is local

- Raw HTML is escaped, not rendered
- Links are restricted to safe schemes
- Code blocks stay keyboard-focusable

> Paste notes, README drafts or documentation snippets here.

- [MDN Web Docs](https://developer.mozilla.org/)`;

	let source = $state(sample);
	const rendered = $derived(renderMarkdown(source));
</script>

<div class="tool-workspace">
	<div class="tool-grid tool-grid--two">
		<div class="tool-panel">
			<div class="tool-panel__head">
				<span class="tool-panel__label">Markdown input</span>
				<div class="tool-row">
					<CopyButton text={source} label="Copy Markdown" resourceId="markdown-preview" />
					<button
						type="button"
						class="tool-btn tool-btn--sm tool-btn--ghost"
						onclick={() => (source = sample)}>Sample</button
					>
					<button
						type="button"
						class="tool-btn tool-btn--sm tool-btn--ghost"
						onclick={() => (source = '')}>Clear</button
					>
				</div>
			</div>
			<label class="visually-hidden" for="md-input">Markdown input</label>
			<textarea
				id="md-input"
				class="tool-textarea"
				style="min-height:420px;"
				bind:value={source}
				spellcheck="false"
			></textarea>
		</div>
		<div class="tool-panel">
			<div class="tool-panel__head"><span class="tool-panel__label">Safe preview</span></div>
			<div class="resource-prose md-preview">
				<!-- eslint-disable-next-line svelte/no-at-html-tags -- renderMarkdown escapes raw HTML before formatting -->
				{@html rendered || '<p>Markdown preview will appear here.</p>'}
			</div>
		</div>
	</div>
	<p class="tool-notice" style="margin-top:12px;">
		This is a practical Markdown subset: headings, emphasis, links, lists, blockquotes, inline code,
		fenced code and horizontal rules. Raw HTML is escaped and tables/footnotes are not supported.
	</p>
</div>

<style>
	.md-preview {
		max-width: none;
		max-height: 560px;
		overflow: auto;
		padding-right: 4px;
	}
	.md-preview :global(h1) {
		font-family: var(--font-display);
		font-size: clamp(26px, 3vw, 36px);
		font-weight: 500;
		letter-spacing: -0.04em;
		line-height: 1.05;
		color: var(--text);
	}
	.md-preview :global(blockquote) {
		padding: 10px 14px;
		border-left: 2px solid var(--border-interactive);
		background: color-mix(in srgb, var(--surface) 60%, transparent);
	}
</style>
