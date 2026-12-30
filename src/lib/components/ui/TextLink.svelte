<script lang="ts">
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import type { Snippet } from 'svelte';

	let {
		href,
		children,
		external = false,
		arrow = 'right',
		className = ''
	}: {
		href: string;
		children: Snippet;
		external?: boolean;
		arrow?: 'right' | 'up-right' | 'none';
		className?: string;
	} = $props();
</script>

<a
	class="text-link {className}"
	{href}
	target={external ? '_blank' : undefined}
	rel={external ? 'noopener noreferrer' : undefined}
>
	<span>{@render children()}</span>
	{#if arrow === 'right'}
		<ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
	{:else if arrow === 'up-right'}
		<ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
	{/if}
</a>
