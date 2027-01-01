<script lang="ts">
	import Seo from '$lib/components/seo/Seo.svelte';
	import Breadcrumbs from '$lib/components/resource/Breadcrumbs.svelte';
	import { publishedTools } from '$lib/content/tools';
	import { publishedSnippets } from '$lib/content/snippets';
	import { publishedGuides } from '$lib/content/guides';
	import { publishedExperiments } from '$lib/content/experiments';
	import { services } from '$lib/content/services';
	import { blogPosts } from '$lib/content/blog';
	import { workPage } from '$lib/content/work';
	import {
		absoluteUrl,
		breadcrumbSchema,
		personSchema,
		site,
		webPageSchema,
		webSiteSchema
	} from '$lib/seo';

	const path = '/sitemap';
	const title = `Sitemap — All Pages | ${site.name}`;
	const description =
		'A human-readable directory of all public pages on bhavyapanchal.in: work, tools, snippets, guides, lab experiments, writing, services and supporting pages.';

	const groups = [
		{
			title: 'Main',
			links: [
				{ label: 'Home', href: '/' },
				{ label: 'Work', href: '/work' },
				{ label: 'About', href: '/about' },
				{ label: 'Experience', href: '/experience' },
				{ label: 'Blog', href: '/blog' },
				{ label: 'Contact', href: '/contact' },
				{ label: 'Services', href: '/services' },
				{ label: 'Resources', href: '/resources' }
			]
		},
		{
			title: 'Tools',
			links: publishedTools.map((item) => ({ label: item.title, href: `/tools/${item.slug}` }))
		},
		{
			title: 'Snippets',
			links: publishedSnippets.map((item) => ({
				label: item.title,
				href: `/snippets/${item.slug}`
			}))
		},
		{
			title: 'Guides',
			links: publishedGuides.map((item) => ({ label: item.title, href: `/guides/${item.slug}` }))
		},
		{
			title: 'Lab experiments',
			links: publishedExperiments.map((item) => ({ label: item.title, href: `/lab/${item.slug}` }))
		},
		{
			title: 'Work case studies',
			links: workPage.projects.map((item) => ({ label: item.title, href: item.href }))
		},
		{
			title: 'Blog articles',
			links: blogPosts.map((item) => ({ label: item.title, href: `/blog/${item.slug}` }))
		},
		{
			title: 'Services',
			links: services.map((item) => ({ label: item.title, href: `/services/${item.slug}` }))
		},
		{
			title: 'Supporting',
			links: [
				{ label: 'Privacy policy', href: '/privacy-policy' },
				{ label: 'Terms', href: '/terms' },
				{ label: 'HTML sitemap', href: '/sitemap' },
				{ label: 'RSS feed', href: '/rss.xml' },
				{ label: 'XML sitemap', href: '/sitemap.xml' }
			]
		}
	];

	const schemas = [
		personSchema(),
		webSiteSchema(),
		webPageSchema({
			type: 'CollectionPage',
			name: title,
			description,
			path,
			image: absoluteUrl('/og/pages/sitemap.png')
		}),
		breadcrumbSchema([
			{ name: 'Home', path: '/' },
			{ name: 'Sitemap', path }
		])
	];
</script>

<Seo
	{title}
	{description}
	{path}
	keywords={['sitemap', 'all pages', 'Bhavya Panchal site map']}
	image={{ src: '/og/pages/sitemap.png', width: 1200, height: 630, alt: `Sitemap — ${site.name}` }}
	{schemas}
/>

<section class="resource-page">
	<div class="site-container">
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Sitemap' }]} />
		<header class="resource-hero resource-hero--split">
			<div>
				<p class="resource-eyebrow">
					<span class="resource-eyebrow__line" aria-hidden="true"></span>Directory
				</p>
				<h1 class="resource-title">
					Sitemap<span class="gradient-text" aria-hidden="true">.</span>
				</h1>
			</div>
			<p class="resource-lead">
				Every public, indexable page on this site grouped by type. Drafts, redirects, API routes and
				duplicate filter URLs are intentionally excluded.
			</p>
		</header>

		<div class="sitemap-grid resource-section">
			{#each groups as group, index (group.title)}
				<section class="sitemap-group" aria-labelledby={`sitemap-group-${index}`}>
					<div class="resource-section-head" style="margin-bottom:10px;">
						<h2 id={`sitemap-group-${index}`} class="resource-section-kicker">{group.title}</h2>
						<span class="tool-muted">{group.links.length}</span>
					</div>
					<ul class="sitemap-links">
						{#each group.links as link (link.href)}
							<li><a href={link.href}>{link.label}</a></li>
						{/each}
					</ul>
				</section>
			{/each}
		</div>
		<p class="tool-muted" style="margin-top:20px;">
			Machine-readable: <a href="/sitemap.xml">XML sitemap</a> · <a href="/rss.xml">RSS feed</a> ·
			<a href="/llms.txt">llms.txt</a>
		</p>
	</div>
</section>

<style>
	.sitemap-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 30px 48px;
		padding-top: 24px;
		border-top: 1px solid var(--border);
	}
	.sitemap-group {
		min-width: 0;
	}
	.sitemap-links {
		display: flex;
		flex-direction: column;
		gap: 6px;
	}
	.sitemap-links a {
		color: var(--text-secondary);
		font-size: 14px;
		line-height: 1.55;
		text-decoration: none;
		transition: color 240ms var(--ease-out-expo);
	}
	.sitemap-links a:hover,
	.sitemap-links a:focus-visible {
		color: var(--text);
		text-decoration: underline;
		text-underline-offset: 3px;
	}
	@media (min-width: 48rem) {
		.sitemap-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
	@media (min-width: 64rem) {
		.sitemap-grid {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}
</style>
