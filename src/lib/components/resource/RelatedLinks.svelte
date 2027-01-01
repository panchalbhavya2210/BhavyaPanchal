<script lang="ts">
	let {
		groups
	}: {
		groups: readonly {
			label: string;
			links: readonly { title: string; href: string; meta?: string }[];
		}[];
	} = $props();
</script>

{#if groups.some((group) => group.links.length)}
	<div class="resource-grid--two related-links">
		{#each groups.filter((group) => group.links.length) as group (group.label)}
			<div>
				<p class="resource-section-kicker">{group.label}</p>
				<ul class="resource-link-list">
					{#each group.links as link (link.href)}
						<li>
							<a class="resource-link-row" href={link.href}>
								<span class="resource-link-row__title">{link.title}</span>
								{#if link.meta}<span class="resource-link-row__meta">{link.meta}</span>{/if}
							</a>
						</li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>
{/if}

<style>
	.related-links {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 28px;
	}
	@media (min-width: 48rem) {
		.related-links {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 32px 48px;
		}
	}
</style>
