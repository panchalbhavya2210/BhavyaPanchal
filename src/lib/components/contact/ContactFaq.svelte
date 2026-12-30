<script lang="ts">
	import { reveal } from '$lib/actions/reveal';
	import type { ContactFaq } from '$lib/content/contact';

	let { items }: { items: readonly ContactFaq[] } = $props();

	let openIndex = $state<number | null>(0);

	function toggle(index: number) {
		openIndex = openIndex === index ? null : index;
	}
</script>

<ul class="faq-list">
	{#each items as item, index (item.question)}
		{@const isOpen = openIndex === index}
		<li
			class="faq-item"
			class:is-open={isOpen}
			use:reveal={{ delay: 60 + index * 70, y: 22, blur: 6 }}
		>
			<h3 class="faq-heading">
				<button
					type="button"
					class="faq-trigger"
					aria-expanded={isOpen}
					aria-controls={`faq-panel-${index}`}
					id={`faq-trigger-${index}`}
					onclick={() => toggle(index)}
				>
					<span class="faq-question">{item.question}</span>
					<span class="faq-icon" aria-hidden="true">
						<span class="faq-icon-bar"></span>
						<span class="faq-icon-bar faq-icon-bar--v"></span>
					</span>
				</button>
			</h3>

			<div
				id={`faq-panel-${index}`}
				class="faq-panel"
				role="region"
				aria-labelledby={`faq-trigger-${index}`}
				aria-hidden={!isOpen}
				inert={!isOpen}
			>
				<div class="faq-panel-inner">
					<p class="faq-answer">{item.answer}</p>
				</div>
			</div>
		</li>
	{/each}
</ul>

<style>
	.faq-list {
		border-top: 1px solid var(--border);
	}

	.faq-item {
		border-bottom: 1px solid var(--border);
	}

	.faq-heading {
		margin: 0;
		font: inherit;
	}

	.faq-trigger {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 24px;
		width: 100%;
		padding: clamp(18px, 2.2vw, 24px) 0;
		border: 0;
		background: none;
		color: var(--text);
		text-align: left;
		cursor: pointer;
	}

	.faq-trigger:focus-visible {
		outline-offset: 4px;
		border-radius: 4px;
	}

	.faq-question {
		color: var(--text);
		font-family: var(--font-display);
		font-size: clamp(18px, 1.75vw, 23px);
		font-weight: 500;
		line-height: 1.25;
		letter-spacing: -0.03em;
		transition: color 280ms var(--ease-out-expo);
	}

	.faq-trigger:hover .faq-question {
		color: var(--text-secondary);
	}

	.faq-icon {
		position: relative;
		display: block;
		width: 24px;
		height: 24px;
		flex: none;
		color: var(--text);
		transition: transform 520ms var(--ease-spring);
	}

	.faq-trigger:hover .faq-icon {
		transform: scale(1.08);
	}

	.faq-icon-bar {
		position: absolute;
		left: 50%;
		top: 50%;
		width: 16px;
		height: 1.6px;
		border-radius: 999px;
		background-color: currentColor;
		transform: translate(-50%, -50%);
	}

	.faq-icon-bar--v {
		transform: translate(-50%, -50%) rotate(90deg);
		transition:
			transform 520ms var(--ease-out-expo),
			opacity 280ms var(--ease-out-expo);
	}

	.faq-item.is-open .faq-icon-bar--v {
		opacity: 0;
		transform: translate(-50%, -50%) rotate(0deg);
	}

	.faq-panel {
		display: grid;
		grid-template-rows: 0fr;
		opacity: 0;
		transition:
			grid-template-rows 540ms var(--ease-out-expo),
			opacity 340ms var(--ease-out-expo);
	}

	.faq-item.is-open .faq-panel {
		grid-template-rows: 1fr;
		opacity: 1;
	}

	.faq-panel-inner {
		min-height: 0;
		overflow: hidden;
	}

	.faq-answer {
		max-width: 48em;
		padding: 0 40px 22px 0;
		color: var(--text-secondary);
		font-family: var(--font-body);
		font-size: 15.5px;
		font-weight: 400;
		line-height: 1.7;
		letter-spacing: -0.008em;
		text-wrap: pretty;
	}

	@media (max-width: 30rem) {
		.faq-answer {
			padding-right: 12px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.faq-panel,
		.faq-icon-bar--v {
			transition-duration: 0.01ms !important;
		}
	}
</style>
