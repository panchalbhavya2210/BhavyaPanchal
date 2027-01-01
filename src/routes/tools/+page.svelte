<script lang="ts">
	import Seo from '$lib/components/seo/Seo.svelte';
	import Breadcrumbs from '$lib/components/resource/Breadcrumbs.svelte';
	import ResourceIndex from '$lib/components/resource/ResourceIndex.svelte';
	import RecentlyUsedTools from '$lib/components/resource/RecentlyUsedTools.svelte';
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import { featuredTools, publishedTools, toolCategories } from '$lib/content/tools';
	import {
		absoluteUrl,
		breadcrumbSchema,
		personSchema,
		site,
		webPageSchema,
		webSiteSchema
	} from '$lib/seo';

	const title = `Developer Tools — Free Online Utilities | ${site.name}`;
	const description =
		'Thirty browser-based developer tools: JSON formatter, JWT decoder, CSS gradient and easing generators, Tailwind colour palettes, image resize and more. Free and local-first.';
	const path = '/tools';

	const items = publishedTools.map((tool) => ({
		slug: tool.slug,
		title: tool.title,
		shortDescription: tool.shortDescription,
		href: `/tools/${tool.slug}`,
		category: tool.category,
		tags: tool.tags,
		publishedAt: tool.publishedAt,
		updatedAt: tool.updatedAt,
		featured: tool.featured
	}));

	const collectionSchema = {
		...webPageSchema({ type: 'CollectionPage', name: title, description, path }),
		about: { '@id': `${site.url}/#person` },
		mainEntity: {
			'@type': 'ItemList',
			itemListOrder: 'https://schema.org/ItemListOrderAscending',
			numberOfItems: publishedTools.length,
			itemListElement: publishedTools.map((tool, index) => ({
				'@type': 'ListItem',
				position: index + 1,
				name: tool.title,
				url: absoluteUrl(`/tools/${tool.slug}`)
			}))
		}
	};
</script>

<Seo
	{title}
	{description}
	{path}
	keywords={[
		'developer tools',
		'online tools',
		'JSON formatter',
		'JWT decoder',
		'CSS gradient generator',
		'Tailwind color generator',
		'Bhavya Panchal'
	]}
	image={{
		src: '/og/pages/tools.png',
		width: 1200,
		height: 630,
		alt: `Developer tools by ${site.name}`
	}}
	schemas={[
		personSchema(),
		webSiteSchema(),
		collectionSchema,
		breadcrumbSchema([
			{ name: 'Home', path: '/' },
			{ name: 'Tools', path: '/tools' }
		])
	]}
/>

<section class="resource-page">
	<div class="site-container">
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Tools' }]} />

		<header class="resource-hero resource-hero--split">
			<div>
				<p class="resource-eyebrow">
					<span class="resource-eyebrow__line" aria-hidden="true"></span>Developer tools · {publishedTools.length}
					utilities
				</p>
				<h1 class="resource-title">
					Developer tools<span class="gradient-text" aria-hidden="true">.</span>
				</h1>
			</div>
			<p class="resource-lead">
				Useful browser-based utilities for design, CSS, data, SEO and everyday debugging. Every tool
				runs locally — your inputs stay in your browser.
			</p>
		</header>

		<section class="resource-section" aria-labelledby="flagship-tools-title">
			<div class="resource-section-head">
				<h2 id="flagship-tools-title" class="resource-section-kicker">Flagship utilities</h2>
				<a class="text-link" href="/resources">All resources →</a>
			</div>
			<div class="flagship-grid">
				{#each featuredTools as tool, index (tool.slug)}
					<a class="flagship-card" href={`/tools/${tool.slug}`}>
						<span class="flagship-card__index"
							>{String(index + 1).padStart(2, '0')} / {tool.category}</span
						>
						<span class="flagship-card__title">{tool.title}</span>
						<span class="flagship-card__desc">{tool.shortDescription}</span>
						<span class="flagship-card__arrow" aria-hidden="true"
							><ArrowUpRight size={18} strokeWidth={1.8} /></span
						>
					</a>
				{/each}
			</div>
		</section>

		<RecentlyUsedTools />

		<section class="resource-section resource-section--tight" aria-labelledby="all-tools-title">
			<div class="resource-section-head">
				<h2 id="all-tools-title" class="resource-section-heading resource-section-title">
					All tools
				</h2>
			</div>
			<ResourceIndex
				{items}
				categories={[...toolCategories]}
				favoriteKind="tool"
				placeholder="Search tools by name, feature or tag…"
				showDate={true}
				searchLabel="Search developer tools"
			/>
		</section>
	</div>
</section>

<style>
	.flagship-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 1px;
		border: 1px solid var(--border);
		border-radius: 14px;
		overflow: hidden;
		background: var(--border);
	}
	.flagship-card {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: 8px;
		min-height: 190px;
		padding: 18px;
		background: var(--canvas);
		color: var(--text);
		text-decoration: none;
		transition: background-color 280ms var(--ease-out-expo);
	}
	.flagship-card:hover,
	.flagship-card:focus-visible {
		background: color-mix(in srgb, var(--surface) 72%, var(--canvas));
	}
	.flagship-card__index {
		color: var(--text-muted);
		font-family: var(--font-mono);
		font-size: 10.5px;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}
	.flagship-card__title {
		font-family: var(--font-display);
		font-size: clamp(21px, 2vw, 28px);
		font-weight: 500;
		line-height: 1.08;
		letter-spacing: -0.035em;
		padding-right: 28px;
	}
	.flagship-card__desc {
		max-width: 34em;
		color: var(--text-secondary);
		font-size: 14px;
		line-height: 1.55;
	}
	.flagship-card__arrow {
		position: absolute;
		top: 16px;
		right: 16px;
		color: var(--text-secondary);
		transition: transform 320ms var(--ease-spring);
	}
	.flagship-card:hover .flagship-card__arrow {
		transform: translate(3px, -3px);
		color: var(--text);
	}
	@media (max-width: 47.999rem) {
		.flagship-grid {
			grid-template-columns: minmax(0, 1fr);
		}
		.flagship-card {
			min-height: 0;
		}
	}
	.resource-section-heading {
		font-size: clamp(24px, 2.4vw, 34px);
	}
</style>
