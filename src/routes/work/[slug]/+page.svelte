<script lang="ts">
	import CaseStudyView from '$lib/components/work/CaseStudyView.svelte';
	import Seo from '$lib/components/seo/Seo.svelte';
	import {
		absoluteUrl,
		breadcrumbSchema,
		personSchema,
		site,
		webSiteSchema,
		webPageSchema
	} from '$lib/seo';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const project = $derived(data.project);
	const content = $derived(data.content);
	const hero = $derived(data.hero);
	const sections = $derived(data.sections);

	const title = $derived(`${content.seoTitle} | ${site.name}`);
	const description = $derived(content.seoDescription);
	const image = $derived({
		src: hero.webp,
		width: hero.width,
		height: hero.height,
		alt: hero.alt
	});

	const pageSchema = $derived(
		webPageSchema({
			type: 'WebPage',
			name: title,
			description,
			path: project.href,
			image: absoluteUrl(hero.webp)
		})
	);

	const caseSchema = $derived({
		'@context': 'https://schema.org',
		'@type': 'CreativeWork',
		'@id': `${absoluteUrl(project.href)}#case-study`,
		url: absoluteUrl(project.href),
		name: `${project.title} — ${content.kind}`,
		headline: `${project.title} case study`,
		description,
		genre: content.kind,
		keywords: content.keywords.join(', '),
		inLanguage: 'en-IN',
		image: {
			'@type': 'ImageObject',
			url: absoluteUrl(hero.webp),
			width: hero.width,
			height: hero.height,
			caption: hero.alt
		},
		author: { '@id': `${site.url}/#person` },
		creator: { '@id': `${site.url}/#person` },
		about: {
			'@type': 'Thing',
			name: project.title,
			description: project.caption
		},
		mainEntityOfPage: { '@id': `${absoluteUrl(project.href)}#webpage` },
		isPartOf: { '@id': `${site.url}/#website` }
	});

	const breadcrumbs = $derived(
		breadcrumbSchema([
			{ name: 'Home', path: '/' },
			{ name: 'Work', path: '/work' },
			{ name: project.title, path: project.href }
		])
	);
</script>

<Seo
	{title}
	{description}
	path={project.href}
	type="article"
	{image}
	keywords={content.keywords}
	schemas={[personSchema(), webSiteSchema(), pageSchema, caseSchema, breadcrumbs]}
/>

<CaseStudyView {project} {content} {hero} {sections} previous={data.previous} next={data.next} />
