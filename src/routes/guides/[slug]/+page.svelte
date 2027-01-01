<script lang="ts">
	import { onMount } from 'svelte';
	import Seo from '$lib/components/seo/Seo.svelte';
	import Breadcrumbs from '$lib/components/resource/Breadcrumbs.svelte';
	import CodeBlock from '$lib/components/resource/CodeBlock.svelte';
	import FavoriteButton from '$lib/components/resource/FavoriteButton.svelte';
	import TableOfContents from '$lib/components/resource/TableOfContents.svelte';
	import RelatedLinks from '$lib/components/resource/RelatedLinks.svelte';
	import { guidesBySlugs } from '$lib/content/guides';
	import { toolsBySlugs } from '$lib/content/tools';
	import { snippetsBySlugs } from '$lib/content/snippets';
	import {
		absoluteUrl,
		breadcrumbSchema,
		personSchema,
		site,
		webPageSchema,
		webSiteSchema
	} from '$lib/seo';
	import { socialDateLabel } from '$lib/tools/format';
	import { trackEvent } from '$lib/analytics';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const guide = $derived(data.guide);
	const path = $derived(`/guides/${guide.slug}`);
	const title = $derived(`${guide.seoTitle} | ${site.name}`);
	const description = $derived(guide.seoDescription);
	const image = $derived({
		src: guide.socialImage ?? `/og/guides/${guide.slug}.png`,
		width: 1200,
		height: 630,
		alt: `${guide.title} — ${site.name}`
	});
	let progress = $state(0);
	let articleEl = $state<HTMLElement | null>(null);

	onMount(() => {
		trackEvent('guide_view', { resource: guide.slug });
		let ticking = false;
		function update() {
			ticking = false;
			if (!articleEl) return;
			const rect = articleEl.getBoundingClientRect();
			const total = rect.height - window.innerHeight;
			const scrolled = Math.min(1, Math.max(0, -rect.top / Math.max(1, total)));
			progress = scrolled;
		}
		function onScroll() {
			if (!ticking) {
				ticking = true;
				requestAnimationFrame(update);
			}
		}
		update();
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onScroll, { passive: true });
		return () => {
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onScroll);
		};
	});

	const schemas = $derived.by(() => {
		const article = {
			'@context': 'https://schema.org',
			'@type': 'TechArticle',
			'@id': `${absoluteUrl(path)}#article`,
			url: absoluteUrl(path),
			mainEntityOfPage: { '@id': `${absoluteUrl(path)}#webpage` },
			headline: guide.title,
			description,
			datePublished: guide.publishedAt,
			dateModified: guide.updatedAt,
			dateReviewed: guide.lastReviewed,
			inLanguage: 'en-IN',
			proficiencyLevel: 'Intermediate',
			dependencies: guide.prerequisites.join('; '),
			keywords: guide.tags.join(', '),
			author: { '@id': `${site.url}/#person` },
			publisher: { '@id': `${site.url}/#person` },
			image: absoluteUrl(guide.socialImage ?? `/og/guides/${guide.slug}.png`),
			isPartOf: { '@id': `${site.url}/#website` }
		};
		return [
			personSchema(),
			webSiteSchema(),
			webPageSchema({
				type: 'WebPage',
				name: title,
				description,
				path,
				image: absoluteUrl(guide.socialImage ?? `/og/guides/${guide.slug}.png`)
			}),
			article,
			breadcrumbSchema([
				{ name: 'Home', path: '/' },
				{ name: 'Guides', path: '/guides' },
				{ name: guide.title, path }
			])
		];
	});

	const relatedGroups = $derived([
		{
			label: 'Related tools',
			links: toolsBySlugs(guide.relatedTools).map((item) => ({
				title: item.title,
				href: `/tools/${item.slug}`,
				meta: item.category
			}))
		},
		{
			label: 'Related snippets',
			links: snippetsBySlugs(guide.relatedSnippets).map((item) => ({
				title: item.title,
				href: `/snippets/${item.slug}`,
				meta: item.language
			}))
		},
		{
			label: 'Related guides',
			links: guidesBySlugs(guide.relatedGuides)
				.filter((item) => item.slug !== guide.slug)
				.map((item) => ({ title: item.title, href: `/guides/${item.slug}`, meta: item.category }))
		}
	]);
</script>

<Seo
	{title}
	{description}
	{path}
	keywords={[guide.title, ...guide.tags, 'guide', 'Bhavya Panchal']}
	{image}
	{schemas}
/>

<div class="guide-progress" aria-hidden="true">
	<span style={`transform:scaleX(${progress});`}></span>
</div>

<section class="resource-page">
	<div class="site-container">
		<Breadcrumbs
			items={[
				{ label: 'Home', href: '/' },
				{ label: 'Guides', href: '/guides' },
				{ label: guide.title }
			]}
		/>
		<header class="resource-hero">
			<div class="resource-eyebrow">
				<span class="resource-eyebrow__line" aria-hidden="true"></span>
				<span>Guide · {guide.category}</span>
				<FavoriteButton kind="guide" slug={guide.slug} />
			</div>
			<h1 class="resource-title resource-title--utility">
				{guide.title}<span class="gradient-text" aria-hidden="true">.</span>
			</h1>
			<p class="resource-lead">{guide.description}</p>
			<div class="guide-meta-row">
				<span class="resource-tag">Last reviewed {socialDateLabel(guide.lastReviewed)}</span>
				<span class="resource-tag">Versions: {guide.versions}</span>
				{#each guide.tags.slice(0, 4) as tag (tag)}<span class="resource-tag">{tag}</span>{/each}
			</div>
		</header>

		<div class="guide-layout resource-section resource-section--tight">
			<aside class="guide-aside">
				<TableOfContents sections={guide.sections} />
				<div class="guide-aside-box">
					<p class="resource-section-kicker">Prerequisites</p>
					<ul>
						{#each guide.prerequisites as item (item)}<li>{item}</li>{/each}
					</ul>
				</div>
			</aside>

			<article class="guide-article" bind:this={articleEl}>
				<div class="resource-prose guide-prose">
					{#each guide.intro as paragraph (paragraph)}
						<p>{paragraph}</p>
					{/each}
					{#each guide.sections as section (section.id)}
						<section aria-labelledby={`guide-${section.id}`}>
							<h2 id={`guide-${section.id}`}>{section.title}</h2>
							{#each section.paragraphs ?? [] as paragraph (paragraph)}
								<p>{paragraph}</p>
							{/each}
							{#if section.points?.length}
								<ul>
									{#each section.points as point (point)}<li>{point}</li>{/each}
								</ul>
							{/if}
							{#each section.code ?? [] as block, index (index)}
								<div style="margin-top:16px;">
									<CodeBlock
										code={block.code}
										language={block.language}
										title={block.title ?? block.language}
										resourceId={guide.slug}
									/>
								</div>
							{/each}
							{#if section.callout}
								<div class="resource-callout" role="note"><p>{section.callout}</p></div>
							{/if}
						</section>
					{/each}
				</div>
			</article>
		</div>

		<nav class="resource-section resource-section--tight snippet-nav" aria-label="Guide navigation">
			{#if data.previous}
				<a class="tool-btn tool-btn--sm tool-btn--ghost" href={`/guides/${data.previous.slug}`}
					>← {data.previous.title}</a
				>
			{:else}<span></span>{/if}
			<a class="tool-btn tool-btn--sm tool-btn--ghost" href="/guides">All guides</a>
			{#if data.next}
				<a class="tool-btn tool-btn--sm tool-btn--ghost" href={`/guides/${data.next.slug}`}
					>{data.next.title} →</a
				>
			{/if}
		</nav>

		{#if relatedGroups.some((group) => group.links.length)}
			<section class="resource-section" aria-labelledby="guide-related-title">
				<div class="resource-section-head">
					<h2 id="guide-related-title" class="resource-section-title">Related resources</h2>
				</div>
				<RelatedLinks groups={relatedGroups} />
			</section>
		{/if}
	</div>
</section>

<style>
	.guide-progress {
		position: sticky;
		top: var(--header-height);
		z-index: 40;
		height: 2px;
		background: transparent;
	}
	.guide-progress span {
		display: block;
		height: 100%;
		background: var(--gradient-art);
		transform-origin: left center;
		transition: transform 120ms linear;
	}
	.guide-meta-row {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}
	.guide-layout {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 28px;
	}
	.guide-aside {
		display: flex;
		flex-direction: column;
		gap: 22px;
	}
	.guide-aside-box {
		padding-top: 14px;
		border-top: 1px solid var(--border);
	}
	.guide-aside-box ul {
		display: flex;
		flex-direction: column;
		gap: 6px;
		margin-top: 10px;
		padding-left: 1.1em;
		list-style: disc;
		color: var(--text-secondary);
		font-size: 13px;
		line-height: 1.55;
	}
	.guide-article {
		min-width: 0;
	}
	.guide-prose {
		max-width: 50em;
	}
	.guide-prose section {
		margin-top: 38px;
		scroll-margin-top: calc(var(--header-height) + 24px);
	}
	.guide-prose section h2 {
		margin-top: 0;
	}
	.guide-prose section > * + * {
		margin-top: 14px;
	}
	@media (min-width: 64rem) {
		.guide-layout {
			grid-template-columns: 230px minmax(0, 1fr);
			gap: 56px;
			align-items: start;
		}
		.guide-aside {
			position: sticky;
			top: calc(var(--header-height) + 28px);
		}
	}
</style>
