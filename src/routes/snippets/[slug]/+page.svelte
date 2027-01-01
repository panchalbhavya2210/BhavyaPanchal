<script lang="ts">
	import { onMount } from 'svelte';
	import Seo from '$lib/components/seo/Seo.svelte';
	import Breadcrumbs from '$lib/components/resource/Breadcrumbs.svelte';
	import CodeBlock from '$lib/components/resource/CodeBlock.svelte';
	import FavoriteButton from '$lib/components/resource/FavoriteButton.svelte';
	import RelatedLinks from '$lib/components/resource/RelatedLinks.svelte';
	import { snippetsBySlugs } from '$lib/content/snippets';
	import { toolsBySlugs } from '$lib/content/tools';
	import { guidesBySlugs } from '$lib/content/guides';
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
	const snippet = $derived(data.snippet);
	const path = $derived(`/snippets/${snippet.slug}`);
	const title = $derived(`${snippet.seoTitle} | ${site.name}`);
	const description = $derived(snippet.seoDescription);
	const image = $derived({
		src: snippet.socialImage ?? `/og/snippets/${snippet.slug}.png`,
		width: 1200,
		height: 630,
		alt: `${snippet.title} — ${site.name}`
	});

	onMount(() => {
		trackEvent('guide_view', { resource: snippet.slug, resource_type: 'snippet' });
	});

	const schemas = $derived.by(() => {
		const article = {
			'@context': 'https://schema.org',
			'@type': 'TechArticle',
			'@id': `${absoluteUrl(path)}#article`,
			url: absoluteUrl(path),
			mainEntityOfPage: { '@id': `${absoluteUrl(path)}#webpage` },
			headline: snippet.title,
			description,
			datePublished: snippet.publishedAt,
			dateModified: snippet.updatedAt,
			inLanguage: 'en-IN',
			proficiencyLevel: 'Beginner',
			keywords: [...snippet.tags, snippet.language].join(', '),
			author: { '@id': `${site.url}/#person` },
			publisher: { '@id': `${site.url}/#person` },
			image: absoluteUrl(snippet.socialImage ?? `/og/snippets/${snippet.slug}.png`),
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
				image: absoluteUrl(snippet.socialImage ?? `/og/snippets/${snippet.slug}.png`)
			}),
			article,
			breadcrumbSchema([
				{ name: 'Home', path: '/' },
				{ name: 'Snippets', path: '/snippets' },
				{ name: snippet.title, path }
			])
		];
	});

	const relatedGroups = $derived([
		{
			label: 'Related tools',
			links: toolsBySlugs(snippet.relatedTools).map((item) => ({
				title: item.title,
				href: `/tools/${item.slug}`,
				meta: item.category
			}))
		},
		{
			label: 'Related guides',
			links: guidesBySlugs(snippet.relatedGuides).map((item) => ({
				title: item.title,
				href: `/guides/${item.slug}`,
				meta: 'Guide'
			}))
		},
		{
			label: 'Related snippets',
			links: snippetsBySlugs(snippet.relatedSnippets).map((item) => ({
				title: item.title,
				href: `/snippets/${item.slug}`,
				meta: item.language
			}))
		}
	]);
</script>

<Seo
	{title}
	{description}
	{path}
	keywords={[snippet.title, ...snippet.tags, snippet.language, 'code snippet', 'Bhavya Panchal']}
	{image}
	{schemas}
/>

<section class="resource-page">
	<div class="site-container">
		<Breadcrumbs
			items={[
				{ label: 'Home', href: '/' },
				{ label: 'Snippets', href: '/snippets' },
				{ label: snippet.title }
			]}
		/>
		<header class="resource-hero">
			<div class="resource-eyebrow">
				<span class="resource-eyebrow__line" aria-hidden="true"></span>
				<span>Snippet · {snippet.category} · {snippet.language}</span>
				<FavoriteButton kind="snippet" slug={snippet.slug} />
			</div>
			<h1 class="resource-title resource-title--utility">
				{snippet.title}<span class="gradient-text" aria-hidden="true">.</span>
			</h1>
			<p class="resource-lead">{snippet.description}</p>
		</header>

		<div class="snippet-layout resource-section resource-section--tight">
			<div class="snippet-main">
				<CodeBlock
					code={snippet.code}
					language={snippet.language}
					title={`${snippet.title}.${snippet.language}`}
					copyLabel="Copy code"
					event="snippet_copy"
					resourceId={snippet.slug}
				/>
				<div class="resource-prose" style="margin-top:20px;">
					<h2 id="snippet-usage">Usage</h2>
					<p>{snippet.usage}</p>
					{#if snippet.notes}
						<p>{snippet.notes}</p>
					{/if}
					<h2 id="snippet-compat">Dependencies &amp; compatibility</h2>
					<ul>
						<li><strong>Dependencies:</strong> {snippet.dependencies}</li>
						<li><strong>Compatibility:</strong> {snippet.compatibility}</li>
					</ul>
				</div>
			</div>

			<aside class="snippet-aside" aria-label="Snippet details">
				<div class="snippet-meta">
					<p class="resource-section-kicker">Details</p>
					<dl>
						<div>
							<dt>Language</dt>
							<dd>{snippet.language}</dd>
						</div>
						<div>
							<dt>Category</dt>
							<dd>{snippet.category}</dd>
						</div>
						<div>
							<dt>Updated</dt>
							<dd>{socialDateLabel(snippet.updatedAt)}</dd>
						</div>
						<div>
							<dt>Dependencies</dt>
							<dd>{snippet.dependencies}</dd>
						</div>
					</dl>
				</div>
				<div class="snippet-meta">
					<p class="resource-section-kicker">Tags</p>
					<div class="resource-tags">
						{#each snippet.tags as tag (tag)}<span class="resource-tag">{tag}</span>{/each}
					</div>
				</div>
				{#if snippet.faq?.length}
					<div class="snippet-meta">
						<p class="resource-section-kicker">Notes</p>
						{#each snippet.faq as item (item.question)}
							<p style="margin-top:8px;"><strong>{item.question}</strong></p>
							<p class="tool-muted">{item.answer}</p>
						{/each}
					</div>
				{/if}
			</aside>
		</div>

		<nav
			class="resource-section resource-section--tight snippet-nav"
			aria-label="Snippet navigation"
		>
			{#if data.previous}
				<a class="tool-btn tool-btn--sm tool-btn--ghost" href={`/snippets/${data.previous.slug}`}
					>← {data.previous.title}</a
				>
			{:else}<span></span>{/if}
			<a class="tool-btn tool-btn--sm tool-btn--ghost" href="/snippets">All snippets</a>
			{#if data.next}
				<a class="tool-btn tool-btn--sm tool-btn--ghost" href={`/snippets/${data.next.slug}`}
					>{data.next.title} →</a
				>
			{/if}
		</nav>

		{#if relatedGroups.some((group) => group.links.length)}
			<section class="resource-section" aria-labelledby="snippet-related-title">
				<div class="resource-section-head">
					<h2 id="snippet-related-title" class="resource-section-title">Related resources</h2>
				</div>
				<RelatedLinks groups={relatedGroups} />
			</section>
		{/if}
	</div>
</section>

<style>
	.snippet-layout {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 28px;
	}
	.snippet-main {
		min-width: 0;
	}
	.snippet-aside {
		display: flex;
		flex-direction: column;
		gap: 20px;
	}
	.snippet-meta {
		padding-top: 14px;
		border-top: 1px solid var(--border);
	}
	.snippet-meta dl {
		display: flex;
		flex-direction: column;
		gap: 8px;
		margin-top: 10px;
	}
	.snippet-meta dl div {
		display: grid;
		grid-template-columns: 92px minmax(0, 1fr);
		gap: 10px;
	}
	.snippet-meta dt {
		color: var(--text-muted);
		font-family: var(--font-mono);
		font-size: 10.5px;
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}
	.snippet-meta dd {
		color: var(--text-secondary);
		font-size: 13px;
		line-height: 1.55;
	}
	.snippet-nav {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 10px;
		padding-top: 18px;
		border-top: 1px solid var(--border);
	}
	@media (min-width: 64rem) {
		.snippet-layout {
			grid-template-columns: minmax(0, 1fr) 280px;
			gap: 48px;
			align-items: start;
		}
		.snippet-aside {
			position: sticky;
			top: calc(var(--header-height) + 24px);
		}
	}
</style>
