<script lang="ts">
	import type { Snippet } from 'svelte';
	import Seo from '$lib/components/seo/Seo.svelte';
	import Breadcrumbs from '$lib/components/resource/Breadcrumbs.svelte';
	import {
		absoluteUrl,
		breadcrumbSchema,
		personSchema,
		site,
		webPageSchema,
		webSiteSchema
	} from '$lib/seo';
	import { socialDateLabel } from '$lib/tools/format';

	let {
		slug,
		page,
		image,
		children
	}: {
		slug: string;
		page: {
			eyebrow: string;
			title: string;
			description: string;
			lastUpdated: string;
			reviewNote: string;
			sections: readonly {
				id: string;
				title: string;
				paragraphs: readonly string[];
				points?: readonly string[];
			}[];
		};
		image?: string;
		children?: Snippet;
	} = $props();

	const path = $derived(`/${slug}`);
	const title = $derived(`${page.title} | ${site.name}`);
	const imageData = $derived({
		src: image ?? `/og/pages/${slug}.png`,
		width: 1200,
		height: 630,
		alt: `${page.title} — ${site.name}`
	});
	const schemas = $derived([
		personSchema(),
		webSiteSchema(),
		webPageSchema({
			type: 'WebPage',
			name: title,
			description: page.description,
			path,
			image: absoluteUrl(imageData.src)
		}),
		breadcrumbSchema([
			{ name: 'Home', path: '/' },
			{ name: page.title, path }
		])
	]);
</script>

<Seo
	{title}
	description={page.description}
	{path}
	{schemas}
	image={imageData}
	keywords={[page.title, 'Bhavya Panchal', 'portfolio']}
/>

<section class="resource-page">
	<div class="site-container legal-shell">
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: page.title }]} />
		<header class="resource-hero">
			<p class="resource-eyebrow">
				<span class="resource-eyebrow__line" aria-hidden="true"></span>{page.eyebrow}
			</p>
			<h1 class="resource-title resource-title--utility">
				{page.title}<span class="gradient-text" aria-hidden="true">.</span>
			</h1>
			<p class="resource-lead">{page.description}</p>
			<p class="tool-muted">Last updated {socialDateLabel(page.lastUpdated)}</p>
		</header>

		<div class="tool-notice" style="margin-top:18px;">{page.reviewNote}</div>

		<div class="resource-prose legal-prose">
			{#each page.sections as section (section.id)}
				<section aria-labelledby={`legal-${section.id}`}>
					<h2 id={`legal-${section.id}`}>{section.title}</h2>
					{#each section.paragraphs as paragraph (paragraph)}<p>{paragraph}</p>{/each}
					{#if section.points?.length}
						<ul>
							{#each section.points as point (point)}<li>{point}</li>{/each}
						</ul>
					{/if}
				</section>
			{/each}
		</div>
		{@render children?.()}
	</div>
</section>

<style>
	.legal-shell {
		max-width: calc(820px + 2 * var(--gutter));
	}
	.legal-prose section {
		margin-top: 34px;
		scroll-margin-top: calc(var(--header-height) + 24px);
	}
	.legal-prose section h2 {
		margin-top: 0;
	}
</style>
