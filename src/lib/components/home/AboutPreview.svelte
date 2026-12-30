<script lang="ts">
	import { reveal } from '$lib/actions/reveal';
	import ActionLink from '$lib/components/ui/ActionLink.svelte';
	import GradientText from '$lib/components/ui/GradientText.svelte';

	let {
		id,
		eyebrow,
		statementFirst,
		statementSecond,
		statementHighlight,
		paragraphs,
		cta
	}: {
		id: string;
		eyebrow: string;
		statementFirst: string;
		statementSecond: string;
		statementHighlight: string;
		paragraphs: readonly string[];
		cta: { label: string; href: string };
	} = $props();
</script>

<section class="about-preview" {id} aria-labelledby="about-preview-title">
	<div class="site-container about-inner">
		<svg
			class="about-orbit"
			viewBox="0 0 340 200"
			fill="none"
			aria-hidden="true"
			focusable="false"
			use:reveal={{ y: 0, blur: 0, delay: 100 }}
		>
			<path
				d="M 0 6 C 48 100 150 168 332 192"
				pathLength={1}
				stroke="currentColor"
				stroke-width="1.2"
				vector-effect="non-scaling-stroke"
			/>
		</svg>

		<p class="about-eyebrow type-label" use:reveal={{ y: 14, blur: 4 }}>
			<span class="about-eyebrow-text">{eyebrow}</span>
			<span class="accent-rule about-rule" aria-hidden="true"></span>
		</p>

		<div class="about-grid">
			<h2 id="about-preview-title" class="about-statement type-display">
				<span class="about-line-mask" use:reveal={{ y: 0, blur: 0, delay: 60 }}>
					<span class="about-line">{statementFirst}</span>
				</span>
				<span class="about-line-mask" use:reveal={{ y: 0, blur: 0, delay: 160 }}>
					<span class="about-line">{statementSecond}</span>
				</span>
				<span class="about-line-mask" use:reveal={{ y: 0, blur: 0, delay: 260 }}>
					<span class="about-line">
						<GradientText>{statementHighlight}</GradientText><span
							class="about-period"
							aria-hidden="true">.</span
						>
					</span>
				</span>
			</h2>

			<div class="about-detail">
				{#each paragraphs as paragraph, index (index)}
					<p class="about-paragraph" use:reveal={{ delay: 180 + index * 110, y: 24, blur: 6 }}>
						{paragraph}
					</p>
				{/each}

				<div class="about-action-row" use:reveal={{ delay: 440, y: 22, blur: 6 }}>
					<ActionLink href={cta.href} label={cta.label} icon="up-right" variant="primary" />
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	.about-preview {
		position: relative;
		padding-block: clamp(64px, 7vw, 112px) 0;
		overflow: clip;
	}

	.about-inner {
		position: relative;
		padding-bottom: clamp(64px, 7vw, 112px);
		border-bottom: 1px solid var(--border);
	}

	.about-orbit {
		position: absolute;
		left: calc(-1 * var(--gutter));
		bottom: 0;
		z-index: 0;
		display: none;
		width: clamp(220px, 24vw, 340px);
		height: auto;
		color: var(--border);
		pointer-events: none;
	}

	.about-orbit path {
		stroke-dasharray: 1;
		stroke-dashoffset: 0;
		transition: stroke-dashoffset 1900ms var(--ease-out-expo) var(--reveal-delay, 0ms);
	}

	:global(.about-orbit.reveal:not(.is-revealed)) path {
		stroke-dashoffset: 1;
	}

	.about-eyebrow {
		position: relative;
		z-index: 1;
		display: flex;
		align-items: center;
		gap: 18px;
		color: var(--text-secondary);
		text-transform: uppercase;
	}

	.about-eyebrow-text {
		white-space: nowrap;
	}

	.about-eyebrow .accent-rule {
		width: 84px;
	}

	.about-rule {
		transform-origin: left center;
		transition: transform 1050ms var(--ease-out-expo) 260ms;
	}

	:global(.about-eyebrow.reveal:not(.is-revealed)) .about-rule {
		transform: scaleX(0);
	}

	.about-grid {
		position: relative;
		z-index: 1;
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 32px;
		align-items: start;
		margin-top: 28px;
	}

	.about-statement {
		color: var(--text);
	}

	.about-line-mask {
		display: block;
		overflow: hidden;
		padding-bottom: 0.12em;
		margin-bottom: -0.12em;
	}

	.about-line {
		display: block;
		white-space: nowrap;
		transition: transform 1150ms var(--ease-out-expo) var(--reveal-delay, 0ms);
	}

	:global(.about-line-mask.reveal:not(.is-revealed)) .about-line {
		transform: translate3d(0, 112%, 0);
	}

	.about-period {
		color: var(--text);
	}

	.about-detail {
		max-width: 620px;
	}

	.about-paragraph {
		color: var(--text);
		font-family: var(--font-mono);
		font-size: 16px;
		font-weight: 400;
		line-height: 1.65;
		letter-spacing: 0;
		text-wrap: pretty;
	}

	.about-paragraph + .about-paragraph {
		margin-top: 24px;
	}

	.about-action-row {
		margin-top: 34px;
	}

	@media (min-width: 48rem) {
		.about-orbit {
			display: block;
		}
	}

	@media (min-width: 64rem) {
		.about-grid {
			grid-template-columns: minmax(0, 1.42fr) minmax(0, 1fr);
			gap: 24px 48px;
			margin-top: 32px;
		}

		.about-paragraph {
			font-size: 18px;
		}
	}
</style>
