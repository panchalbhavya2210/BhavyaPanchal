<script lang="ts">
	import { onMount } from 'svelte';
	import { getTool } from '$lib/content/tools';
	import { clearRecentTools, getRecentTools, subscribeStorage } from '$lib/storage';

	let recent = $state<string[]>([]);

	onMount(() => {
		const refresh = () => (recent = getRecentTools());
		refresh();
		return subscribeStorage(refresh);
	});

	const tools = $derived(
		recent
			.map((slug) => getTool(slug))
			.filter((item): item is NonNullable<ReturnType<typeof getTool>> => Boolean(item))
	);
</script>

{#if tools.length}
	<section class="resource-section resource-section--tight" aria-labelledby="recent-tools-title">
		<div class="resource-section-head">
			<h2 id="recent-tools-title" class="resource-section-kicker">Recently used tools</h2>
			<button
				type="button"
				class="tool-btn tool-btn--sm tool-btn--ghost"
				onclick={() => {
					clearRecentTools();
					recent = [];
				}}>Clear history</button
			>
		</div>
		<div class="resource-search__filters">
			{#each tools as tool (tool.slug)}
				<a class="resource-search__chip" href={`/tools/${tool.slug}`}>{tool.title}</a>
			{/each}
		</div>
		<p class="tool-muted" style="margin-top:8px;">
			Only tool identifiers are stored locally in your browser. Inputs and outputs are never saved.
		</p>
	</section>
{/if}
