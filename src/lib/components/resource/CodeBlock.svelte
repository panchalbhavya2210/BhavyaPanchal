<script lang="ts">
	import CopyButton from './CopyButton.svelte';
	import { highlightCode } from '$lib/tools/highlight';
	import type { AnalyticsEvent } from '$lib/analytics';

	let {
		code,
		language = 'text',
		title,
		copyLabel = 'Copy',
		event = 'tool_copy',
		resourceId,
		showCopy = true
	}: {
		code: string;
		language?: string;
		title?: string;
		copyLabel?: string;
		event?: AnalyticsEvent;
		resourceId?: string;
		showCopy?: boolean;
	} = $props();

	const highlighted = $derived(highlightCode(code, language));
</script>

<!-- eslint-disable svelte/no-at-html-tags -- highlightCode escapes all HTML before wrapping tokens -->
<div class="code-block">
	<div class="code-block__head">
		<span class="code-block__label">{title ?? language ?? 'code'}</span>
		{#if showCopy}
			<CopyButton text={code} label={copyLabel} {event} {resourceId} />
		{/if}
	</div>
	<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
	<pre tabindex="0" aria-label={`${title ?? language ?? 'Code'} block`}><code
			class="language-{language}">{@html highlighted}</code
		></pre>
</div>
