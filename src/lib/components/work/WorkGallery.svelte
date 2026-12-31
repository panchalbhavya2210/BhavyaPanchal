<script lang="ts">
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import { reveal } from '$lib/actions/reveal';
	import type { ProjectMedia } from '$lib/content/projects';
	import { workFilters, workPage, type WorkFilter, type WorkProject } from '$lib/content/work';

	let active = $state<WorkFilter>('All');

	const filtered = $derived(
		workPage.projects.filter((project) => active === 'All' || project.category === active)
	);
	const featured = $derived(filtered.find((project) => project.featured));
	const others = $derived(filtered.filter((project) => !project.featured));
	const othersTitle = $derived(featured || active === 'All' ? workPage.othersTitle : 'Projects');

	const gridSizes = '(min-width: 1440px) 420px, (min-width: 768px) 30vw, calc(100vw - 40px)';
	const featuredSizes = '(min-width: 1440px) 760px, (min-width: 768px) 58vw, calc(100vw - 40px)';

	function selectFilter(filter: WorkFilter) {
		active = filter;
	}
</script>

{#snippet projectPicture(media: ProjectMedia, sizes: string, priority = false)}
	<picture>
		<source
			type="image/avif"
			srcset={`${media.avif.small} 480w, ${media.avif.medium} 800w, ${media.avif.large} 1600w`}
			{sizes}
		/>
		<source
			type="image/webp"
			srcset={`${media.webp.small} 480w, ${media.webp.medium} 800w, ${media.webp.large} 1600w`}
			{sizes}
		/>
		<img
			src={media.webp.large}
			srcset={`${media.webp.small} 480w, ${media.webp.medium} 800w, ${media.webp.large} 1600w`}
			{sizes}
			width={media.width}
			height={media.height}
			alt={media.alt}
			loading={priority ? 'eager' : 'lazy'}
			fetchpriority={priority ? 'high' : 'auto'}
			decoding="async"
		/>
	</picture>
{/snippet}

{#snippet projectCard(project: WorkProject, index: number, baseDelay: number)}
	<li class="work-item" use:reveal={{ delay: baseDelay + index * 90, y: 38, blur: 8 }}>
		<a
			class="work-card"
			href={project.href}
			aria-label={`${project.title} — ${project.caption}. View case study`}
		>
			<div class="work-media">
				{@render projectPicture(project.media, gridSizes)}
			</div>
			<div class="work-title-row">
				<h3 class="work-card-title">{project.title}</h3>
				<span class="work-arrow" aria-hidden="true">
					<ArrowUpRight size={20} strokeWidth={1.7} />
				</span>
			</div>
		</a>
	</li>
{/snippet}

<section class="work-index" aria-labelledby="work-index-title">
	<div class="site-container work-inner">
		<header class="work-header">
			<h1 id="work-index-title" class="work-title type-display" use:reveal={{ y: 30, blur: 12 }}>
				{workPage.title}<span class="work-period gradient-text" aria-hidden="true">.</span>
			</h1>

			<div
				class="work-filters"
				role="group"
				aria-label="Filter projects by category"
				use:reveal={{ delay: 100, y: 18, blur: 6 }}
			>
				{#each workFilters as filter (filter)}
					<button
						type="button"
						class="filter-button"
						class:is-active={active === filter}
						aria-pressed={active === filter}
						onclick={() => selectFilter(filter)}
					>
						{filter}
					</button>
				{/each}
			</div>
		</header>

		{#key active}
			{#if featured}
				<a
					class="featured-card"
					href={featured.href}
					aria-label={`${featured.title} — ${featured.caption}. ${workPage.caseStudyLabel}`}
					use:reveal={{ delay: 140, y: 26, blur: 8 }}
				>
					<div class="featured-visual">
						{@render projectPicture(featured.media, featuredSizes, true)}
					</div>

					<div class="featured-copy">
						<span class="featured-eyebrow type-label">
							<span class="featured-eyebrow-dot" aria-hidden="true"></span>
							{workPage.featuredLabel}
						</span>

						<h2 class="featured-title">{featured.title}</h2>
						<p class="featured-caption">{featured.caption}</p>

						{#if featured.intro}
							<p class="featured-intro">{featured.intro}</p>
						{/if}

						{#if featured.stack?.length}
							<ul class="featured-stack" aria-label="Built with">
								{#each featured.stack as item (item)}
									<li>{item}</li>
								{/each}
							</ul>
						{/if}

						<span class="featured-link">
							{workPage.caseStudyLabel}
							<ArrowUpRight size={18} strokeWidth={1.8} aria-hidden="true" />
						</span>
					</div>
				</a>
			{/if}

			{#if others.length > 0}
				<h2
					class="others-heading type-project-h3"
					use:reveal={{ delay: featured ? 220 : 150, y: 22, blur: 6 }}
				>
					{othersTitle}
				</h2>

				<ul class="work-grid">
					{#each others as project, index (project.slug)}
						{@render projectCard(project, index, featured ? 280 : 200)}
					{/each}
				</ul>
			{/if}
		{/key}
	</div>
</section>

<style>
	.work-index {
		position: relative;
		padding-block: clamp(34px, 4.4vw, 64px) clamp(72px, 8vw, 112px);
	}

	.work-inner {
		display: block;
	}

	.work-header {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 14px 32px;
		padding-bottom: 16px;
		border-bottom: 1px solid var(--border);
	}

	.work-title {
		color: var(--text);
	}

	.work-period {
		display: inline-block;
		transform-origin: 20% 80%;
		transition: transform 900ms var(--ease-spring) 360ms;
	}

	:global(.work-title.reveal:not(.is-revealed)) .work-period {
		transform: scale(0) rotate(-30deg);
	}

	.work-filters {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 0 clamp(16px, 2.6vw, 34px);
		padding-bottom: 2px;
	}

	.filter-button {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-height: 44px;
		padding: 0 2px;
		border: 0;
		background: none;
		color: var(--text-secondary);
		font-family: var(--font-display);
		font-size: clamp(16px, 1.45vw, 19px);
		font-weight: 500;
		line-height: 1.2;
		letter-spacing: -0.025em;
		cursor: pointer;
		transition: color 320ms var(--ease-out-expo);
	}

	.filter-button:hover,
	.filter-button:focus-visible {
		color: var(--text);
	}

	.filter-button.is-active {
		color: var(--text);
	}

	.filter-button.is-active::after {
		content: '';
		position: absolute;
		left: 50%;
		bottom: 3px;
		width: 24px;
		height: 2px;
		border-radius: 999px;
		background: var(--gradient-art);
		transform: translateX(-50%);
	}

	.featured-card {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 24px;
		margin-top: clamp(24px, 3vw, 36px);
		padding-bottom: clamp(32px, 4vw, 52px);
		border-bottom: 1px solid var(--border);
		color: var(--text);
		text-decoration: none;
	}

	.featured-card:focus-visible {
		outline: 2px solid var(--focus);
		outline-offset: 8px;
		border-radius: 24px;
	}

	.featured-visual {
		position: relative;
		display: block;
		overflow: hidden;
		aspect-ratio: 16 / 10;
		border-radius: clamp(16px, 1.8vw, 24px);
		background-color: var(--surface-raised);
		isolation: isolate;
		box-shadow:
			0 1px 2px color-mix(in srgb, var(--text) 6%, transparent),
			0 36px 64px -40px color-mix(in srgb, var(--text) 48%, transparent);
	}

	.featured-visual picture,
	.work-media picture {
		display: block;
		width: 100%;
		height: 100%;
	}

	.featured-visual img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transform: scale(1.001);
		transition: transform 1200ms var(--ease-out-expo);
	}

	.featured-visual::after,
	.work-media::after {
		content: '';
		position: absolute;
		inset: 0;
		z-index: 2;
		border-radius: inherit;
		pointer-events: none;
		box-shadow:
			inset 0 0 0 1px color-mix(in srgb, var(--canvas) 16%, transparent),
			inset 0 1px 0 color-mix(in srgb, var(--canvas) 42%, transparent);
	}

	.featured-card:hover .featured-visual img,
	.featured-card:focus-visible .featured-visual img {
		transform: scale(1.04);
		transition-duration: 950ms;
	}

	.featured-copy {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		min-width: 0;
	}

	.featured-eyebrow {
		display: inline-flex;
		align-items: center;
		gap: 9px;
		color: var(--text);
		text-transform: uppercase;
	}

	.featured-eyebrow-dot {
		width: 7px;
		height: 7px;
		flex: none;
		border-radius: 999px;
		background: var(--gradient-art);
		box-shadow: 0 0 0 4px color-mix(in srgb, var(--p2) 14%, transparent);
	}

	.featured-title {
		margin-top: 14px;
		color: var(--text);
		font-family: var(--font-display);
		font-size: clamp(34px, 3.6vw, 52px);
		font-weight: 500;
		line-height: 1;
		letter-spacing: -0.05em;
	}

	.featured-caption {
		margin-top: 10px;
		color: var(--text-secondary);
		font-family: var(--font-mono);
		font-size: 13px;
		line-height: 1.5;
		letter-spacing: 0.01em;
	}

	.featured-intro {
		max-width: 36em;
		margin-top: 18px;
		color: var(--text-secondary);
		font-family: var(--font-body);
		font-size: 16px;
		line-height: 1.65;
		text-wrap: pretty;
	}

	.featured-stack {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		margin-top: 22px;
	}

	.featured-stack li {
		padding: 5px 11px;
		border: 1px solid var(--border);
		border-radius: 999px;
		background-color: color-mix(in srgb, var(--surface) 60%, transparent);
		color: var(--text-secondary);
		font-family: var(--font-mono);
		font-size: 11.5px;
		line-height: 1.5;
		white-space: nowrap;
	}

	.featured-link {
		display: inline-flex;
		align-items: center;
		gap: 10px;
		min-height: 46px;
		margin-top: 26px;
		padding: 0 18px;
		border: 1px solid var(--border-interactive);
		border-radius: 999px;
		color: var(--text);
		font-family: var(--font-body);
		font-size: 15px;
		font-weight: 500;
		line-height: 1.4;
		letter-spacing: -0.01em;
		white-space: nowrap;
		transition:
			background-color 320ms var(--ease-out-expo),
			border-color 320ms var(--ease-out-expo),
			color 320ms var(--ease-out-expo);
	}

	.featured-link :global(svg) {
		flex: none;
		transition: transform 520ms var(--ease-out-expo);
	}

	.featured-card:hover .featured-link,
	.featured-card:focus-visible .featured-link {
		border-color: var(--text);
		background-color: var(--text);
		color: var(--canvas);
	}

	.featured-card:hover .featured-link :global(svg),
	.featured-card:focus-visible .featured-link :global(svg) {
		transform: translate(3px, -3px);
	}

	.others-heading {
		margin-top: clamp(28px, 3.6vw, 44px);
		color: var(--text);
		font-size: clamp(24px, 2.4vw, 32px);
		letter-spacing: -0.04em;
	}

	.work-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 32px 24px;
		margin-top: clamp(20px, 2.4vw, 28px);
	}

	.work-item {
		min-width: 0;
	}

	.work-card {
		display: flex;
		flex-direction: column;
		gap: 14px;
		color: var(--text);
		text-decoration: none;
	}

	.work-card:focus-visible {
		outline: 2px solid var(--focus);
		outline-offset: 6px;
		border-radius: 18px;
	}

	.work-media {
		position: relative;
		display: block;
		overflow: hidden;
		aspect-ratio: 16 / 9;
		border-radius: 18px;
		background-color: var(--surface-raised);
		isolation: isolate;
		box-shadow:
			0 1px 2px color-mix(in srgb, var(--text) 6%, transparent),
			0 26px 46px -34px color-mix(in srgb, var(--text) 42%, transparent);
	}

	.work-media img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transform: scale(1.001);
		transition: transform 1200ms var(--ease-out-expo);
	}

	.work-card:hover .work-media img,
	.work-card:focus-visible .work-media img {
		transform: scale(1.045);
		transition-duration: 950ms;
	}

	.work-title-row {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.work-card-title {
		color: var(--text);
		font-family: var(--font-display);
		font-size: clamp(22px, 1.9vw, 26px);
		font-weight: 500;
		line-height: 1.15;
		letter-spacing: -0.035em;
	}

	.work-arrow {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		color: var(--text);
		transition: transform 600ms var(--ease-spring);
	}

	.work-card:hover .work-arrow,
	.work-card:focus-visible .work-arrow {
		transform: translate(3px, -3px);
	}

	@media (min-width: 48rem) {
		.featured-card {
			grid-template-columns: minmax(0, 6.4fr) minmax(0, 4.6fr);
			align-items: center;
			column-gap: clamp(28px, 4vw, 56px);
			row-gap: 0;
		}

		.featured-intro {
			font-size: 17px;
		}

		.work-grid {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}

	@media (min-width: 64rem) {
		.work-grid {
			gap: 36px 24px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.featured-card:hover .featured-visual img,
		.featured-card:focus-visible .featured-visual img,
		.work-card:hover .work-media img,
		.work-card:focus-visible .work-media img {
			transform: none;
		}

		.featured-card:hover .featured-link :global(svg),
		.featured-card:focus-visible .featured-link :global(svg),
		.work-card:hover .work-arrow,
		.work-card:focus-visible .work-arrow {
			transform: none;
		}
	}
</style>
