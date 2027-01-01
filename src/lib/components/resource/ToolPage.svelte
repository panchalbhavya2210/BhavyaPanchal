<script lang="ts">
	import { onMount, type Snippet } from 'svelte';
	import Seo from '$lib/components/seo/Seo.svelte';
	import Breadcrumbs from './Breadcrumbs.svelte';
	import RelatedLinks from './RelatedLinks.svelte';
	import FavoriteButton from './FavoriteButton.svelte';
	import {
		absoluteUrl,
		breadcrumbSchema,
		personSchema,
		site,
		webPageSchema,
		webSiteSchema
	} from '$lib/seo';
	import { getTool, toolsBySlugs } from '$lib/content/tools';
	import { getSnippet } from '$lib/content/snippets';
	import { getGuide } from '$lib/content/guides';
	import { addRecentTool } from '$lib/storage';
	import { trackEvent } from '$lib/analytics';

	let { slug, children }: { slug: string; children?: Snippet } = $props();
	const tool = $derived(getTool(slug));

	onMount(() => {
		if (!tool) return;
		addRecentTool(tool.slug);
		trackEvent('tool_open', { tool: tool.slug, category: tool.category });
	});

	const path = $derived(`/tools/${slug}`);
	const title = $derived(`${tool?.seoTitle ?? 'Developer Tool'} | ${site.name}`);
	const description = $derived(tool?.seoDescription ?? '');
	const image = $derived(
		tool
			? {
					src: tool.socialImage ?? `/og/tools/${tool.slug}.png`,
					width: 1200,
					height: 630,
					alt: `${tool.title} — ${site.name}`
				}
			: undefined
	);

	const schemas = $derived.by(() => {
		if (!tool) return [];
		const url = absoluteUrl(path);
		const webPage = {
			...webPageSchema({
				type: 'WebPage',
				name: title,
				description,
				path,
				image: absoluteUrl(tool.socialImage ?? `/og/tools/${tool.slug}.png`)
			}),
			mainEntity: { '@id': `${url}#app` }
		};
		const app = {
			'@context': 'https://schema.org',
			'@type': 'WebApplication',
			'@id': `${url}#app`,
			name: tool.title,
			url,
			description: tool.description,
			applicationCategory: 'DeveloperApplication',
			operatingSystem: 'Any modern browser',
			browserRequirements: 'Requires JavaScript',
			isAccessibleForFree: true,
			featureList: [...tool.howItWorks],
			author: { '@id': `${site.url}/#person` },
			image: absoluteUrl(tool.socialImage ?? `/og/tools/${tool.slug}.png`)
		};
		return [
			personSchema(),
			webSiteSchema(),
			webPage,
			app,
			breadcrumbSchema([
				{ name: 'Home', path: '/' },
				{ name: 'Tools', path: '/tools' },
				{ name: tool.title, path }
			])
		];
	});

	const relatedGroups = $derived.by(() => {
		if (!tool) return [];
		return [
			{
				label: 'Related tools',
				links: toolsBySlugs(tool.relatedTools).map((item) => ({
					title: item.title,
					href: `/tools/${item.slug}`,
					meta: item.category
				}))
			},
			{
				label: 'Related snippets',
				links: (tool.relatedSnippets ?? [])
					.map((slug) => getSnippet(slug))
					.filter((item): item is NonNullable<ReturnType<typeof getSnippet>> => Boolean(item))
					.map((item) => ({
						title: item.title,
						href: `/snippets/${item.slug}`,
						meta: item.language
					}))
			},
			{
				label: 'Related guides',
				links: (tool.relatedGuides ?? [])
					.map((slug) => getGuide(slug))
					.filter((item): item is NonNullable<ReturnType<typeof getGuide>> => Boolean(item))
					.map((item) => ({ title: item.title, href: `/guides/${item.slug}`, meta: 'Guide' }))
			}
		];
	});
</script>

{#if tool}
	<Seo
		{title}
		{description}
		{path}
		keywords={[tool.title, ...tool.tags, 'developer tools', 'Bhavya Panchal']}
		{image}
		{schemas}
	/>

	<section class="resource-page">
		<div class="site-container">
			<Breadcrumbs
				items={[
					{ label: 'Home', href: '/' },
					{ label: 'Tools', href: '/tools' },
					{ label: tool.title }
				]}
			/>

			<header class="resource-hero">
				<div class="resource-eyebrow">
					<span class="resource-eyebrow__line" aria-hidden="true"></span>
					<span>Tool · {tool.category}</span>
					<FavoriteButton kind="tool" slug={tool.slug} />
				</div>
				<h1 class="resource-title resource-title--utility">
					{tool.title}<span class="gradient-text" aria-hidden="true">.</span>
				</h1>
				<p class="resource-lead">{tool.description}</p>
			</header>

			<div class="tool-workspace">
				{@render children?.()}
			</div>

			<section class="resource-section" aria-labelledby="tool-how-title">
				<div class="resource-grid--two toll-two-col">
					<div class="resource-prose">
						<h2 id="tool-how-title" class="resource-section-title">How it works</h2>
						{#each tool.howItWorks as step, index (step)}
							<p><strong>{String(index + 1).padStart(2, '0')}.</strong> {step}</p>
						{/each}
						{#if tool.instructions?.length}
							<h3>How to use it</h3>
							<ul>
								{#each tool.instructions as instruction (instruction)}
									<li>{instruction}</li>
								{/each}
							</ul>
						{/if}
					</div>
					<div class="resource-prose">
						<h2 class="resource-section-title">Limitations &amp; privacy</h2>
						<ul>
							{#each tool.limitations as limitation (limitation)}
								<li>{limitation}</li>
							{/each}
						</ul>
						<aside class="resource-callout" role="note">
							<p><strong>Privacy:</strong> {tool.privacy}</p>
						</aside>
					</div>
				</div>
			</section>

			{#if tool.examples.length}
				<section class="resource-section" aria-labelledby="tool-examples-title">
					<div class="resource-section-head">
						<h2 id="tool-examples-title" class="resource-section-title">Practical examples</h2>
					</div>
					<div class="resource-grid--two examples-grid">
						{#each tool.examples as example (example.title)}
							<div class="resource-card">
								<h3 class="resource-card__title">{example.title}</h3>
								<p class="resource-card__desc">{example.body}</p>
								{#if example.code}
									<code class="tool-code">{example.code}</code>
								{/if}
							</div>
						{/each}
					</div>
				</section>
			{/if}

			{#if tool.faq.length}
				<section class="resource-section" aria-labelledby="tool-faq-title">
					<div class="resource-section-head">
						<h2 id="tool-faq-title" class="resource-section-title">Questions</h2>
					</div>
					<div class="tool-faq">
						{#each tool.faq as item (item.question)}
							<details>
								<summary>{item.question}</summary>
								<p>{item.answer}</p>
							</details>
						{/each}
					</div>
				</section>
			{/if}

			{#if relatedGroups.some((group) => group.links.length)}
				<section class="resource-section" aria-labelledby="tool-related-title">
					<div class="resource-section-head">
						<h2 id="tool-related-title" class="resource-section-title">Keep exploring</h2>
					</div>
					<RelatedLinks groups={relatedGroups} />
				</section>
			{/if}
		</div>
	</section>
{/if}

<style>
	.toll-two-col {
		gap: 26px 48px;
	}
	.examples-grid {
		gap: 16px 20px;
	}
	@media (min-width: 48rem) {
		.toll-two-col {
			display: grid;
			grid-template-columns: repeat(2, minmax(0, 1fr));
			align-items: start;
		}
	}
</style>
