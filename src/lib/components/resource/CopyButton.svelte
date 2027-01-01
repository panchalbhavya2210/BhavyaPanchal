<script lang="ts">
	import Check from '@lucide/svelte/icons/check';
	import Copy from '@lucide/svelte/icons/copy';
	import { trackEvent, type AnalyticsEvent } from '$lib/analytics';

	let {
		text,
		label = 'Copy',
		event = 'tool_copy',
		resourceId,
		variant = 'ghost',
		className = ''
	}: {
		text: string | (() => string);
		label?: string;
		event?: AnalyticsEvent;
		resourceId?: string;
		variant?: 'primary' | 'ghost';
		className?: string;
	} = $props();

	let copied = $state(false);
	let timer = 0;

	async function copy() {
		const value = typeof text === 'function' ? text() : text;
		let ok = false;
		try {
			if (navigator.clipboard?.writeText) {
				await navigator.clipboard.writeText(value);
				ok = true;
			}
		} catch {
			ok = false;
		}
		if (!ok) {
			const area = document.createElement('textarea');
			area.value = value;
			area.setAttribute('readonly', '');
			area.style.position = 'fixed';
			area.style.opacity = '0';
			document.body.appendChild(area);
			area.select();
			try {
				ok = document.execCommand('copy');
			} catch {
				ok = false;
			}
			document.body.removeChild(area);
		}
		if (!ok) return;
		copied = true;
		trackEvent(event, resourceId ? { resource: resourceId } : {});
		window.clearTimeout(timer);
		timer = window.setTimeout(() => (copied = false), 1800);
	}
</script>

<button
	type="button"
	class="tool-btn tool-btn--sm {variant === 'primary'
		? 'tool-btn--primary'
		: 'tool-btn--ghost'} {className}"
	onclick={copy}
	aria-label={copied ? `${label} — copied` : `${label} to clipboard`}
>
	{#if copied}
		<Check size={14} strokeWidth={2} aria-hidden="true" />
		<span>Copied</span>
	{:else}
		<Copy size={14} strokeWidth={1.8} aria-hidden="true" />
		<span>{label}</span>
	{/if}
</button>
