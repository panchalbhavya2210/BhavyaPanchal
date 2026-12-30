<script lang="ts">
	import { onMount } from 'svelte';
	import ArrowLeft from '@lucide/svelte/icons/arrow-left';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import { reveal } from '$lib/actions/reveal';
	import {
		caseStudySections,
		type CaseStudyContent,
		type SectionId
	} from '$lib/content/case-studies';
	import type { WorkProject } from '$lib/content/work';

	type HeroImage = {
		alt: string;
		width: number;
		height: number;
		avif: string;
		webp: string;
	};

	let {
		project,
		content,
		hero,
		previous,
		next
	}: {
		project: WorkProject;
		content: CaseStudyContent;
		hero: HeroImage;
		previous: WorkProject | null;
		next: WorkProject | null;
	} = $props();

	let rootEl = $state<HTMLElement | null>(null);
	let activeSection = $state<SectionId>('overview');

	onMount(() => {
		const root = rootEl;
		if (!root || typeof IntersectionObserver === 'undefined') return;

		const sections = Array.from(root.querySelectorAll<HTMLElement>('.case-section'));
		const observer = new IntersectionObserver(
			(entries) => {
				const visible = entries
					.filter((entry) => entry.isIntersecting)
					.sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
				if (!visible) return;
				const id = visible.target.id.replace(/^case-/, '') as SectionId;
				if (caseStudySections.some((section) => section.id === id)) {
					activeSection = id;
				}
			},
			{
				rootMargin: '-28% 0px -58% 0px',
				threshold: [0, 0.1, 0.4, 0.8]
			}
		);

		sections.forEach((section) => observer.observe(section));
		return () => observer.disconnect();
	});
</script>

<article class="case-study" bind:this={rootEl} aria-labelledby="case-title">
	<div class="site-container case-inner">
		<a class="case-back" href="/work" use:reveal={{ y: 12, blur: 4 }}>
			<ArrowLeft size={17} strokeWidth={1.8} aria-hidden="true" />
			<span>All projects</span>
		</a>

		<header class="case-hero">
			<div class="case-intro" use:reveal={{ delay: 40, y: 28, blur: 10 }}>
				<p class="case-eyebrow type-label gradient-text">
					{content.number} / {content.kind}
				</p>

				<h1 id="case-title" class="case-title type-display">
					{project.title}<span class="case-period gradient-text" aria-hidden="true">.</span>
				</h1>

				<p class="case-summary">{content.summary}</p>

				<dl class="case-meta">
					{#each content.meta as item (item.label)}
						<div class="case-meta-row">
							<dt>{item.label}</dt>
							<dd>{item.value}</dd>
						</div>
					{/each}
				</dl>
			</div>

			<div class="case-visual" use:reveal={{ delay: 140, y: 34, blur: 10 }}>
				<picture>
					<source srcset={hero.avif} type="image/avif" />
					<source srcset={hero.webp} type="image/webp" />
					<img
						src={hero.webp}
						width={hero.width}
						height={hero.height}
						alt={hero.alt}
						loading="eager"
						decoding="async"
					/>
				</picture>
			</div>
		</header>

		<nav class="case-tabs" aria-label="Case study sections">
			{#each caseStudySections as section (section.id)}
				<a
					class="case-tab"
					class:is-active={activeSection === section.id}
					href={`#case-${section.id}`}
					aria-current={activeSection === section.id ? 'location' : undefined}
					onclick={() => (activeSection = section.id)}
				>
					{section.label}
				</a>
			{/each}
		</nav>

		<div class="case-sections">
			{#each caseStudySections as section, index (section.id)}
				{@const body = content.sections[section.id]}
				<section
					id={`case-${section.id}`}
					class="case-section"
					aria-labelledby={`case-${section.id}-title`}
					use:reveal={{ y: 26, blur: 7 }}
				>
					<div class="case-section-head">
						<p class="case-section-index type-label">{String(index + 1).padStart(2, '0')}</p>
						<h2 id={`case-${section.id}-title`} class="case-section-title">{body.title}</h2>
					</div>

					<div class="case-section-body">
						{#each body.paragraphs as paragraph (paragraph)}
							<p>{paragraph}</p>
						{/each}

						{#if body.points?.length}
							<ul class="case-points">
								{#each body.points as point (point)}
									<li>{point}</li>
								{/each}
							</ul>
						{/if}
					</div>
				</section>
			{/each}
		</div>

		<nav class="case-more" aria-label="More projects" use:reveal={{ y: 22, blur: 6 }}>
			{#if previous}
				<a class="case-more-link case-more-link--prev" href={previous.href}>
					<span class="case-more-label">Previous project</span>
					<span class="case-more-title">
						<ArrowLeft size={16} strokeWidth={1.8} aria-hidden="true" />
						{previous.title}
					</span>
				</a>
			{/if}

			{#if next}
				<a class="case-more-link case-more-link--next" href={next.href}>
					<span class="case-more-label">Next project</span>
					<span class="case-more-title">
						{next.title}
						<ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
					</span>
				</a>
			{/if}
		</nav>
	</div>
</article>

<style>
	.case-study {
		position: relative;
	}

	.case-inner {
		padding-top: clamp(22px, 3vw, 40px);
		padding-bottom: clamp(64px, 8vw, 112px);
	}

	.case-back {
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

	.case-back:hover,
	.case-back:focus-visible {
		color: var(--text);
	}

	.case-back :global(svg) {
		flex: none;
		transition: transform 460ms var(--ease-out-expo);
	}

	.case-back:hover :global(svg),
	.case-back:focus-visible :global(svg) {
		transform: translateX(-3px);
	}

	.case-hero {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: clamp(28px, 4vw, 48px);
		align-items: start;
		margin-top: clamp(22px, 3.4vw, 44px);
	}

	.case-intro {
		min-width: 0;
	}

	.case-eyebrow {
		color: var(--text);
		text-transform: uppercase;
	}

	.case-title {
		margin-top: clamp(14px, 2vw, 22px);
		color: var(--text);
	}

	.case-period {
		display: inline-block;
	}

	.case-summary {
		max-width: 26em;
		margin-top: clamp(16px, 2vw, 24px);
		color: var(--text);
		font-family: var(--font-display);
		font-size: clamp(20px, 2vw, 28px);
		font-weight: 400;
		line-height: 1.36;
		letter-spacing: -0.025em;
		text-wrap: pretty;
	}

	.case-meta {
		display: flex;
		flex-direction: column;
		gap: 12px;
		margin-top: clamp(26px, 3.2vw, 40px);
		padding-top: clamp(22px, 2.8vw, 32px);
		border-top: 1px solid var(--border);
	}

	.case-meta-row {
		display: grid;
		grid-template-columns: minmax(84px, 116px) minmax(0, 1fr);
		gap: 16px;
		align-items: baseline;
	}

	.case-meta dt {
		color: var(--text-secondary);
		font-family: var(--font-body);
		font-size: 15px;
		font-weight: 400;
		line-height: 1.55;
	}

	.case-meta dd {
		color: var(--text);
		font-family: var(--font-display);
		font-size: 17px;
		font-weight: 500;
		line-height: 1.45;
		letter-spacing: -0.015em;
	}

	.case-visual {
		overflow: hidden;
		border-radius: 18px;
		background-color: var(--surface-raised);
		isolation: isolate;
		box-shadow:
			0 1px 2px color-mix(in srgb, var(--text) 6%, transparent),
			0 28px 52px -34px color-mix(in srgb, var(--text) 42%, transparent);
	}

	.case-visual picture {
		display: block;
	}

	.case-visual img {
		display: block;
		width: 100%;
		height: auto;
	}

	.case-tabs {
		position: sticky;
		top: var(--header-offset, var(--header-height));
		z-index: 50;
		display: flex;
		flex-wrap: nowrap;
		gap: 0 clamp(22px, 4vw, 56px);
		margin-top: clamp(36px, 5vw, 64px);
		margin-inline: calc(-1 * var(--gutter));
		padding: 2px var(--gutter) 0;
		border-top: 1px solid var(--border);
		overflow-x: auto;
		scrollbar-width: none;
		-webkit-overflow-scrolling: touch;
		background-color: color-mix(in srgb, var(--canvas) 84%, transparent);
		-webkit-backdrop-filter: blur(18px) saturate(1.5);
		backdrop-filter: blur(18px) saturate(1.5);
		transition: top 560ms var(--ease-out-expo);
	}

	.case-tabs::-webkit-scrollbar {
		display: none;
	}

	.case-tab {
		position: relative;
		display: inline-flex;
		align-items: center;
		flex: none;
		min-height: 52px;
		padding: 8px 0;
		color: var(--text-secondary);
		font-family: var(--font-body);
		font-size: 15px;
		font-weight: 500;
		line-height: 1.4;
		text-decoration: none;
		transition: color 280ms var(--ease-out-expo);
	}

	.case-tab:hover,
	.case-tab:focus-visible {
		color: var(--text);
	}

	.case-tab.is-active {
		color: var(--text);
	}

	.case-tab.is-active::after {
		content: '';
		position: absolute;
		left: 0;
		right: 0;
		bottom: 0;
		height: 2px;
		border-radius: 999px;
		background: var(--gradient-art);
	}

	.case-sections {
		display: flex;
		flex-direction: column;
		gap: clamp(40px, 5.5vw, 72px);
		padding-top: clamp(40px, 5.5vw, 72px);
	}

	.case-section {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 16px;
		padding-top: clamp(24px, 3vw, 36px);
		border-top: 1px solid var(--border);
		scroll-margin-top: calc(var(--header-height) + 72px);
	}

	.case-section-index {
		margin-bottom: 8px;
		color: var(--text-muted);
	}

	.case-section-title {
		color: var(--text);
		font-family: var(--font-display);
		font-size: clamp(24px, 2.4vw, 32px);
		font-weight: 500;
		line-height: 1.12;
		letter-spacing: -0.04em;
	}

	.case-section-body {
		max-width: 44em;
	}

	.case-section-body p {
		color: var(--text-secondary);
		font-family: var(--font-body);
		font-size: 16px;
		line-height: 1.75;
		text-wrap: pretty;
	}

	.case-section-body p:first-child {
		color: var(--text);
		font-size: 17px;
	}

	.case-section-body p + p {
		margin-top: 16px;
	}

	.case-points {
		display: flex;
		flex-direction: column;
		gap: 10px;
		margin-top: 22px;
	}

	.case-points li {
		position: relative;
		padding-left: 20px;
		color: var(--text-secondary);
		font-family: var(--font-body);
		font-size: 15px;
		line-height: 1.6;
	}

	.case-points li::before {
		content: '';
		position: absolute;
		left: 0;
		top: 0.72em;
		width: 9px;
		height: 2px;
		border-radius: 999px;
		background: var(--gradient-art);
	}

	.case-more {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 18px 24px;
		margin-top: clamp(48px, 6vw, 88px);
		padding-top: 24px;
		border-top: 1px solid var(--border);
	}

	.case-more-link {
		display: flex;
		flex-direction: column;
		gap: 4px;
		min-height: 44px;
		color: var(--text);
		text-decoration: none;
	}

	.case-more-link--next {
		align-items: flex-end;
		margin-left: auto;
		text-align: right;
	}

	.case-more-label {
		color: var(--text-muted);
		font-family: var(--font-mono);
		font-size: 11px;
		font-weight: 400;
		line-height: 1.5;
		letter-spacing: 0.1em;
		text-transform: uppercase;
	}

	.case-more-title {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		color: var(--text);
		font-family: var(--font-display);
		font-size: clamp(18px, 1.6vw, 22px);
		font-weight: 500;
		line-height: 1.2;
		letter-spacing: -0.03em;
	}

	.case-more-title :global(svg) {
		flex: none;
		transition: transform 460ms var(--ease-out-expo);
	}

	.case-more-link--prev:hover :global(svg),
	.case-more-link--prev:focus-visible :global(svg) {
		transform: translateX(-3px);
	}

	.case-more-link--next:hover :global(svg),
	.case-more-link--next:focus-visible :global(svg) {
		transform: translateX(3px);
	}

	@media (min-width: 64rem) {
		.case-hero {
			grid-template-columns: minmax(0, 0.72fr) minmax(0, 1fr);
			column-gap: clamp(36px, 4.5vw, 64px);
			align-items: center;
		}

		.case-section {
			grid-template-columns: minmax(200px, 0.5fr) minmax(0, 1.5fr);
			align-items: start;
			column-gap: clamp(32px, 5vw, 80px);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.case-tabs {
			transition: none;
		}

		.case-back:hover :global(svg),
		.case-back:focus-visible :global(svg),
		.case-more-link--prev:hover :global(svg),
		.case-more-link--prev:focus-visible :global(svg),
		.case-more-link--next:hover :global(svg),
		.case-more-link--next:focus-visible :global(svg) {
			transform: none;
		}
	}
</style>
