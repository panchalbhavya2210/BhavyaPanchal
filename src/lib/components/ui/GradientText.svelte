<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children, className = '' }: { children: Snippet; className?: string } = $props();
</script>

<span class="gradient-text {className}">{@render children()}</span>
