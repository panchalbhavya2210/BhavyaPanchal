<script lang="ts">
	import Seo from '$lib/components/seo/Seo.svelte';
	import Breadcrumbs from '$lib/components/resource/Breadcrumbs.svelte';
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import { publishedExperiments, experimentCategories } from '$lib/content/experiments';
	import {
		absoluteUrl,
		breadcrumbSchema,
		personSchema,
		site,
		webPageSchema,
		webSiteSchema
	} from '$lib/seo';

	const title = `The Lab — Interactive Creative Coding Experiments | ${site.name}`;
	const description =
		'Interactive creative development experiments: gradient fields, magnetic typography, particle systems, easing visualizers, ASCII type and variable font playgrounds.';
	const path = '/lab';

	const collectionSchema = {
		...webPageSchema({ type: 'CollectionPage', name: title, description, path }),
		about: { '@id': `${site.url}/#person` },
		mainEntity: {
			'@type': 'ItemList',
			itemListOrder: 'https://schema.org/ItemListOrderAscending',
			numberOfItems: publishedExperiments.length,
			itemListElement: publishedExperiments.map((item, index) => ({
				'@type': 'ListItem',
				position: index + 1,
				name: item.title,
				url: absoluteUrl(`/lab/${item.slug}`)
			}))
		}
	};
</script>

<Seo
	{title}
	{description}
	{path}
	keywords={[
		'creative coding',
		'interactive experiments',
		'CSS experiments',
		'canvas experiments',
		'typography experiments',
		'Bhavya Panchal'
	]}
	image={{ src: '/og/pages/lab.png', width: 1200, height: 630, alt: `The Lab by ${site.name}` }}
	schemas={[
		personSchema(),
		webSiteSchema(),
		collectionSchema,
		breadcrumbSchema([
			{ name: 'Home', path: '/' },
			{ name: 'Lab', path: '/lab' }
		])
	]}
/>

<section class="resource-page">
	<div class="site-container">
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Lab' }]} />
		<header class="resource-hero resource-hero--split">
			<div>
				<p class="resource-eyebrow">
					<span class="resource-eyebrow__line" aria-hidden="true"></span>The Lab · {publishedExperiments.length}
					experiments
				</p>
				<h1 class="resource-title">
					The Lab<span class="gradient-text" aria-hidden="true">.</span>
				</h1>
			</div>
			<p class="resource-lead">
				A small playground of interactive type, colour and motion experiments. Built with browser
				APIs, CSS and canvas — lightweight, accessible and respectful of reduced-motion preferences.
			</p>
		</header>

		<section class="resource-section" aria-labelledby="lab-grid-title">
			<div class="resource-section-head">
				<h2 id="lab-grid-title" class="resource-section-kicker">
					All experiments · {experimentCategories.join(' / ')}
				</h2>
				<span class="tool-muted">Open an experiment to interact, adjust or reset it.</span>
			</div>
			<div class="lab-index-grid">
				{#each publishedExperiments as experiment, index (experiment.slug)}
					<a class="lab-index-card" href={`/lab/${experiment.slug}`}>
						<div class="lab-index-meta">
							<span>{String(index + 1).padStart(2, '0')}</span>
							<span>{experiment.category}</span>
							{#if experiment.featured}<span class="resource-featured-mark">Featured</span>{/if}
						</div>
						<h2 class="lab-index-title">
							{experiment.title}<ArrowUpRight size={17} strokeWidth={1.7} aria-hidden="true" />
						</h2>
						<p class="lab-index-desc">{experiment.shortDescription}</p>
						<div class="resource-tags">
							{#each experiment.technology.slice(0, 3) as tech (tech)}<span class="resource-tag"
									>{tech}</span
								>{/each}
						</div>
					</a>
				{/each}
			</div>
		</section>
	</div>
</section>

<style>
	.lab-index-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		border-top: 1px solid var(--border);
	}
	.lab-index-card {
		display: flex;
		flex-direction: column;
		gap: 9px;
		padding-block: clamp(20px, 2.6vw, 30px);
		border-bottom: 1px solid var(--border);
		color: var(--text);
		text-decoration: none;
	}
	.lab-index-meta {
		display: flex;
		flex-wrap: wrap;
		gap: 6px 12px;
		color: var(--text-muted);
		font-family: var(--font-mono);
		font-size: 10.5px;
		letter-spacing: 0.05em;
		text-transform: uppercase;
	}
	.lab-index-title {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		font-family: var(--font-display);
		font-size: clamp(25px, 2.6vw, 36px);
		font-weight: 500;
		line-height: 1.05;
		letter-spacing: -0.04em;
		transition: color 280ms var(--ease-out-expo);
	}
	.lab-index-card:hover .lab-index-title {
		color: var(--link-accent);
	}
	.lab-index-desc {
		max-width: 48em;
		color: var(--text-secondary);
		font-size: 15.5px;
		line-height: 1.65;
	}
	@media (min-width: 48rem) {
		.lab-index-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			column-gap: 48px;
		}
		.lab-index-card:nth-child(odd) {
			padding-right: 24px;
		}
	}
</style>
