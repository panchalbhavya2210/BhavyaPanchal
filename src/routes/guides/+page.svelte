<script lang="ts">
	import Seo from '$lib/components/seo/Seo.svelte';
	import Breadcrumbs from '$lib/components/resource/Breadcrumbs.svelte';
	import ResourceIndex from '$lib/components/resource/ResourceIndex.svelte';
	import { publishedGuides, guideCategories } from '$lib/content/guides';
	import {
		absoluteUrl,
		breadcrumbSchema,
		personSchema,
		site,
		webPageSchema,
		webSiteSchema
	} from '$lib/seo';

	const title = `Technical Guides — Practical Implementation Guides | ${site.name}`;
	const description =
		'Structured technical guides on React Router SEO, TypeScript architecture, offline-first mobile apps, SQLite, Tailwind CSS v4, accessibility, PostgreSQL and more.';
	const path = '/guides';

	const items = publishedGuides.map((item) => ({
		slug: item.slug,
		title: item.title,
		shortDescription: item.shortDescription,
		href: `/guides/${item.slug}`,
		category: item.category,
		tags: item.tags,
		publishedAt: item.publishedAt,
		updatedAt: item.updatedAt,
		meta: `${item.sections.length} sections`
	}));

	const collectionSchema = {
		...webPageSchema({ type: 'CollectionPage', name: title, description, path }),
		about: { '@id': `${site.url}/#person` },
		mainEntity: {
			'@type': 'ItemList',
			itemListOrder: 'https://schema.org/ItemListOrderAscending',
			numberOfItems: publishedGuides.length,
			itemListElement: publishedGuides.map((item, index) => ({
				'@type': 'ListItem',
				position: index + 1,
				name: item.title,
				url: absoluteUrl(`/guides/${item.slug}`)
			}))
		}
	};
</script>

<Seo
	{title}
	{description}
	{path}
	keywords={[
		'technical guides',
		'React Router SEO',
		'TypeScript architecture',
		'offline-first React Native',
		'Tailwind CSS v4',
		'PostgreSQL optimization',
		'Bhavya Panchal'
	]}
	image={{
		src: '/og/pages/guides.png',
		width: 1200,
		height: 630,
		alt: `Technical guides by ${site.name}`
	}}
	schemas={[
		personSchema(),
		webSiteSchema(),
		collectionSchema,
		breadcrumbSchema([
			{ name: 'Home', path: '/' },
			{ name: 'Guides', path: '/guides' }
		])
	]}
/>

<section class="resource-page">
	<div class="site-container">
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Guides' }]} />
		<header class="resource-hero resource-hero--split">
			<div>
				<p class="resource-eyebrow">
					<span class="resource-eyebrow__line" aria-hidden="true"></span>Guides · {publishedGuides.length}
					guides
				</p>
				<h1 class="resource-title">
					Technical guides<span class="gradient-text" aria-hidden="true">.</span>
				</h1>
			</div>
			<p class="resource-lead">
				Structured, implementation-focused guides that go deeper than a quick note. Each guide
				includes versions, prerequisites, sections and related tools or snippets.
			</p>
		</header>

		<section class="resource-section resource-section--tight">
			<ResourceIndex
				{items}
				categories={guideCategories}
				favoriteKind="guide"
				placeholder="Search guides by topic, technology or category…"
				showDate={true}
				searchLabel="Search technical guides"
			/>
		</section>
	</div>
</section>
