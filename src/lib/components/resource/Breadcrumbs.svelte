<script lang="ts">
	import ChevronRight from '@lucide/svelte/icons/chevron-right';

	type Crumb = { label: string; href?: string };
	let { items }: { items: readonly Crumb[] } = $props();
</script>

<nav class="resource-breadcrumbs" aria-label="Breadcrumb">
	{#each items as item, index (item.label)}
		{#if index > 0}
			<ChevronRight
				size={13}
				strokeWidth={1.8}
				aria-hidden="true"
				class="resource-breadcrumbs__chevron"
			/>
		{/if}
		{#if item.href && index < items.length - 1}
			<a href={item.href}>{item.label}</a>
		{:else}
			<span aria-current="page">{item.label}</span>
		{/if}
	{/each}
</nav>
