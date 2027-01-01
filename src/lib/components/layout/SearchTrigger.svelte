<script lang="ts">
	import Search from '@lucide/svelte/icons/search';
</script>

<button
	type="button"
	class="command-trigger"
	aria-label="Search site (Ctrl+K)"
	onclick={() => window.dispatchEvent(new CustomEvent('bp:open-search'))}
>
	<Search size={15} strokeWidth={1.8} aria-hidden="true" />
	<span class="command-trigger__label">Search</span>
	<span class="command-trigger__hint" aria-hidden="true"
		><span class="tool-kbd">Ctrl</span><span class="tool-kbd">K</span></span
	>
</button>
