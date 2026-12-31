<script lang="ts">
	import { onMount, untrack } from 'svelte';
	import ArrowLeft from '@lucide/svelte/icons/arrow-left';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import { reveal } from '$lib/actions/reveal';
	import type { CaseStudyContent, CaseStudySection } from '$lib/content/case-studies';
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
		sections,
		previous,
		next
	}: {
		project: WorkProject;
		content: CaseStudyContent;
		hero: HeroImage;
		sections: readonly CaseStudySection[];
		previous: WorkProject | null;
		next: WorkProject | null;
	} = $props();

	let rootEl = $state<HTMLElement | null>(null);
	let tabsEl = $state<HTMLElement | null>(null);
	let activeSection = $state(untrack(() => sections[0]?.id ?? 'overview'));

	// Keep the active tab in view inside the horizontally scrolling tab bar on
	// narrow screens without ever touching page scroll.
	$effect(() => {
		const current = activeSection;
		const nav = tabsEl;
		if (!nav || !current) return;
		const tab = nav.querySelector<HTMLElement>(`[data-tab="${current}"]`);
		if (!tab) return;
		const viewLeft = nav.scrollLeft;
		const viewRight = viewLeft + nav.clientWidth;
		const padding = 24;
		const tabLeft = tab.offsetLeft;
		const tabRight = tabLeft + tab.offsetWidth;
		if (tabLeft < viewLeft + padding || tabRight > viewRight - padding) {
			const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
			nav.scrollTo({
				left: Math.max(0, tabLeft - (nav.clientWidth - tab.offsetWidth) / 2),
				behavior: reduced ? 'auto' : 'smooth'
			});
		}
	});

	// Scroll spy: the active tab is the last section whose top has crossed a
	// reading line a third of the way down the viewport. This stays reliable
	// when sections differ a lot in length (the Wallnut deep-dives do).
	onMount(() => {
		const root = rootEl;
		if (!root || typeof window === 'undefined') return;

		const nodes = Array.from(root.querySelectorAll<HTMLElement>('.case-section'));
		if (nodes.length === 0) return;

		let frame = 0;

		function update() {
			frame = 0;
			const line = window.innerHeight * 0.34;
			let current = nodes[0]?.dataset.sectionId ?? '';
			for (const node of nodes) {
				if (node.getBoundingClientRect().top <= line) {
					current = node.dataset.sectionId ?? current;
				} else {
					break;
				}
			}

			const atPageEnd =
				window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
			if (atPageEnd) {
				current = nodes[nodes.length - 1]?.dataset.sectionId ?? current;
			}

			if (current && current !== activeSection) activeSection = current;
		}

		function onScrollOrResize() {
			if (frame) return;
			frame = requestAnimationFrame(update);
		}

		update();
		window.addEventListener('scroll', onScrollOrResize, { passive: true });
		window.addEventListener('resize', onScrollOrResize, { passive: true });

		return () => {
			if (frame) cancelAnimationFrame(frame);
			window.removeEventListener('scroll', onScrollOrResize);
			window.removeEventListener('resize', onScrollOrResize);
		};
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

		<nav class="case-tabs" aria-label="Case study sections" bind:this={tabsEl}>
			{#each sections as section (section.id)}
				<a
					class="case-tab"
					class:is-active={activeSection === section.id}
					href={`#case-${section.id}`}
					data-tab={section.id}
					aria-current={activeSection === section.id ? 'location' : undefined}
					onclick={() => (activeSection = section.id)}
				>
					{section.label}
				</a>
			{/each}
		</nav>

		<div class="case-sections">
			{#each sections as section, index (section.id)}
				<section
					id={`case-${section.id}`}
					class="case-section"
					data-section-id={section.id}
					aria-labelledby={`case-${section.id}-title`}
					use:reveal={{ y: 26, blur: 7 }}
				>
					<div class="case-section-head">
						<p class="case-section-index type-label">{String(index + 1).padStart(2, '0')}</p>
						<h2 id={`case-${section.id}-title`} class="case-section-title">{section.title}</h2>
					</div>

					<div class="case-section-body">
						{#each section.paragraphs ?? [] as paragraph (paragraph)}
							<p>{paragraph}</p>
						{/each}

						{#if section.points?.length}
							<ul class="case-points">
								{#each section.points as point (point)}
									<li>{point}</li>
								{/each}
							</ul>
						{/if}

						{#each section.blocks ?? [] as block, blockIndex (blockIndex)}
							{#if block.type === 'points'}
								<div class="case-block">
									{#if block.title}
										<h3 class="case-block-title">{block.title}</h3>
									{/if}
									<ul class="case-points" class:has-title={Boolean(block.title)}>
										{#each block.items as point (point)}
											<li>{point}</li>
										{/each}
									</ul>
								</div>
							{:else if block.type === 'metrics'}
								<ul class="case-metrics">
									{#each block.items as item (item.label)}
										<li class="case-metric">
											<span class="case-metric-value">{item.value}</span>
											<span class="case-metric-label">{item.label}</span>
											{#if item.note}
												<span class="case-metric-note">{item.note}</span>
											{/if}
										</li>
									{/each}
								</ul>
							{:else if block.type === 'steps'}
								<div class="case-block">
									{#if block.title}
										<h3 class="case-block-title">{block.title}</h3>
									{/if}
									<ol class="case-steps">
										{#each block.items as item, itemIndex (item.title)}
											<li class="case-step">
												<span class="case-step-index type-label"
													>{String(itemIndex + 1).padStart(2, '0')}</span
												>
												<div class="case-step-copy">
													<h4 class="case-step-title">{item.title}</h4>
													<p class="case-step-text">{item.body}</p>
												</div>
											</li>
										{/each}
									</ol>
								</div>
							{:else if block.type === 'calculation'}
								<div class="case-calc">
									{#if block.title}
										<p class="case-calc-title type-label">{block.title}</p>
									{/if}
									<dl class="case-calc-rows">
										{#each block.rows as row (row.label)}
											<div class="case-calc-row" class:is-total={row.kind === 'total'}>
												<dt>{row.label}</dt>
												<dd
													class:is-plus={row.kind === 'plus'}
													class:is-minus={row.kind === 'minus'}
												>
													{row.value}
												</dd>
											</div>
										{/each}
									</dl>
									{#if block.note}
										<p class="case-calc-note">{block.note}</p>
									{/if}
								</div>
							{:else if block.type === 'code'}
								<div class="case-code">
									<div class="case-code-head">
										{#if block.title}
											<span class="case-code-title">{block.title}</span>
										{/if}
										{#if block.language}
											<span class="case-code-lang type-label">{block.language}</span>
										{/if}
									</div>
									<pre><code>{block.code}</code></pre>
								</div>
							{:else if block.type === 'flow'}
								<div class="case-block">
									{#if block.title}
										<h3 class="case-block-title">{block.title}</h3>
									{/if}
									<ol class="case-flow">
										{#each block.items as item, itemIndex (item.label)}
											<li class="case-flow-node">
												<span class="case-flow-index type-label"
													>{String(itemIndex + 1).padStart(2, '0')}</span
												>
												<span class="case-flow-label">{item.label}</span>
												<span class="case-flow-text">{item.body}</span>
											</li>
										{/each}
									</ol>
								</div>
							{:else if block.type === 'figures'}
								<div class="case-figures" class:is-wide={block.layout === 'wide'}>
									{#each block.items as figure (figure.webp)}
										<figure class="case-figure">
											<div class="case-figure-frame">
												<picture>
													<source srcset={figure.avif} type="image/avif" />
													<source srcset={figure.webp} type="image/webp" />
													<img
														src={figure.webp}
														width={figure.width}
														height={figure.height}
														alt={figure.alt}
														loading="lazy"
														decoding="async"
													/>
												</picture>
											</div>
											{#if figure.caption}
												<figcaption>{figure.caption}</figcaption>
											{/if}
										</figure>
									{/each}
								</div>
							{:else if block.type === 'note'}
								<aside class="case-note">
									<p class="case-note-title type-label">{block.title}</p>
									<p class="case-note-text">{block.body}</p>
								</aside>
							{/if}
						{/each}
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
		gap: 0 clamp(20px, 3.2vw, 44px);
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
		min-height: 54px;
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
		gap: clamp(44px, 6vw, 88px);
		padding-top: clamp(40px, 5.5vw, 72px);
	}

	.case-section {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 16px;
		padding-top: clamp(24px, 3vw, 36px);
		border-top: 1px solid var(--border);
		scroll-margin-top: calc(var(--header-offset, var(--header-height)) + 76px);
	}

	.case-section-head {
		min-width: 0;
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
		text-wrap: balance;
	}

	.case-section-body {
		min-width: 0;
		max-width: 46em;
	}

	.case-section-body > p {
		color: var(--text-secondary);
		font-family: var(--font-body);
		font-size: 16px;
		line-height: 1.75;
		text-wrap: pretty;
	}

	.case-section-body > p:first-child {
		color: var(--text);
		font-size: 17px;
	}

	.case-section-body > p + p {
		margin-top: 16px;
	}

	/* --- Points ------------------------------------------------------------ */
	.case-points {
		display: flex;
		flex-direction: column;
		gap: 10px;
		margin-top: 22px;
	}

	.case-points.has-title {
		margin-top: 14px;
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

	/* --- Rich blocks ------------------------------------------------------- */
	.case-block {
		margin-top: clamp(28px, 3vw, 38px);
	}

	.case-block-title {
		color: var(--text);
		font-family: var(--font-display);
		font-size: clamp(19px, 1.6vw, 22px);
		font-weight: 500;
		line-height: 1.3;
		letter-spacing: -0.03em;
		text-wrap: balance;
	}

	.case-metrics {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		column-gap: 20px;
		row-gap: 22px;
		margin-top: clamp(26px, 3vw, 36px);
	}

	.case-metric {
		display: flex;
		flex-direction: column;
		gap: 3px;
		min-width: 0;
		padding-top: 12px;
		border-top: 1px solid var(--border);
	}

	.case-metric-value {
		color: var(--text);
		font-family: var(--font-display);
		font-size: clamp(22px, 2.2vw, 30px);
		font-weight: 500;
		line-height: 1.08;
		letter-spacing: -0.045em;
		font-variant-numeric: tabular-nums;
	}

	.case-metric-label {
		margin-top: 2px;
		color: var(--text);
		font-family: var(--font-body);
		font-size: 13.5px;
		font-weight: 500;
		line-height: 1.45;
	}

	.case-metric-note {
		color: var(--text-secondary);
		font-family: var(--font-mono);
		font-size: 11.5px;
		font-weight: 400;
		line-height: 1.55;
		text-wrap: pretty;
	}

	.case-steps {
		margin-top: 16px;
	}

	.case-step {
		display: grid;
		grid-template-columns: 32px minmax(0, 1fr);
		gap: 10px;
		padding-block: 16px;
		border-top: 1px solid var(--border);
	}

	.case-step:last-child {
		border-bottom: 1px solid var(--border);
	}

	.case-step-index {
		padding-top: 4px;
		color: var(--text-muted);
	}

	.case-step-copy {
		min-width: 0;
	}

	.case-step-title {
		color: var(--text);
		font-family: var(--font-display);
		font-size: clamp(17px, 1.5vw, 19px);
		font-weight: 500;
		line-height: 1.32;
		letter-spacing: -0.025em;
	}

	.case-step-text {
		max-width: 44em;
		margin-top: 6px;
		color: var(--text-secondary);
		font-family: var(--font-body);
		font-size: 15.5px;
		line-height: 1.7;
		text-wrap: pretty;
	}

	.case-flow {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 26px;
		margin-top: 18px;
	}

	.case-flow-node {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: 4px;
		padding: 15px 17px 16px;
		border: 1px solid var(--border);
		border-radius: 14px;
		background-color: color-mix(in srgb, var(--surface) 68%, transparent);
	}

	.case-flow-node + .case-flow-node::before {
		content: '↓';
		position: absolute;
		left: 50%;
		top: -13px;
		transform: translate(-50%, -50%);
		color: var(--text-muted);
		font-family: var(--font-mono);
		font-size: 13px;
		line-height: 1;
	}

	.case-flow-index {
		color: var(--text-muted);
	}

	.case-flow-label {
		color: var(--text);
		font-family: var(--font-display);
		font-size: 18px;
		font-weight: 500;
		line-height: 1.3;
		letter-spacing: -0.025em;
	}

	.case-flow-text {
		margin-top: 2px;
		color: var(--text-secondary);
		font-family: var(--font-body);
		font-size: 14px;
		line-height: 1.62;
		text-wrap: pretty;
	}

	.case-calc {
		margin-top: clamp(26px, 3vw, 36px);
		padding: clamp(18px, 2vw, 24px);
		border: 1px solid var(--border);
		border-radius: 18px;
		background-color: color-mix(in srgb, var(--surface) 72%, transparent);
	}

	.case-calc-title {
		margin-bottom: 6px;
		color: var(--text-secondary);
		text-transform: uppercase;
	}

	.case-calc-rows {
		display: flex;
		flex-direction: column;
		margin: 0;
	}

	.case-calc-row {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 14px;
		padding-block: 11px;
		border-top: 1px solid color-mix(in srgb, var(--border) 80%, transparent);
	}

	.case-calc-row:first-child {
		border-top: 0;
	}

	.case-calc-row dt {
		color: var(--text-secondary);
		font-family: var(--font-body);
		font-size: 14.5px;
		font-weight: 400;
		line-height: 1.5;
	}

	.case-calc-row dd {
		flex: none;
		color: var(--text);
		font-family: var(--font-mono);
		font-size: 13.5px;
		font-weight: 500;
		line-height: 1.5;
		font-variant-numeric: tabular-nums;
		white-space: nowrap;
	}

	.case-calc-row dd.is-plus {
		color: var(--success);
	}

	.case-calc-row dd.is-minus {
		color: var(--error);
	}

	.case-calc-row.is-total {
		align-items: center;
		margin-top: 4px;
		padding-top: 16px;
		padding-bottom: 4px;
		border-top: 1px solid var(--border-interactive);
	}

	.case-calc-row.is-total dt {
		color: var(--text);
		font-size: 15px;
		font-weight: 500;
	}

	.case-calc-row.is-total dd {
		color: var(--text);
		font-family: var(--font-display);
		font-size: clamp(22px, 2.4vw, 28px);
		font-weight: 500;
		line-height: 1.1;
		letter-spacing: -0.035em;
	}

	.case-calc-note {
		margin-top: 14px;
		padding-top: 14px;
		border-top: 1px solid var(--border);
		color: var(--text-secondary);
		font-family: var(--font-body);
		font-size: 13.5px;
		line-height: 1.65;
		text-wrap: pretty;
	}

	.case-code {
		margin-top: clamp(26px, 3vw, 36px);
		overflow: hidden;
		border: 1px solid var(--border);
		border-radius: 16px;
		background-color: color-mix(in srgb, var(--surface) 78%, transparent);
	}

	.case-code-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
		padding: 11px 16px;
		border-bottom: 1px solid var(--border);
	}

	.case-code-title {
		color: var(--text-secondary);
		font-family: var(--font-body);
		font-size: 12.5px;
		font-weight: 500;
		line-height: 1.45;
	}

	.case-code-lang {
		flex: none;
		color: var(--text-muted);
		text-transform: uppercase;
	}

	.case-code pre {
		margin: 0;
		padding: 16px;
		overflow-x: auto;
		color: var(--text);
		font-family: var(--font-mono);
		font-size: 12.5px;
		font-weight: 400;
		line-height: 1.75;
		tab-size: 2;
		-webkit-overflow-scrolling: touch;
	}

	.case-code code {
		font-family: inherit;
		white-space: pre;
	}

	.case-figures {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(150px, 200px));
		gap: 20px;
		margin-top: clamp(26px, 3vw, 36px);
	}

	.case-figures.is-wide {
		grid-template-columns: minmax(0, 1fr);
		max-width: 100%;
	}

	.case-figure {
		min-width: 0;
	}

	.case-figure-frame {
		overflow: hidden;
		border: 1px solid var(--border);
		border-radius: 18px;
		background-color: var(--surface-raised);
		box-shadow:
			0 1px 2px color-mix(in srgb, var(--text) 6%, transparent),
			0 24px 44px -30px color-mix(in srgb, var(--text) 40%, transparent);
	}

	.case-figure-frame picture {
		display: block;
	}

	.case-figure-frame img {
		display: block;
		width: 100%;
		height: auto;
	}

	.case-figure figcaption {
		margin-top: 10px;
		padding-inline: 2px;
		color: var(--text-secondary);
		font-family: var(--font-mono);
		font-size: 11.5px;
		font-weight: 400;
		line-height: 1.55;
		text-wrap: pretty;
	}

	.case-note {
		position: relative;
		margin-top: clamp(26px, 3vw, 36px);
		padding: 18px 20px 20px 22px;
		border: 1px solid var(--border);
		border-radius: 16px;
		background-color: color-mix(in srgb, var(--surface) 70%, transparent);
	}

	.case-note::before {
		content: '';
		position: absolute;
		left: 0;
		top: 18px;
		bottom: 18px;
		width: 2px;
		border-radius: 999px;
		background: var(--gradient-art);
	}

	.case-note-title {
		margin-bottom: 8px;
		color: var(--text-muted);
		text-transform: uppercase;
	}

	.case-note-text {
		color: var(--text-secondary);
		font-family: var(--font-body);
		font-size: 14.5px;
		line-height: 1.7;
		text-wrap: pretty;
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

	@media (min-width: 48rem) {
		.case-tab {
			font-size: 15.5px;
		}

		.case-metrics {
			grid-template-columns: repeat(4, minmax(0, 1fr));
			column-gap: 22px;
		}

		.case-flow {
			grid-template-columns: repeat(3, minmax(0, 1fr));
			gap: 20px;
		}

		.case-flow-node + .case-flow-node::before {
			content: '→';
			left: 0;
			top: 50%;
			transform: translate(-50%, -50%);
		}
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

		.case-section-head {
			position: sticky;
			top: calc(var(--header-offset, var(--header-height)) + 80px);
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
