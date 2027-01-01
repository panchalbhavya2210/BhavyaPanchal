<script lang="ts">
	import { onMount } from 'svelte';

	let { sections }: { sections: readonly { id: string; title: string }[] } = $props();
	let active = $state('');

	onMount(() => {
		active = sections[0]?.id ?? '';
		if (typeof IntersectionObserver === 'undefined') return;
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) active = entry.target.id.replace('guide-', '');
				}
			},
			{ rootMargin: '-20% 0px -70% 0px', threshold: 0 }
		);
		for (const section of sections) {
			const el = document.getElementById(`guide-${section.id}`);
			if (el) observer.observe(el);
		}
		return () => observer.disconnect();
	});
</script>

<nav class="guide-toc" aria-label="On this page">
	<p class="resource-section-kicker">On this page</p>
	<ol>
		{#each sections as section (section.id)}
			<li>
				<a
					href={`#guide-${section.id}`}
					class:is-active={active === section.id}
					aria-current={active === section.id ? 'location' : undefined}>{section.title}</a
				>
			</li>
		{/each}
	</ol>
</nav>

<style>
	.guide-toc ol {
		display: flex;
		flex-direction: column;
		gap: 2px;
		margin-top: 10px;
		border-left: 1px solid var(--border);
	}
	.guide-toc a {
		display: block;
		padding: 6px 0 6px 12px;
		margin-left: -1px;
		border-left: 2px solid transparent;
		color: var(--text-secondary);
		font-family: var(--font-body);
		font-size: 13px;
		line-height: 1.45;
		text-decoration: none;
		transition:
			color 240ms var(--ease-out-expo),
			border-color 240ms var(--ease-out-expo);
	}
	.guide-toc a:hover,
	.guide-toc a:focus-visible {
		color: var(--text);
	}
	.guide-toc a.is-active {
		border-left-color: var(--text);
		color: var(--text);
	}
</style>
