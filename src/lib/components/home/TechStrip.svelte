<script lang="ts">
	import { technologyMarks } from '$lib/content/technologies';
</script>

<div class="tech-marquee">
	<ul class="tech-track tech-strip" aria-label="Technologies I work with">
		{#each technologyMarks as technology, index (technology.id)}
			<li class="tech-item" style={`--i:${index}`}>
				<svg class="tech-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
					<path d={technology.path} fill="currentColor"></path>
				</svg>
				<span class="tech-label">{technology.label}</span>
			</li>
		{/each}
	</ul>

	<ul class="tech-track tech-track--clone tech-strip" aria-hidden="true">
		{#each technologyMarks as technology, index (technology.id)}
			<li class="tech-item" style={`--i:${index}`}>
				<svg class="tech-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
					<path d={technology.path} fill="currentColor"></path>
				</svg>
				<span class="tech-label">{technology.label}</span>
			</li>
		{/each}
	</ul>
</div>

<style>
	.tech-marquee {
		position: relative;
		display: flex;
		overflow: hidden;
		border-top: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
		padding-block: 12px;
		-webkit-mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
		mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
	}

	.tech-track {
		display: flex;
		flex: none;
		align-items: center;
		gap: 30px;
		min-width: max-content;
		padding-right: 30px;
	}

	:global(html:not([data-intro])) .tech-track {
		animation: bp-marquee 28s linear infinite;
	}

	.tech-marquee:hover .tech-track {
		animation-play-state: paused;
	}

	.tech-item {
		--intro-y: 12px;
		--intro-blur: 4px;
		display: inline-flex;
		align-items: center;
		gap: 8px;
		min-width: 0;
		opacity: 0;
	}

	:global(html:not([data-intro])) .tech-item {
		animation: bp-fade 820ms var(--ease-out-expo) calc(740ms + var(--i) * 55ms) both;
	}

	.tech-icon {
		width: 20px;
		height: 20px;
		flex: none;
		color: var(--text);
	}

	.tech-label {
		max-width: 100%;
		color: var(--text-secondary);
		font-family: var(--font-body);
		font-size: 12px;
		font-weight: 400;
		line-height: 1.5;
		letter-spacing: 0;
		white-space: nowrap;
	}

	@media (min-width: 48rem) {
		.tech-marquee {
			display: block;
			overflow: visible;
			border-bottom: 0;
			padding-block: 20px 12px;
			-webkit-mask-image: none;
			mask-image: none;
		}

		.tech-track {
			display: grid;
			grid-template-columns: repeat(6, minmax(0, 1fr));
			gap: 0;
			width: 100%;
			min-width: 0;
			padding: 0;
			animation: none !important;
			transform: none !important;
		}

		.tech-track--clone {
			display: none;
		}

		.tech-item {
			flex-direction: column;
			justify-content: center;
			gap: 9px;
			padding: 8px 12px;
			text-align: center;
		}

		.tech-item + .tech-item {
			border-left: 1px solid var(--border);
		}

		.tech-icon {
			width: 26px;
			height: 26px;
		}

		.tech-label {
			font-size: 13px;
		}
	}

	@media (max-width: 47.999rem) and (prefers-reduced-motion: reduce) {
		.tech-marquee {
			display: block;
			padding-block: 12px 6px;
		}

		.tech-track {
			display: grid;
			grid-template-columns: repeat(3, minmax(0, 1fr));
			gap: 10px 6px;
			width: 100%;
			min-width: 0;
			padding-right: 0;
		}

		.tech-track--clone {
			display: none;
		}

		.tech-item {
			flex-direction: column;
			justify-content: center;
			gap: 8px;
			padding: 8px 6px;
			text-align: center;
			opacity: 1;
		}

		.tech-icon {
			width: 24px;
			height: 24px;
		}
	}
</style>
