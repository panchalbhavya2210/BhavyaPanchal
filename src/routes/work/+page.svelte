<script lang="ts">
	import WorkGallery from '$lib/components/work/WorkGallery.svelte';
	import Seo from '$lib/components/seo/Seo.svelte';
	import { workPage } from '$lib/content/work';
	import {
		absoluteUrl,
		breadcrumbSchema,
		personSchema,
		site,
		webPageSchema,
		webSiteSchema
	} from '$lib/seo';

	const title = 'Work — Web, Mobile & Tool Projects | Bhavya Panchal';
	const description =
		'Case studies by Bhavya Panchal across web, mobile and tools — Recruitment Platform, Content Publishing Platform, Wallnut, Delivery Planner, SourceIN, FII/FPI Tracker and AuthENTiC ENT.';
	const path = '/work';
	const keywords = [
		'Bhavya Panchal work',
		'project portfolio',
		'web development projects',
		'mobile app projects',
		'developer tools',
		'Recruitment Platform',
		'Content Publishing Platform',
		'Wallnut',
		'Delivery Planner',
		'SourceIN',
		'FII FPI Tracker',
		'AuthENTiC ENT'
	];

	const collectionSchema = {
		...webPageSchema({ type: 'CollectionPage', name: title, description, path }),
		about: { '@id': `${site.url}/#person` },
		mainEntity: {
			'@type': 'ItemList',
			itemListOrder: 'https://schema.org/ItemListOrderAscending',
			numberOfItems: workPage.projects.length,
			itemListElement: workPage.projects.map((project, index) => ({
				'@type': 'ListItem',
				position: index + 1,
				name: project.title,
				url: absoluteUrl(project.href)
			}))
		}
	};
</script>

<Seo
	{title}
	{description}
	{path}
	{keywords}
	schemas={[
		personSchema(),
		webSiteSchema(),
		collectionSchema,
		breadcrumbSchema([
			{ name: 'Home', path: '/' },
			{ name: 'Work', path: '/work' }
		])
	]}
/>

<WorkGallery />
