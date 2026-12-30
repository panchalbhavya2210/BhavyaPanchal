<script lang="ts">
	import { reveal } from '$lib/actions/reveal';
	import ActionLink from '$lib/components/ui/ActionLink.svelte';
	import type { ExperiencePreviewSection } from '$lib/content/experience';

	let { id, title, entries, cta }: ExperiencePreviewSection = $props();
</script>

<section class="experience-preview" {id} aria-labelledby="experience-preview-title">
	<div class="site-container experience-inner">
		<h2
			id="experience-preview-title"
			class="experience-heading type-display"
			use:reveal={{ y: 30, blur: 12 }}
		>
			{title}<span class="experience-period gradient-text" aria-hidden="true">.</span>
		</h2>

		<ol class="experience-list">
			{#each entries as entry, index (entry.period)}
				<li class="experience-row" use:reveal={{ delay: 130 + index * 120, y: 34, blur: 7 }}>
					<p class="experience-period-label">{entry.period}</p>

					<div class="experience-role">
						<h3 class="experience-role-title">{entry.role}</h3>
						<p class="experience-context">{entry.context}</p>
					</div>

					<p class="experience-description">{entry.description}</p>
				</li>
			{/each}
		</ol>

		<div class="experience-cta" use:reveal={{ delay: 390, y: 22, blur: 6 }}>
			<ActionLink href={cta.href} label={cta.label} icon="up-right" variant="secondary" />
		</div>
	</div>
</section>

<style>
	.experience-preview {
		position: relative;
		padding-block: clamp(64px, 7vw, 112px) 0;
	}

	.experience-inner {
		padding-bottom: clamp(64px, 7vw, 112px);
		border-bottom: 1px solid var(--border);
	}

	.experience-heading {
		color: var(--text);
	}

	.experience-period {
		display: inline-block;
		transform-origin: 20% 80%;
		transition: transform 900ms var(--ease-spring) 420ms;
	}

	:global(.experience-heading.reveal:not(.is-revealed)) .experience-period {
		transform: scale(0) rotate(-30deg);
	}

	.experience-list {
		margin-top: clamp(32px, 4.5vw, 64px);
	}

	.experience-row {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 12px;
		padding-block: 28px;
		border-top: 1px solid var(--border);
	}

	.experience-row:first-child {
		border-top: 0;
		padding-top: 0;
	}

	.experience-row:last-child {
		border-bottom: 1px solid var(--border);
		padding-bottom: 32px;
	}

	.experience-period-label {
		color: var(--text);
		font-family: var(--font-mono);
		font-size: 14px;
		font-weight: 400;
		line-height: 1.6;
		letter-spacing: 0;
		white-space: nowrap;
	}

	.experience-role {
		min-width: 0;
	}

	.experience-role-title {
		color: var(--text);
		font-family: var(--font-display);
		font-size: clamp(26px, 4vw, 32px);
		font-weight: 500;
		line-height: 1.08;
		letter-spacing: -0.04em;
		text-wrap: balance;
	}

	.experience-context {
		margin-top: 8px;
		color: var(--text-secondary);
		font-family: var(--font-mono);
		font-size: 14px;
		font-weight: 400;
		line-height: 1.55;
		letter-spacing: 0;
	}

	.experience-description {
		max-width: 34em;
		color: var(--text);
		font-family: var(--font-mono);
		font-size: 14px;
		font-weight: 400;
		line-height: 1.65;
		letter-spacing: 0;
		text-wrap: pretty;
	}

	.experience-cta {
		margin-top: 34px;
	}

	@media (min-width: 48rem) {
		.experience-row {
			grid-template-columns: minmax(150px, 0.72fr) minmax(0, 1.35fr);
			grid-template-areas:
				'period role'
				'period description';
			column-gap: 32px;
			row-gap: 14px;
			padding-block: 38px;
		}

		.experience-row:first-child {
			padding-top: 0;
		}

		.experience-row:last-child {
			padding-bottom: 40px;
		}

		.experience-period-label {
			grid-area: period;
			padding-top: 4px;
			font-size: 15px;
		}

		.experience-role {
			grid-area: role;
		}

		.experience-description {
			grid-area: description;
			font-size: 15px;
		}
	}

	@media (min-width: 64rem) {
		.experience-row {
			grid-template-columns: minmax(180px, 0.72fr) minmax(0, 1.32fr) minmax(0, 1.12fr);
			grid-template-areas: 'period role description';
			align-items: start;
			column-gap: 48px;
			row-gap: 0;
			padding-block: 44px;
		}

		.experience-row:first-child {
			padding-top: 0;
		}

		.experience-row:last-child {
			padding-bottom: 44px;
		}

		.experience-period-label,
		.experience-description {
			font-size: 16px;
		}

		.experience-period-label {
			padding-top: 8px;
		}

		.experience-role-title {
			font-size: clamp(30px, 2.7vw, 40px);
		}

		.experience-context {
			margin-top: 10px;
			font-size: 16px;
		}

		.experience-description {
			padding-top: 6px;
		}

		.experience-cta {
			margin-top: 40px;
		}
	}
</style>
