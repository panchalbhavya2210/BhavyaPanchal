<script lang="ts">
	import Seo from '$lib/components/seo/Seo.svelte';
	import Breadcrumbs from '$lib/components/resource/Breadcrumbs.svelte';
	import ResourceIndex from '$lib/components/resource/ResourceIndex.svelte';
	import { bookmarks, bookmarkCategories, bookmarkCheckedAt } from '$lib/content/bookmarks';
	import { breadcrumbSchema, personSchema, site, webPageSchema, webSiteSchema } from '$lib/seo';
	import { socialDateLabel } from '$lib/tools/format';

	const title = `Developer Bookmarks — Curated Frontend & Backend Resources | ${site.name}`;
	const description =
		'A curated developer directory covering design inspiration, typography, colours, icons, animation, frontend, backend, documentation, performance, accessibility and SEO.';
	const path = '/bookmarks';

	const items = bookmarks.map((item) => ({
		slug: item.slug,
		title: item.title,
		shortDescription: item.shortDescription,
		href: item.href,
		category: item.category,
		tags: item.tags,
		publishedAt: item.publishedAt,
		updatedAt: item.updatedAt,
		featured: item.featured,
		meta: item.domain,
		external: true
	}));

	const collectionSchema = {
		...webPageSchema({ type: 'CollectionPage', name: title, description, path }),
		about: { '@id': `${site.url}/#person` },
		mainEntity: {
			'@type': 'ItemList',
			itemListOrder: 'https://schema.org/ItemListOrderAscending',
			numberOfItems: bookmarks.length,
			itemListElement: bookmarks.map((item, index) => ({
				'@type': 'ListItem',
				position: index + 1,
				name: item.title,
				url: item.href
			}))
		}
	};
</script>

<Seo
	{title}
	{description}
	{path}
	keywords={[
		'developer bookmarks',
		'frontend resources',
		'design resources',
		'CSS references',
		'accessibility resources',
		'SEO resources',
		'Bhavya Panchal'
	]}
	image={{
		src: '/og/pages/bookmarks.png',
		width: 1200,
		height: 630,
		alt: `Developer bookmarks by ${site.name}`
	}}
	schemas={[
		personSchema(),
		webSiteSchema(),
		collectionSchema,
		breadcrumbSchema([
			{ name: 'Home', path: '/' },
			{ name: 'Bookmarks', path: '/bookmarks' }
		])
	]}
/>

<section class="resource-page">
	<div class="site-container">
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Bookmarks' }]} />
		<header class="resource-hero resource-hero--split">
			<div>
				<p class="resource-eyebrow">
					<span class="resource-eyebrow__line" aria-hidden="true"></span>Bookmarks · {bookmarks.length}
					resources
				</p>
				<h1 class="resource-title">
					Bookmarks<span class="gradient-text" aria-hidden="true">.</span>
				</h1>
			</div>
			<p class="resource-lead">
				Curated documentation, design references and developer tools I keep returning to. Links open
				in a new tab; external sites have their own terms and privacy policies.
			</p>
		</header>

		<p class="tool-muted" style="margin-top:14px;">
			Links verified {socialDateLabel(bookmarkCheckedAt)}. External resources are not endorsements
			and can change or move over time.
		</p>

		<section class="resource-section resource-section--tight" aria-label="Developer bookmarks">
			<ResourceIndex
				{items}
				categories={bookmarkCategories}
				placeholder="Search bookmarks by name, category or topic…"
				searchLabel="Search developer bookmarks"
			/>
		</section>
	</div>
</section>
