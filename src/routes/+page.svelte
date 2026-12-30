<script lang="ts">
	import AboutPreview from '$lib/components/home/AboutPreview.svelte';
	import ExperiencePreview from '$lib/components/home/ExperiencePreview.svelte';
	import Hero from '$lib/components/home/Hero.svelte';
	import SelectedWork from '$lib/components/home/SelectedWork.svelte';
	import Seo from '$lib/components/seo/Seo.svelte';
	import { experiencePreview } from '$lib/content/experience';
	import { aboutPreview } from '$lib/content/profile';
	import { selectedWorkSection } from '$lib/content/projects';
	import { personSchema, profilePageSchema, site, webSiteSchema } from '$lib/seo';

	const keywords = [
		'Bhavya Panchal',
		'full-stack developer',
		'web developer Ahmedabad',
		'React developer',
		'SvelteKit developer',
		'TypeScript',
		'portfolio'
	];
</script>

<Seo
	title={site.title}
	description={site.description}
	path="/"
	{keywords}
	schemas={[personSchema(), webSiteSchema(), profilePageSchema()]}
/>

<Hero />

<SelectedWork
	id={selectedWorkSection.id}
	eyebrow={selectedWorkSection.eyebrow}
	title={selectedWorkSection.title}
	projects={selectedWorkSection.projects}
/>

<AboutPreview
	id={aboutPreview.id}
	eyebrow={aboutPreview.eyebrow}
	statementFirst={aboutPreview.statementFirst}
	statementSecond={aboutPreview.statementSecond}
	statementHighlight={aboutPreview.statementHighlight}
	paragraphs={aboutPreview.paragraphs}
	cta={aboutPreview.cta}
/>

<ExperiencePreview
	id={experiencePreview.id}
	title={experiencePreview.title}
	entries={experiencePreview.entries}
	cta={experiencePreview.cta}
/>
