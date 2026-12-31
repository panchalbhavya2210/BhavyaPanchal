<script lang="ts">
	import ActionLink from '$lib/components/ui/ActionLink.svelte';
	import GradientText from '$lib/components/ui/GradientText.svelte';
	import HeroArtwork from './HeroArtwork.svelte';
	import TechStrip from './TechStrip.svelte';
	import { profile } from '$lib/content/profile';
</script>

<section class="hero" aria-labelledby="hero-title">
	<div class="hero-stage">
		<div class="site-container hero-content">
			<div class="hero-copy">
				<p class="hero-eyebrow type-label">
					<span class="hero-eyebrow-dot" aria-hidden="true"></span>
					<span class="hero-eyebrow-text">Full-stack engineer</span>
					<span class="accent-rule" aria-hidden="true"></span>
				</p>

				<h1 id="hero-title" class="hero-name type-display">
					<span class="hero-line-mask">
						<span class="hero-name-line">Bhavya</span>
					</span>
					<span class="hero-line-mask">
						<span class="hero-name-line">
							<GradientText>Panchal</GradientText><span class="hero-period" aria-hidden="true"
								>.</span
							>
						</span>
					</span>
				</h1>

				<p class="hero-description">
					{profile.heroDescription}
				</p>

				<div class="hero-actions">
					<ActionLink href="#work" label="Explore my work" icon="down" variant="primary" />
					<ActionLink
						href={`mailto:${profile.email}`}
						label="Email me"
						icon="mail"
						variant="secondary"
					/>
				</div>
			</div>
		</div>

		<div class="hero-visual">
			<div class="hero-art-frame">
				<HeroArtwork />
				<div class="hero-banner-caption" aria-hidden="true">
					<span class="hero-banner-dot"></span>
					<span>Based in {profile.location.display}</span>
				</div>
			</div>
		</div>

		<div class="site-container hero-footer">
			<p class="hero-location">
				<span class="hero-location-dash" aria-hidden="true"></span>
				<span>Based in {profile.location.display}</span>
				<span class="hero-location-dot" aria-hidden="true"></span>
			</p>
		</div>
	</div>

	<div class="site-container hero-tech">
		<TechStrip />
	</div>
</section>

<style>
	.hero {
		position: relative;
		display: flex;
		flex-direction: column;
		overflow: clip;
	}

	.hero-stage {
		display: contents;
	}

	.hero-content {
		order: 1;
		display: flex;
		align-items: flex-start;
		padding-block: 26px 0;
	}

	.hero-copy {
		width: 100%;
		max-width: 600px;
	}

	.hero-eyebrow {
		display: flex;
		align-items: center;
		gap: 12px;
		color: var(--text-secondary);
		text-transform: uppercase;
	}

	.hero-eyebrow-dot {
		width: 7px;
		height: 7px;
		flex: none;
		border-radius: 999px;
		background: var(--gradient-art);
		box-shadow: 0 0 0 4px color-mix(in srgb, var(--p2) 14%, transparent);
	}

	.hero-eyebrow-text {
		white-space: nowrap;
	}

	.hero-eyebrow .accent-rule {
		width: 64px;
		margin-left: 4px;
	}

	.hero-name {
		margin-top: 20px;
		color: var(--text);
	}

	.hero-line-mask {
		display: block;
		overflow: hidden;
		padding-bottom: 0.14em;
		margin-bottom: -0.14em;
	}

	.hero-name-line {
		display: block;
		white-space: nowrap;
	}

	.hero-period {
		display: inline-block;
		color: var(--text-secondary);
		transform-origin: 20% 80%;
	}

	.hero-description {
		max-width: 560px;
		margin-top: 22px;
		color: var(--text-secondary);
		font-family: var(--font-mono);
		font-size: 15.5px;
		font-weight: 400;
		line-height: 1.65;
		letter-spacing: 0;
		text-wrap: pretty;
	}

	.hero-actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 12px;
		margin-top: 28px;
	}

	/* On phones the artwork floats edge-to-edge on the page instead of sitting
	   inside its own framed card, so it reads as part of the hero composition. */
	.hero-visual {
		order: 2;
		position: relative;
		z-index: 1;
		width: 100%;
		margin: 8px auto 0;
		padding-inline: 0;
		pointer-events: none;
	}

	.hero-art-frame {
		position: relative;
		overflow: hidden;
		aspect-ratio: 4 / 3;
	}

	.hero-banner-caption {
		position: absolute;
		left: var(--gutter);
		bottom: 14px;
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 8px 12px;
		border: 1px solid color-mix(in srgb, var(--canvas) 55%, var(--border));
		border-radius: 999px;
		background-color: color-mix(in srgb, var(--canvas) 74%, transparent);
		-webkit-backdrop-filter: blur(14px) saturate(1.4);
		backdrop-filter: blur(14px) saturate(1.4);
		color: var(--text);
		font-family: var(--font-mono);
		font-size: 10px;
		font-weight: 400;
		line-height: 1.4;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		white-space: nowrap;
	}

	.hero-banner-dot {
		width: 6px;
		height: 6px;
		flex: none;
		border-radius: 999px;
		background-color: var(--success);
		box-shadow: 0 0 0 3px color-mix(in srgb, var(--success) 18%, transparent);
	}

	.hero-tech {
		order: 3;
		position: relative;
		z-index: 2;
		margin-top: 16px;
		background-color: var(--canvas);
	}

	.hero-footer {
		order: 4;
		display: none;
	}

	.hero-location {
		display: inline-flex;
		align-items: center;
		gap: 12px;
		min-height: 44px;
		padding: 9px 18px;
		border: 1px solid var(--border);
		border-radius: 999px;
		background-color: color-mix(in srgb, var(--canvas) 70%, transparent);
		-webkit-backdrop-filter: blur(14px) saturate(1.4);
		backdrop-filter: blur(14px) saturate(1.4);
		color: var(--text-secondary);
		font-family: var(--font-body);
		font-size: 13px;
		font-weight: 400;
		line-height: 1.5;
		white-space: nowrap;
	}

	.hero-location-dash {
		width: 18px;
		height: 1px;
		background-color: var(--border-interactive);
	}

	.hero-location-dot {
		width: 6px;
		height: 6px;
		border-radius: 999px;
		background-color: var(--success);
		box-shadow: 0 0 0 3px color-mix(in srgb, var(--success) 16%, transparent);
	}

	@media (min-width: 23.5rem) {
		.hero-actions {
			gap: 14px;
		}
	}

	@media (min-width: 48rem) {
		.hero {
			min-height: calc(100svh - var(--header-height));
		}

		.hero-stage {
			display: flex;
			flex: 1 0 auto;
			flex-direction: column;
		}

		.hero-content {
			flex: 1 1 auto;
			align-items: center;
			padding-block: 28px 8px;
		}

		.hero-copy {
			max-width: min(52%, 560px);
		}

		.hero-eyebrow .accent-rule {
			width: 84px;
		}

		.hero-name {
			margin-top: 26px;
		}

		.hero-description {
			margin-top: 28px;
		}

		.hero-actions {
			gap: 14px;
			margin-top: 36px;
		}

		.hero-visual {
			position: absolute;
			right: 0;
			bottom: 0;
			z-index: 1;
			width: min(74vw, 1160px);
			max-width: none;
			margin: 0;
			padding: 0;
		}

		.hero-art-frame {
			overflow: visible;
			aspect-ratio: auto;
			border: 0;
			border-radius: 0;
			background: transparent;
			box-shadow: none;
		}

		.hero-art-frame :global(.hero-artwork) {
			aspect-ratio: 4 / 3;
		}

		.hero-banner-caption {
			display: none;
		}

		.hero-tech {
			margin-top: 0;
		}

		.hero-footer {
			position: relative;
			z-index: 3;
			display: none;
			justify-content: flex-end;
			align-items: center;
			min-height: 60px;
			padding-block: 4px 12px;
		}
	}

	@media (min-width: 64rem) {
		.hero-footer {
			display: flex;
		}
	}

	/* The copy column only widens to 600px once the artwork's orbits can no
	   longer reach it; between 48rem and 80rem the 52% cap keeps a clear lane. */
	@media (min-width: 80rem) {
		.hero-copy {
			max-width: 600px;
		}
	}
</style>
