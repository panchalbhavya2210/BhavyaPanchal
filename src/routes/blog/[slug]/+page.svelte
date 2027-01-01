<script lang="ts">
	import type { Component } from 'svelte';
	import ArrowLeft from '@lucide/svelte/icons/arrow-left';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import Seo from '$lib/components/seo/Seo.svelte';
	import { blogPosts } from '$lib/content/blog';
	import {
		absoluteUrl,
		breadcrumbSchema,
		personSchema,
		site,
		webPageSchema,
		webSiteSchema
	} from '$lib/seo';
	import type { PageProps } from './$types';

	const bodies = import.meta.glob('/src/content/blog/*.md', { eager: true }) as Record<
		string,
		{ default: Component }
	>;

	let { data }: PageProps = $props();

	const post = $derived(data.post);
	const path = $derived(`/blog/${post.slug}`);
	const title = $derived(`${post.seoTitle} | ${site.name}`);
	const description = $derived(post.description);
	const image = $derived({
		src: `/og/blog/${post.slug}.png`,
		width: 1200,
		height: 630,
		alt: `${post.title} — ${site.name}`
	});
	const keywords = $derived([
		post.title,
		...post.tags,
		'Bhavya Panchal',
		'TypeScript developer India',
		'SvelteKit developer India',
		'full stack developer Ahmedabad'
	]);

	const Body = $derived(bodies[`/src/content/blog/${post.slug}.md`]?.default);
	const nextPost = $derived(
		blogPosts.length > 1
			? (blogPosts[
					(blogPosts.findIndex((entry) => entry.slug === post.slug) + 1) % blogPosts.length
				] ?? null)
			: null
	);

	const pageSchema = $derived(
		webPageSchema({
			type: 'WebPage',
			name: title,
			description,
			path,
			image: absoluteUrl(`/og/blog/${post.slug}.png`)
		})
	);

	const articleSchema = $derived({
		'@context': 'https://schema.org',
		'@type': 'BlogPosting',
		'@id': `${absoluteUrl(path)}#article`,
		url: absoluteUrl(path),
		mainEntityOfPage: { '@id': `${absoluteUrl(path)}#webpage` },
		headline: post.title,
		description,
		datePublished: post.date,
		dateModified: post.date,
		inLanguage: 'en-IN',
		image: absoluteUrl(`/og/blog/${post.slug}.png`),
		articleSection: post.category,
		keywords: [...post.tags, 'Bhavya Panchal'].join(', '),
		author: { '@id': `${site.url}/#person` },
		publisher: { '@id': `${site.url}/#person` },
		isPartOf: {
			'@type': 'Blog',
			'@id': `${site.url}/blog#blog`,
			name: 'Engineering notes — Bhavya Panchal',
			url: absoluteUrl('/blog')
		}
	});

	const breadcrumbs = $derived(
		breadcrumbSchema([
			{ name: 'Home', path: '/' },
			{ name: 'Blog', path: '/blog' },
			{ name: post.title, path }
		])
	);
</script>

<Seo
	{title}
	{description}
	{path}
	type="article"
	{keywords}
	{image}
	schemas={[personSchema(), webSiteSchema(), pageSchema, articleSchema, breadcrumbs]}
/>

<article class="blog-post" aria-labelledby="post-title">
	<div class="site-container post-inner">
		<a class="post-back" href="/blog">
			<ArrowLeft size={17} strokeWidth={1.8} aria-hidden="true" />
			<span>All notes</span>
		</a>

		<header class="post-header">
			<p class="post-meta">
				<span class="post-meta-category gradient-text">{post.category}</span>
				<time datetime={post.date}>{post.dateLabel}</time>
				<span>{post.readingTime}</span>
			</p>

			<h1 id="post-title" class="post-title">
				{post.title}<span class="post-title-period gradient-text" aria-hidden="true">.</span>
			</h1>

			<p class="post-lead">
				{post.description}
			</p>

			<ul class="post-tags" aria-label="Topics">
				{#each post.tags as tag (tag)}
					<li>{tag}</li>
				{/each}
			</ul>
		</header>

		<div class="post-body">
			{#if Body}
				<Body />
			{/if}
		</div>

		{#if post.related?.length}
			<aside class="post-related" aria-labelledby="post-related-title">
				<p id="post-related-title" class="post-related-label type-label">Related</p>
				<ul>
					{#each post.related as link (link.href)}
						<li>
							<a href={link.href}>
								{link.label}
								<ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
							</a>
						</li>
					{/each}
				</ul>
			</aside>
		{/if}

		<nav class="post-nav" aria-label="More notes">
			<a class="post-nav-back" href="/blog">
				<ArrowLeft size={16} strokeWidth={1.8} aria-hidden="true" />
				All notes
			</a>

			{#if nextPost}
				<a class="post-nav-next" href={`/blog/${nextPost.slug}`}>
					<span class="post-nav-label type-label">Next note</span>
					<span class="post-nav-title">
						{nextPost.title}
						<ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
					</span>
				</a>
			{/if}
		</nav>
	</div>
</article>

<style>
	.blog-post {
		position: relative;
	}

	.post-inner {
		max-width: calc(820px + 2 * var(--gutter));
		padding-top: clamp(22px, 3vw, 40px);
		padding-bottom: clamp(64px, 8vw, 112px);
	}

	.post-back {
		display: inline-flex;
		align-items: center;
		gap: 10px;
		min-height: 44px;
		color: var(--text-secondary);
		font-family: var(--font-body);
		font-size: 15px;
		font-weight: 500;
		line-height: 1.4;
		text-decoration: none;
		transition: color 320ms var(--ease-out-expo);
	}

	.post-back:hover,
	.post-back:focus-visible {
		color: var(--text);
	}

	.post-back :global(svg) {
		flex: none;
		transition: transform 460ms var(--ease-out-expo);
	}

	.post-back:hover :global(svg),
	.post-back:focus-visible :global(svg) {
		transform: translateX(-3px);
	}

	.post-header {
		margin-top: clamp(20px, 3vw, 36px);
		padding-bottom: clamp(26px, 3.4vw, 38px);
		border-bottom: 1px solid var(--border);
	}

	.post-meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		row-gap: 4px;
		color: var(--text-secondary);
		font-family: var(--font-mono);
		font-size: 11.5px;
		line-height: 1.5;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.post-meta > *:not(:last-child)::after {
		content: '·';
		margin-inline: 12px;
		color: var(--text-muted);
	}

	.post-meta-category {
		color: var(--text);
	}

	.post-title {
		margin-top: clamp(16px, 2.2vw, 24px);
		color: var(--text);
		font-family: var(--font-display);
		font-size: clamp(2rem, 4.8vw, 3.75rem);
		font-weight: 500;
		line-height: 1.06;
		letter-spacing: -0.048em;
		text-wrap: balance;
	}

	.post-title-period {
		display: inline-block;
	}

	.post-lead {
		max-width: 42em;
		margin-top: clamp(16px, 2vw, 22px);
		color: var(--text-secondary);
		font-family: var(--font-body);
		font-size: clamp(17px, 1.5vw, 19px);
		line-height: 1.62;
		letter-spacing: -0.01em;
		text-wrap: pretty;
	}

	.post-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		margin-top: 22px;
	}

	.post-tags li {
		padding: 4px 10px;
		border: 1px solid var(--border);
		border-radius: 999px;
		background-color: color-mix(in srgb, var(--surface) 60%, transparent);
		color: var(--text-secondary);
		font-family: var(--font-mono);
		font-size: 11px;
		line-height: 1.5;
		white-space: nowrap;
	}

	.post-body {
		max-width: 46em;
		margin-top: clamp(30px, 4vw, 44px);
	}

	.post-body :global(h2) {
		margin-top: clamp(38px, 4.4vw, 52px);
		color: var(--text);
		font-family: var(--font-display);
		font-size: clamp(22px, 2.3vw, 28px);
		font-weight: 500;
		line-height: 1.2;
		letter-spacing: -0.035em;
		text-wrap: balance;
	}

	.post-body :global(h2:first-child) {
		margin-top: 0;
	}

	.post-body :global(h3) {
		margin-top: 32px;
		color: var(--text);
		font-family: var(--font-display);
		font-size: clamp(18px, 1.7vw, 21px);
		font-weight: 500;
		line-height: 1.3;
		letter-spacing: -0.025em;
	}

	.post-body :global(p) {
		margin-top: 16px;
		color: var(--text-secondary);
		font-family: var(--font-body);
		font-size: 16.5px;
		line-height: 1.78;
		text-wrap: pretty;
	}

	.post-body > :global(p:first-child) {
		color: var(--text);
		font-size: 18px;
		line-height: 1.7;
	}

	.post-body :global(strong) {
		color: var(--text);
		font-weight: 600;
	}

	.post-body :global(a) {
		color: var(--text);
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-decoration-color: var(--border-interactive);
		text-underline-offset: 4px;
		transition:
			color 300ms var(--ease-out-expo),
			text-decoration-color 300ms var(--ease-out-expo);
	}

	.post-body :global(a:hover),
	.post-body :global(a:focus-visible) {
		color: var(--link-accent);
		text-decoration-color: currentColor;
	}

	.post-body :global(ul),
	.post-body :global(ol) {
		display: flex;
		flex-direction: column;
		gap: 10px;
		margin-top: 18px;
	}

	.post-body :global(ul li),
	.post-body :global(ol li) {
		position: relative;
		padding-left: 22px;
		color: var(--text-secondary);
		font-family: var(--font-body);
		font-size: 16px;
		line-height: 1.72;
		text-wrap: pretty;
	}

	.post-body :global(ul li::before) {
		content: '';
		position: absolute;
		left: 0;
		top: 0.78em;
		width: 9px;
		height: 2px;
		border-radius: 999px;
		background: var(--gradient-art);
	}

	.post-body :global(ol) {
		counter-reset: post-ol;
	}

	.post-body :global(ol li) {
		counter-increment: post-ol;
		padding-left: 30px;
	}

	.post-body :global(ol li::before) {
		content: counter(post-ol, decimal-leading-zero);
		position: absolute;
		left: 0;
		top: 0.28em;
		color: var(--text-muted);
		font-family: var(--font-mono);
		font-size: 11px;
		line-height: 1.7;
	}

	.post-body :global(blockquote) {
		margin: 24px 0 0;
		padding: 14px 18px;
		border-left: 2px solid var(--border-interactive);
		border-radius: 0 12px 12px 0;
		background-color: color-mix(in srgb, var(--surface) 70%, transparent);
	}

	.post-body :global(blockquote p) {
		margin-top: 0;
		color: var(--text);
		font-size: 15.5px;
	}

	.post-body :global(:not(pre) > code) {
		padding: 2px 6px;
		border: 1px solid var(--border);
		border-radius: 5px;
		background-color: color-mix(in srgb, var(--surface) 80%, transparent);
		color: var(--text);
		font-family: var(--font-mono);
		font-size: 0.87em;
	}

	.post-body :global(pre) {
		margin-top: 22px;
		padding: 16px 18px;
		overflow-x: auto;
		border: 1px solid var(--border);
		border-radius: 16px;
		background-color: color-mix(in srgb, var(--surface) 78%, transparent);
		color: var(--text);
		font-family: var(--font-mono);
		font-size: 13px;
		font-weight: 400;
		line-height: 1.75;
		tab-size: 2;
		-webkit-overflow-scrolling: touch;
	}

	.post-body :global(pre code) {
		padding: 0;
		border: 0;
		border-radius: 0;
		background: none;
		color: inherit;
		font-family: inherit;
		font-size: inherit;
		white-space: pre;
	}

	.post-body :global(hr) {
		margin: 36px 0 0;
		border: 0;
		border-top: 1px solid var(--border);
	}

	.post-related {
		max-width: 46em;
		margin-top: clamp(42px, 5vw, 60px);
		padding-top: 22px;
		border-top: 1px solid var(--border);
	}

	.post-related-label {
		color: var(--text-muted);
		text-transform: uppercase;
	}

	.post-related ul {
		display: flex;
		flex-wrap: wrap;
		gap: 10px 26px;
		margin-top: 12px;
	}

	.post-related a {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		min-height: 44px;
		color: var(--text);
		font-family: var(--font-display);
		font-size: clamp(17px, 1.5vw, 20px);
		font-weight: 500;
		line-height: 1.3;
		letter-spacing: -0.025em;
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-decoration-color: var(--border-interactive);
		text-underline-offset: 6px;
		transition:
			color 300ms var(--ease-out-expo),
			text-decoration-color 300ms var(--ease-out-expo);
	}

	.post-related a:hover,
	.post-related a:focus-visible {
		color: var(--link-accent);
		text-decoration-color: currentColor;
	}

	.post-related a :global(svg) {
		flex: none;
		transition: transform 460ms var(--ease-out-expo);
	}

	.post-related a:hover :global(svg),
	.post-related a:focus-visible :global(svg) {
		transform: translate(3px, -3px);
	}

	.post-nav {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: flex-start;
		gap: 18px 24px;
		max-width: 46em;
		margin-top: clamp(36px, 4.4vw, 52px);
		padding-top: 24px;
		border-top: 1px solid var(--border);
	}

	.post-nav-back {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		min-height: 44px;
		color: var(--text-secondary);
		font-family: var(--font-body);
		font-size: 15px;
		font-weight: 500;
		line-height: 1.4;
		text-decoration: none;
		transition: color 300ms var(--ease-out-expo);
	}

	.post-nav-back:hover,
	.post-nav-back:focus-visible {
		color: var(--text);
	}

	.post-nav-back :global(svg) {
		flex: none;
		transition: transform 460ms var(--ease-out-expo);
	}

	.post-nav-back:hover :global(svg),
	.post-nav-back:focus-visible :global(svg) {
		transform: translateX(-3px);
	}

	.post-nav-next {
		display: flex;
		flex-direction: column;
		gap: 4px;
		max-width: 24em;
		margin-left: auto;
		color: var(--text);
		text-align: right;
		text-decoration: none;
	}

	.post-nav-label {
		color: var(--text-muted);
		text-transform: uppercase;
	}

	.post-nav-title {
		display: inline-flex;
		align-items: center;
		justify-content: flex-end;
		gap: 8px;
		color: var(--text);
		font-family: var(--font-display);
		font-size: clamp(17px, 1.5vw, 20px);
		font-weight: 500;
		line-height: 1.3;
		letter-spacing: -0.025em;
		text-wrap: balance;
	}

	.post-nav-title :global(svg) {
		flex: none;
		transition: transform 460ms var(--ease-out-expo);
	}

	.post-nav-next:hover .post-nav-title :global(svg),
	.post-nav-next:focus-visible .post-nav-title :global(svg) {
		transform: translateX(3px);
	}

	@media (prefers-reduced-motion: reduce) {
		.post-back:hover :global(svg),
		.post-back:focus-visible :global(svg),
		.post-nav-back:hover :global(svg),
		.post-nav-back:focus-visible :global(svg),
		.post-related a:hover :global(svg),
		.post-related a:focus-visible :global(svg),
		.post-nav-next:hover .post-nav-title :global(svg),
		.post-nav-next:focus-visible .post-nav-title :global(svg) {
			transform: none;
		}
	}
</style>
