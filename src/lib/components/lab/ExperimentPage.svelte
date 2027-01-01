<script lang="ts">
	import type { Snippet } from 'svelte';
	import { onMount } from 'svelte';
	import Seo from '$lib/components/seo/Seo.svelte';
	import Breadcrumbs from '$lib/components/resource/Breadcrumbs.svelte';
	import RelatedLinks from '$lib/components/resource/RelatedLinks.svelte';
	import {
		getExperiment,
		experimentsBySlugs,
		publishedExperiments
	} from '$lib/content/experiments';
	import { toolsBySlugs } from '$lib/content/tools';
	import {
		absoluteUrl,
		breadcrumbSchema,
		personSchema,
		site,
		webPageSchema,
		webSiteSchema
	} from '$lib/seo';
	import { trackEvent } from '$lib/analytics';

	let { slug, children }: { slug: string; children?: Snippet } = $props();
	const experiment = $derived(getExperiment(slug));

	onMount(() => {
		if (experiment) trackEvent('experiment_open', { resource: experiment.slug });
	});

	const path = $derived(`/lab/${slug}`);
	const title = $derived(`${experiment?.seoTitle ?? 'Experiment'} | ${site.name}`);
	const description = $derived(experiment?.seoDescription ?? '');
	const image = $derived(
		experiment
			? {
					src: experiment.socialImage ?? `/og/lab/${experiment.slug}.png`,
					width: 1200,
					height: 630,
					alt: `${experiment.title} — ${site.name}`
				}
			: undefined
	);

	const schemas = $derived.by(() => {
		if (!experiment) return [];
		const url = absoluteUrl(path);
		return [
			personSchema(),
			webSiteSchema(),
			webPageSchema({
				type: 'WebPage',
				name: title,
				description,
				path,
				image: absoluteUrl(experiment.socialImage ?? `/og/lab/${experiment.slug}.png`)
			}),
			{
				'@context': 'https://schema.org',
				'@type': 'CreativeWork',
				'@id': `${url}#experiment`,
				url,
				name: experiment.title,
				headline: `${experiment.title} — creative coding experiment`,
				description: experiment.description,
				genre: 'Creative coding experiment',
				keywords: [...experiment.tags, 'creative coding', 'interactive experiment'].join(', '),
				inLanguage: 'en-IN',
				image: absoluteUrl(experiment.socialImage ?? `/og/lab/${experiment.slug}.png`),
				author: { '@id': `${site.url}/#person` },
				creator: { '@id': `${site.url}/#person` },
				isPartOf: { '@id': `${site.url}/#website` }
			},
			breadcrumbSchema([
				{ name: 'Home', path: '/' },
				{ name: 'Lab', path: '/lab' },
				{ name: experiment.title, path }
			])
		];
	});

	const relatedGroups = $derived.by(() => {
		if (!experiment) return [];
		return [
			{
				label: 'Related experiments',
				links: experimentsBySlugs(experiment.relatedExperiments)
					.filter((item) => item.slug !== experiment.slug)
					.map((item) => ({ title: item.title, href: `/lab/${item.slug}`, meta: item.category }))
			},
			{
				label: 'Related tools',
				links: toolsBySlugs(experiment.relatedTools).map((item) => ({
					title: item.title,
					href: `/tools/${item.slug}`,
					meta: item.category
				}))
			}
		];
	});

	const index = $derived(publishedExperiments.findIndex((item) => item.slug === slug));
</script>

{#if experiment}
	<Seo
		{title}
		{description}
		{path}
		keywords={[
			experiment.title,
			...experiment.tags,
			'creative coding',
			'experiment',
			'Bhavya Panchal'
		]}
		{image}
		{schemas}
	/>

	<section class="resource-page">
		<div class="site-container">
			<Breadcrumbs
				items={[
					{ label: 'Home', href: '/' },
					{ label: 'Lab', href: '/lab' },
					{ label: experiment.title }
				]}
			/>
			<header class="resource-hero">
				<p class="resource-eyebrow">
					<span class="resource-eyebrow__line" aria-hidden="true"></span>Lab · {experiment.category} ·
					{String(index + 1).padStart(2, '0')} / {publishedExperiments.length}
				</p>
				<h1 class="resource-title resource-title--utility">
					{experiment.title}<span class="gradient-text" aria-hidden="true">.</span>
				</h1>
				<p class="resource-lead">{experiment.description}</p>
			</header>

			<div class="lab-experiment-content">
				{@render children?.()}
			</div>

			<section class="resource-section" aria-labelledby="exp-about-title">
				<div class="resource-grid--two lab-info-grid">
					<div class="resource-prose">
						<h2 id="exp-about-title" class="resource-section-title">About this experiment</h2>
						<p>{experiment.concept}</p>
						{#if experiment.controls?.length}
							<h3>Interaction</h3>
							<ul>
								{#each experiment.controls as control (control)}<li>{control}</li>{/each}
							</ul>
						{/if}
					</div>
					<div class="resource-prose">
						<h2 class="resource-section-title">Technology &amp; implementation</h2>
						<p>Built with {experiment.technology.join(', ')}.</p>
						<div class="resource-tags" style="margin-top:12px;">
							{#each experiment.technology as tech (tech)}<span class="resource-tag">{tech}</span
								>{/each}
						</div>
						<p class="resource-callout" style="margin-top:16px;">
							Animation loops pause when offscreen or when the tab is hidden and clean up all
							listeners on unmount. Motion is reduced or replaced with a static frame under <code
								>prefers-reduced-motion</code
							>.
						</p>
					</div>
				</div>
			</section>

			{#if relatedGroups.some((group) => group.links.length)}
				<section class="resource-section" aria-labelledby="exp-related-title">
					<div class="resource-section-head">
						<h2 id="exp-related-title" class="resource-section-title">More from the lab</h2>
					</div>
					<RelatedLinks groups={relatedGroups} />
				</section>
			{/if}

			<nav class="resource-section resource-section--tight lab-nav" aria-label="Lab navigation">
				<a class="tool-btn tool-btn--sm tool-btn--ghost" href="/lab">← All experiments</a>
				{#if index > 0}
					<a
						class="tool-btn tool-btn--sm tool-btn--ghost"
						href={`/lab/${publishedExperiments[index - 1].slug}`}
						>← {publishedExperiments[index - 1].title}</a
					>
				{/if}
				{#if index < publishedExperiments.length - 1}
					<a
						class="tool-btn tool-btn--sm tool-btn--ghost"
						href={`/lab/${publishedExperiments[index + 1].slug}`}
						>{publishedExperiments[index + 1].title} →</a
					>
				{/if}
			</nav>
		</div>
	</section>
{/if}

<style>
	.lab-experiment-content {
		margin-top: clamp(20px, 3vw, 32px);
	}
	.lab-info-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 28px 48px;
	}
	.lab-nav {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 10px;
		padding-top: 18px;
		border-top: 1px solid var(--border);
	}
	@media (min-width: 48rem) {
		.lab-info-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			align-items: start;
		}
	}
</style>
