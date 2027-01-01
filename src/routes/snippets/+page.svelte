<script lang="ts">
	import Seo from '$lib/components/seo/Seo.svelte';
	import Breadcrumbs from '$lib/components/resource/Breadcrumbs.svelte';
	import ResourceIndex from '$lib/components/resource/ResourceIndex.svelte';
	import { publishedSnippets, snippetCategories } from '$lib/content/snippets';
	import {
		absoluteUrl,
		breadcrumbSchema,
		personSchema,
		site,
		webPageSchema,
		webSiteSchema
	} from '$lib/seo';

	const title = `Code Snippets — Reusable React, TypeScript, CSS & More | ${site.name}`;
	const description =
		'A searchable library of practical code snippets for React, TypeScript, JavaScript, CSS, Tailwind CSS, React Router, Express and developer workflows.';
	const path = '/snippets';

	const items = publishedSnippets.map((item) => ({
		slug: item.slug,
		title: item.title,
		shortDescription: item.shortDescription,
		href: `/snippets/${item.slug}`,
		category: item.category,
		tags: item.tags,
		publishedAt: item.publishedAt,
		updatedAt: item.updatedAt,
		meta: item.language
	}));

	const collectionSchema = {
		...webPageSchema({ type: 'CollectionPage', name: title, description, path }),
		about: { '@id': `${site.url}/#person` },
		mainEntity: {
			'@type': 'ItemList',
			itemListOrder: 'https://schema.org/ItemListOrderAscending',
			numberOfItems: publishedSnippets.length,
			itemListElement: publishedSnippets.map((item, index) => ({
				'@type': 'ListItem',
				position: index + 1,
				name: item.title,
				url: absoluteUrl(`/snippets/${item.slug}`)
			}))
		}
	};
</script>

<Seo
	{title}
	{description}
	{path}
	keywords={[
		'code snippets',
		'React hooks',
		'TypeScript snippets',
		'CSS snippets',
		'Tailwind CSS',
		'Express',
		'Bhavya Panchal'
	]}
	image={{
		src: '/og/pages/snippets.png',
		width: 1200,
		height: 630,
		alt: `Code snippets by ${site.name}`
	}}
	schemas={[
		personSchema(),
		webSiteSchema(),
		collectionSchema,
		breadcrumbSchema([
			{ name: 'Home', path: '/' },
			{ name: 'Snippets', path: '/snippets' }
		])
	]}
/>

<section class="resource-page">
	<div class="site-container">
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Snippets' }]} />
		<header class="resource-hero resource-hero--split">
			<div>
				<p class="resource-eyebrow">
					<span class="resource-eyebrow__line" aria-hidden="true"></span>Snippets · {publishedSnippets.length}
					recipes
				</p>
				<h1 class="resource-title">
					Code snippets<span class="gradient-text" aria-hidden="true">.</span>
				</h1>
			</div>
			<p class="resource-lead">
				Small, practical code recipes I reach for while building interfaces and APIs. Each snippet
				includes usage notes, dependencies and related resources.
			</p>
		</header>

		<section class="resource-section resource-section--tight">
			<ResourceIndex
				{items}
				categories={snippetCategories}
				favoriteKind="snippet"
				placeholder="Search snippets by title, language or topic…"
				showDate={true}
				searchLabel="Search code snippets"
			/>
		</section>
	</div>
</section>
