<script lang="ts">
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import { reveal } from '$lib/actions/reveal';
	import type { Project } from '$lib/content/projects';

	let {
		id,
		eyebrow,
		title,
		projects
	}: {
		id: string;
		eyebrow: string;
		title: string;
		projects: readonly Project[];
	} = $props();

	const imageSizes = '(min-width: 1440px) 430px, (min-width: 768px) 33vw, calc(100vw - 40px)';
</script>

<section class="selected-work" {id} aria-labelledby="selected-work-title">
	<div class="site-container selected-inner">
		<p class="selected-eyebrow type-label" use:reveal={{ y: 14, blur: 4 }}>
			<span class="selected-eyebrow-text">{eyebrow}</span>
			<span class="accent-rule selected-rule" aria-hidden="true"></span>
		</p>

		<h2
			id="selected-work-title"
			class="selected-heading type-display"
			use:reveal={{ delay: 90, y: 30, blur: 12 }}
		>
			{title}<span class="selected-period gradient-text" aria-hidden="true">.</span>
		</h2>

		<ul class="work-grid">
			{#each projects as project, index (project.slug)}
				<li
					class="work-item"
					use:reveal={{ delay: 150 + index * 130, y: 46, scale: 0.975, blur: 8 }}
				>
					<a
						class="work-card"
						href={project.href}
						aria-label={`${project.title} — ${project.caption}. View case study`}
					>
						<span class="work-media">
							<picture>
								<source
									type="image/avif"
									srcset={`${project.media.avif.small} 800w, ${project.media.avif.large} 1600w`}
									sizes={imageSizes}
								/>
								<source
									type="image/webp"
									srcset={`${project.media.webp.small} 800w, ${project.media.webp.large} 1600w`}
									sizes={imageSizes}
								/>
								<img
									src={project.media.webp.large}
									srcset={`${project.media.webp.small} 800w, ${project.media.webp.large} 1600w`}
									sizes={imageSizes}
									width={project.media.width}
									height={project.media.height}
									alt={project.media.alt}
									loading="lazy"
									decoding="async"
								/>
							</picture>
						</span>

						<span class="work-info">
							<h3 class="work-title type-project-h3">
								<span class="work-title-label">{project.title}</span>
								<span class="work-arrow" aria-hidden="true">
									<ArrowUpRight size={16} strokeWidth={1.9} />
								</span>
							</h3>
							<p class="work-caption">{project.caption}</p>
						</span>
					</a>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.selected-work {
		padding-block: clamp(64px, 7vw, 112px) 0;
	}

	.selected-inner {
		padding-bottom: clamp(48px, 5.5vw, 80px);
		border-bottom: 1px solid var(--border);
	}

	.selected-eyebrow {
		display: flex;
		align-items: center;
		gap: 18px;
		color: var(--text-secondary);
		text-transform: uppercase;
	}

	.selected-eyebrow-text {
		white-space: nowrap;
	}

	.selected-eyebrow .accent-rule {
		width: 84px;
	}

	.selected-rule {
		transform-origin: left center;
		transition: transform 1050ms var(--ease-out-expo) 260ms;
	}

	:global(.selected-eyebrow.reveal:not(.is-revealed)) .selected-rule {
		transform: scaleX(0);
	}

	.selected-heading {
		margin-top: 24px;
		color: var(--text);
	}

	.selected-period {
		display: inline-block;
		transform-origin: 20% 80%;
		transition: transform 900ms var(--ease-spring) 420ms;
	}

	:global(.selected-heading.reveal:not(.is-revealed)) .selected-period {
		transform: scale(0) rotate(-30deg);
	}

	.work-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 44px;
		margin-top: 40px;
	}

	.work-item {
		min-width: 0;
	}

	.work-card {
		display: block;
		border-radius: 20px;
		color: var(--text);
		text-decoration: none;
		transition: transform 700ms var(--ease-out-expo);
	}

	.work-card:hover {
		transform: translateY(-4px);
	}

	.work-card:focus-visible {
		outline: 2px solid var(--focus);
		outline-offset: 8px;
	}

	.work-media {
		position: relative;
		display: block;
		overflow: hidden;
		aspect-ratio: 16 / 10;
		border-radius: 20px;
		background-color: var(--surface-raised);
		isolation: isolate;
		box-shadow:
			0 1px 2px color-mix(in srgb, var(--text) 6%, transparent),
			0 28px 50px -34px color-mix(in srgb, var(--text) 42%, transparent);
	}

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

	.work-media::before {
		content: '';
		position: absolute;
		inset: -20%;
		z-index: 1;
		pointer-events: none;
		background: linear-gradient(
			108deg,
			transparent 34%,
			color-mix(in srgb, var(--canvas) 22%, transparent) 50%,
			transparent 66%
		);
		opacity: 0;
		transform: translate3d(-28%, 0, 0);
		transition:
			transform 1200ms var(--ease-out-expo),
			opacity 400ms var(--ease-out-expo);
	}

	.work-card:hover .work-media::before,
	.work-card:focus-visible .work-media::before {
		opacity: 1;
		transform: translate3d(28%, 0, 0);
	}

	.work-media picture {
		display: block;
		width: 100%;
		height: 100%;
	}

	.work-media img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transform: scale(1.07);
		transition: transform 1400ms var(--ease-out-expo);
		will-change: transform;
	}

	:global(.work-item.is-revealed) .work-media img {
		transform: scale(1.001);
	}

	:global(.work-item.is-revealed) .work-card:hover .work-media img,
	:global(.work-item.is-revealed) .work-card:focus-visible .work-media img {
		transform: scale(1.045);
		transition-duration: 950ms;
	}

	.work-info {
		display: block;
		margin-top: 18px;
		padding-inline: 2px;
	}

	.work-title {
		display: inline-flex;
		align-items: center;
		gap: 12px;
		color: var(--text);
	}

	.work-title-label {
		text-decoration: underline;
		text-decoration-color: transparent;
		text-decoration-thickness: 1px;
		text-underline-offset: 6px;
		transition: text-decoration-color 420ms var(--ease-out-expo);
	}

	.work-card:hover .work-title-label,
	.work-card:focus-visible .work-title-label {
		text-decoration-color: color-mix(in srgb, var(--text) 42%, transparent);
	}

	.work-arrow {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 32px;
		height: 32px;
		flex: none;
		border: 1px solid var(--border);
		border-radius: 999px;
		background-color: color-mix(in srgb, var(--surface) 70%, transparent);
		color: var(--text);
		transition:
			transform 650ms var(--ease-spring),
			background-color 380ms var(--ease-out-expo),
			border-color 380ms var(--ease-out-expo),
			color 380ms var(--ease-out-expo);
	}

	.work-card:hover .work-arrow,
	.work-card:focus-visible .work-arrow {
		border-color: var(--text);
		background-color: var(--text);
		color: var(--canvas);
		transform: translate(3px, -3px) scale(1.04);
	}

	.work-caption {
		margin-top: 6px;
		color: var(--text-secondary);
		font-family: var(--font-mono);
		font-size: 13px;
		font-weight: 400;
		line-height: 1.55;
		letter-spacing: 0;
	}

	@media (min-width: 48rem) {
		.selected-heading {
			margin-top: 28px;
		}

		.work-grid {
			grid-template-columns: repeat(3, minmax(0, 1fr));
			gap: 28px;
			margin-top: 48px;
		}

		.work-info {
			margin-top: 20px;
		}

		.work-caption {
			font-size: 15px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.work-media img {
			transform: none !important;
		}

		.work-card:hover {
			transform: none;
		}

		.work-arrow,
		.work-card:hover .work-arrow {
			transform: none;
		}
	}
</style>
