<script lang="ts">
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import { reveal } from '$lib/actions/reveal';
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

	const title = `Engineering Notes — React Native, SQLite & SvelteKit | ${site.name}`;
	const description =
		'Engineering notes by Bhavya Panchal on React Native, SQLite, SvelteKit, TypeScript and PostgreSQL — practical write-ups from building real products.';
	const path = '/blog';
	const keywords = [
		'Bhavya Panchal blog',
		'engineering notes',
		'React Native SQLite',
		'offline-first app',
		'SvelteKit performance',
		'TypeScript developer India',
		'full stack developer Ahmedabad'
	];

	const collectionSchema = {
		...webPageSchema({ type: 'CollectionPage', name: title, description, path }),
		about: { '@id': `${site.url}/#person` },
		mainEntity: {
			'@type': 'Blog',
			'@id': `${site.url}/blog#blog`,
			name: 'Engineering notes — Bhavya Panchal',
			description,
			url: absoluteUrl('/blog'),
			inLanguage: 'en-IN',
			author: { '@id': `${site.url}/#person` },
			blogPost: blogPosts.map((post) => ({
				'@type': 'BlogPosting',
				headline: post.title,
				description: post.description,
				url: absoluteUrl(`/blog/${post.slug}`),
				datePublished: post.date,
				dateModified: post.date,
				author: { '@id': `${site.url}/#person` }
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
			{ name: 'Blog', path: '/blog' }
		])
	]}
/>

<section class="blog-index" aria-labelledby="blog-title">
	<div class="site-container blog-inner">
		<header class="blog-header">
			<h1 id="blog-title" class="blog-title type-display" use:reveal={{ y: 30, blur: 12 }}>
				Engineering notes<span class="blog-period gradient-text" aria-hidden="true">.</span>
			</h1>
			<p class="blog-lead" use:reveal={{ delay: 100, y: 18, blur: 6 }}>
				Practical write-ups from building products — local-first mobile apps, fast SvelteKit sites
				and the engineering decisions behind them.
			</p>
		</header>

		<ul class="blog-list">
			{#each blogPosts as post, index (post.slug)}
				<li class="blog-item" use:reveal={{ delay: 140 + index * 90, y: 30, blur: 7 }}>
					<a class="blog-card" href={`/blog/${post.slug}`} aria-label={`${post.title}. Read note`}>
						<div class="blog-card-meta">
							<time datetime={post.date}>{post.dateLabel}</time>
							<span>{post.readingTime}</span>
						</div>

						<div class="blog-card-body">
							<span class="blog-card-category type-label">{post.category}</span>
							<h2 class="blog-card-title">{post.title}</h2>
							<p class="blog-card-desc">{post.description}</p>

							<div class="blog-card-foot">
								<ul class="blog-tags" aria-label="Topics">
									{#each post.tags as tag (tag)}
										<li>{tag}</li>
									{/each}
								</ul>
								<span class="blog-card-link">
									Read note
									<ArrowUpRight size={17} strokeWidth={1.8} aria-hidden="true" />
								</span>
							</div>
						</div>
					</a>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.blog-index {
		position: relative;
		padding-block: clamp(34px, 4.4vw, 64px) clamp(72px, 8vw, 112px);
	}

	.blog-header {
		padding-bottom: clamp(22px, 2.6vw, 32px);
		border-bottom: 1px solid var(--border);
	}

	.blog-title {
		color: var(--text);
	}

	.blog-period {
		display: inline-block;
	}

	.blog-lead {
		max-width: 38em;
		margin-top: clamp(16px, 2vw, 22px);
		color: var(--text-secondary);
		font-family: var(--font-body);
		font-size: 16.5px;
		line-height: 1.65;
		text-wrap: pretty;
	}

	.blog-list {
		display: flex;
		flex-direction: column;
	}

	.blog-item {
		border-bottom: 1px solid var(--border);
	}

	.blog-card {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 14px;
		padding-block: clamp(24px, 3vw, 36px);
		color: var(--text);
		text-decoration: none;
	}

	.blog-card:focus-visible {
		outline: 2px solid var(--focus);
		outline-offset: 8px;
		border-radius: 12px;
	}

	.blog-card-meta {
		display: flex;
		flex-wrap: wrap;
		gap: 6px 14px;
		color: var(--text-secondary);
		font-family: var(--font-mono);
		font-size: 11.5px;
		line-height: 1.5;
		letter-spacing: 0.05em;
		text-transform: uppercase;
	}

	.blog-card-meta span {
		display: inline-flex;
		align-items: center;
		gap: 14px;
	}

	.blog-card-meta span::before {
		content: '';
		width: 3px;
		height: 3px;
		border-radius: 999px;
		background-color: var(--text-muted);
	}

	.blog-card-body {
		min-width: 0;
	}

	.blog-card-category {
		display: block;
		color: var(--text-muted);
		text-transform: uppercase;
	}

	.blog-card-title {
		max-width: 26em;
		margin-top: 8px;
		color: var(--text);
		font-family: var(--font-display);
		font-size: clamp(24px, 2.6vw, 36px);
		font-weight: 500;
		line-height: 1.14;
		letter-spacing: -0.038em;
		text-wrap: balance;
		text-decoration: underline;
		text-decoration-color: transparent;
		text-decoration-thickness: 1px;
		text-underline-offset: 6px;
		transition: text-decoration-color 420ms var(--ease-out-expo);
	}

	.blog-card:hover .blog-card-title,
	.blog-card:focus-visible .blog-card-title {
		text-decoration-color: color-mix(in srgb, var(--text) 42%, transparent);
	}

	.blog-card-desc {
		max-width: 44em;
		margin-top: 12px;
		color: var(--text-secondary);
		font-family: var(--font-body);
		font-size: 15.5px;
		line-height: 1.68;
		text-wrap: pretty;
	}

	.blog-card-foot {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 14px 20px;
		margin-top: 20px;
	}

	.blog-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
	}

	.blog-tags li {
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

	.blog-card-link {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		color: var(--text);
		font-family: var(--font-body);
		font-size: 14.5px;
		font-weight: 500;
		line-height: 1.4;
		letter-spacing: -0.01em;
		white-space: nowrap;
	}

	.blog-card-link :global(svg) {
		flex: none;
		transition: transform 520ms var(--ease-out-expo);
	}

	.blog-card:hover .blog-card-link :global(svg),
	.blog-card:focus-visible .blog-card-link :global(svg) {
		transform: translate(3px, -3px);
	}

	@media (min-width: 48rem) {
		.blog-card {
			grid-template-columns: minmax(140px, 0.27fr) minmax(0, 1fr);
			align-items: start;
			column-gap: clamp(24px, 4vw, 56px);
		}

		.blog-card-meta {
			flex-direction: column;
			gap: 4px;
			padding-top: 4px;
		}

		.blog-card-meta span {
			display: block;
		}

		.blog-card-meta span::before {
			display: none;
		}

		.blog-card-desc {
			font-size: 16px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.blog-card:hover .blog-card-link :global(svg),
		.blog-card:focus-visible .blog-card-link :global(svg) {
			transform: none;
		}
	}
</style>
