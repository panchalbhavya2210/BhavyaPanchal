<script lang="ts">
	import Seo from '$lib/components/seo/Seo.svelte';
	import Breadcrumbs from '$lib/components/resource/Breadcrumbs.svelte';
	import { publishedTools } from '$lib/content/tools';
	import { publishedSnippets } from '$lib/content/snippets';
	import { publishedGuides } from '$lib/content/guides';
	import { publishedExperiments } from '$lib/content/experiments';
	import { bookmarks } from '$lib/content/bookmarks';
	import { blogPosts } from '$lib/content/blog';
	import {
		absoluteUrl,
		breadcrumbSchema,
		personSchema,
		site,
		webPageSchema,
		webSiteSchema
	} from '$lib/seo';

	const title = `Resources — Tools, Snippets, Guides & Lab | ${site.name}`;
	const description =
		'Developer resources from Bhavya Panchal: browser tools, code snippets, technical guides, creative experiments, bookmarks and engineering notes.';
	const path = '/resources';

	const sections = [
		{
			title: 'Tools',
			href: '/tools',
			count: publishedTools.length,
			description: 'Browser-based utilities for design, CSS, data and debugging.'
		},
		{
			title: 'Snippets',
			href: '/snippets',
			count: publishedSnippets.length,
			description: 'Small, practical, copy-ready code recipes.'
		},
		{
			title: 'Guides',
			href: '/guides',
			count: publishedGuides.length,
			description: 'Structured technical guides for implementation details.'
		},
		{
			title: 'Lab',
			href: '/lab',
			count: publishedExperiments.length,
			description: 'Interactive creative development experiments.'
		},
		{
			title: 'Bookmarks',
			href: '/bookmarks',
			count: bookmarks.length,
			description: 'Curated developer resources and references.'
		},
		{
			title: 'Blog',
			href: '/blog',
			count: blogPosts.length,
			description: 'Engineering notes and write-ups from building products.'
		}
	];

	const collectionSchema = {
		...webPageSchema({ type: 'CollectionPage', name: title, description, path }),
		about: { '@id': `${site.url}/#person` },
		mainEntity: {
			'@type': 'ItemList',
			itemListOrder: 'https://schema.org/ItemListOrderAscending',
			numberOfItems: sections.length,
			itemListElement: sections.map((section, index) => ({
				'@type': 'ListItem',
				position: index + 1,
				name: section.title,
				url: absoluteUrl(section.href)
			}))
		}
	};
</script>

<Seo
	{title}
	{description}
	{path}
	keywords={[
		'developer resources',
		'developer tools',
		'code snippets',
		'technical guides',
		'creative coding',
		'Bhavya Panchal'
	]}
	image={{
		src: '/og/pages/resources.png',
		width: 1200,
		height: 630,
		alt: `Developer resources by ${site.name}`
	}}
	schemas={[
		personSchema(),
		webSiteSchema(),
		collectionSchema,
		breadcrumbSchema([
			{ name: 'Home', path: '/' },
			{ name: 'Resources', path: '/resources' }
		])
	]}
/>

<section class="resource-page">
	<div class="site-container">
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Resources' }]} />
		<header class="resource-hero resource-hero--split">
			<div>
				<p class="resource-eyebrow">
					<span class="resource-eyebrow__line" aria-hidden="true"></span>Resources
				</p>
				<h1 class="resource-title">
					Things worth keeping<span class="gradient-text" aria-hidden="true">.</span>
				</h1>
			</div>
			<p class="resource-lead">
				A growing library of practical developer utilities, code snippets, guides, creative
				experiments and curated references.
			</p>
		</header>

		<div class="resource-grid resource-section">
			{#each sections as section, index (section.href)}
				<a class="resource-index-link resource-index-item" href={section.href}>
					<div class="resource-index-meta">
						<span>{String(index + 1).padStart(2, '0')}</span><span>{section.count} items</span>
					</div>
					<div>
						<h2 class="resource-index-title">{section.title}</h2>
						<p class="resource-index-desc">{section.description}</p>
					</div>
				</a>
			{/each}
		</div>

		<section class="resource-section" aria-labelledby="resources-start-title">
			<div class="resource-panel-cta">
				<div>
					<p class="resource-section-kicker" id="resources-start-title">Start here</p>
					<h2 class="resource-section-title">Three flagship tools</h2>
					<p class="resource-lead" style="margin-top:8px; font-size:16px;">
						Gradient Generator, CSS Easing Playground and Tailwind Color Generator are the most
						useful places to start.
					</p>
				</div>
				<div class="tool-row">
					<a class="tool-btn tool-btn--primary" href="/tools/gradient-generator"
						>Gradient Generator</a
					>
					<a class="tool-btn" href="/tools/easing-generator">Easing Playground</a>
					<a class="tool-btn tool-btn--ghost" href="/tools/tailwind-colors">Tailwind Colors</a>
				</div>
			</div>
		</section>
	</div>
</section>

<style>
	.resource-panel-cta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 20px 32px;
		padding: 24px;
		border: 1px solid var(--border);
		border-radius: 14px;
		background: color-mix(in srgb, var(--surface) 45%, transparent);
	}
</style>
