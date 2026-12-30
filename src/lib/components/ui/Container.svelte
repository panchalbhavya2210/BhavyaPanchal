<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		children,
		className = '',
		id
	}: {
		children: Snippet;
		className?: string;
		id?: string;
	} = $props();
</script>

<div class="site-container {className}" {id}>
	{@render children()}
</div>
