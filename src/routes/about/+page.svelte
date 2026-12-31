<script lang="ts">
	import Gamepad2 from '@lucide/svelte/icons/gamepad-2';
	import Mountain from '@lucide/svelte/icons/mountain';
	import { reveal } from '$lib/actions/reveal';
	import ActionLink from '$lib/components/ui/ActionLink.svelte';
	import Seo from '$lib/components/seo/Seo.svelte';
	import SignatureLogo from '$lib/components/ui/SignatureLogo.svelte';
	import { aboutPage } from '$lib/content/about';
	import {
		PERSON_ID,
		breadcrumbSchema,
		personSchema,
		site,
		webPageSchema,
		webSiteSchema
	} from '$lib/seo';

	const title = `About — ${site.name}, Full-Stack Developer in Ahmedabad`;
	const description =
		'Meet Bhavya Panchal — a full-stack developer in Ahmedabad, India working with React, TypeScript, Node.js and PostgreSQL across interfaces, APIs and databases.';
	const path = '/about';
	const keywords = [
		'About Bhavya Panchal',
		'Bhavya Panchal developer',
		'full stack developer Ahmedabad',
		'React developer Ahmedabad',
		'frontend developer Ahmedabad',
		'TypeScript developer India',
		'SvelteKit developer India',
		'Node.js developer',
		'APIs and databases',
		'web developer portfolio'
	];

	const pageSchema = {
		...webPageSchema({
			type: 'AboutPage',
			name: title,
			description,
			path
		}),
		mainEntity: { '@id': PERSON_ID },
		about: { '@id': PERSON_ID }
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
		pageSchema,
		breadcrumbSchema([
			{ name: 'Home', path: '/' },
			{ name: 'About', path: '/about' }
		])
	]}
/>

<section class="about-hero" aria-labelledby="about-title">
	<div class="site-container">
		<div class="about-grid">
			<div class="about-copy">
				<p class="about-eyebrow type-label" use:reveal={{ y: 14, blur: 4 }}>
					<span class="gradient-text">{aboutPage.eyebrow}</span>
					<span class="accent-rule about-eyebrow-rule" aria-hidden="true"></span>
				</p>

				<h1
					id="about-title"
					class="about-title type-display"
					use:reveal={{ delay: 60, y: 30, blur: 12 }}
				>
					{aboutPage.titleLead} <span class="gradient-text">{aboutPage.titleHighlight}</span>.
				</h1>

				<div class="about-lead">
					{#each aboutPage.paragraphs as paragraph, index (index)}
						<p use:reveal={{ delay: 140 + index * 90, y: 22, blur: 6 }}>{paragraph}</p>
					{/each}
				</div>

				<div class="about-signature" use:reveal={{ delay: 360, y: 16, blur: 4 }}>
					<SignatureLogo className="about-signature-svg" />
				</div>
			</div>

			<div class="about-visual" use:reveal={{ delay: 200, y: 26, scale: 0.98, blur: 10 }}>
				<div
					class="about-illustration"
					role="img"
					aria-label="Line illustration of a laptop showing code, a mountain range with pine trees and a sun, and a game controller connected by a cable."
				>
					<span class="about-illustration-layer about-illustration-lines" aria-hidden="true"></span>
					<span class="about-illustration-layer about-illustration-sun" aria-hidden="true"></span>
				</div>
			</div>
		</div>

		<div class="about-cta-row" use:reveal={{ delay: 420, y: 20, blur: 6 }}>
			<ActionLink
				href={aboutPage.approachCta.href}
				label={aboutPage.approachCta.label}
				icon="down"
				variant="secondary"
			/>
		</div>
	</div>
</section>

<section class="about-approach" id="approach" aria-labelledby="approach-title">
	<div class="site-container about-approach-inner">
		<div class="approach-intro">
			<p class="approach-eyebrow type-label" use:reveal={{ y: 14, blur: 4 }}>
				<span class="gradient-text">{aboutPage.approach.eyebrow}</span>
				<span class="accent-rule approach-eyebrow-rule" aria-hidden="true"></span>
			</p>

			<h2 id="approach-title" class="approach-title" use:reveal={{ delay: 60, y: 26, blur: 8 }}>
				{aboutPage.approach.title}<span class="gradient-text" aria-hidden="true">.</span>
			</h2>

			<p class="approach-intro-copy" use:reveal={{ delay: 130, y: 22, blur: 6 }}>
				{aboutPage.approach.intro}
			</p>
		</div>

		<ul class="approach-list">
			{#each aboutPage.approach.principles as principle, index (principle.number)}
				<li class="approach-item" use:reveal={{ delay: 120 + index * 100, y: 26, blur: 7 }}>
					<span class="approach-number type-label">{principle.number}</span>
					<div>
						<h3 class="approach-item-title">{principle.title}</h3>
						<p class="approach-item-copy">{principle.description}</p>
					</div>
				</li>
			{/each}
		</ul>
	</div>
</section>

<section class="about-expertise" id="expertise" aria-labelledby="expertise-title">
	<div class="site-container about-band">
		<div class="about-two-col">
			<div class="band-intro">
				<p class="band-eyebrow type-label" use:reveal={{ y: 14, blur: 4 }}>
					<span class="gradient-text">{aboutPage.expertise.eyebrow}</span>
					<span class="accent-rule band-eyebrow-rule" aria-hidden="true"></span>
				</p>

				<h2 id="expertise-title" class="band-title" use:reveal={{ delay: 60, y: 26, blur: 8 }}>
					{aboutPage.expertise.title}<span class="gradient-text" aria-hidden="true">.</span>
				</h2>

				<p class="band-intro-copy" use:reveal={{ delay: 130, y: 22, blur: 6 }}>
					{aboutPage.expertise.intro}
				</p>

				<div class="band-cta" use:reveal={{ delay: 200, y: 20, blur: 6 }}>
					<ActionLink
						href={aboutPage.expertise.cta.href}
						label={aboutPage.expertise.cta.label}
						icon="up-right"
						variant="secondary"
					/>
				</div>
			</div>

			<ul class="expertise-list">
				{#each aboutPage.expertise.groups as group, index (group.label)}
					<li class="expertise-row" use:reveal={{ delay: 120 + index * 100, y: 24, blur: 6 }}>
						<h3 class="expertise-label">{group.label}</h3>
						<ul class="expertise-tags" aria-label={`${group.label} tools`}>
							{#each group.items as item (item)}
								<li>{item}</li>
							{/each}
						</ul>
					</li>
				{/each}
			</ul>
		</div>
	</div>
</section>

<section class="about-beyond" id="beyond" aria-labelledby="beyond-title">
	<div class="site-container about-band">
		<div class="about-two-col">
			<div class="band-intro">
				<p class="band-eyebrow type-label" use:reveal={{ y: 14, blur: 4 }}>
					<span class="gradient-text">{aboutPage.beyond.eyebrow}</span>
					<span class="accent-rule band-eyebrow-rule" aria-hidden="true"></span>
				</p>

				<h2 id="beyond-title" class="band-title" use:reveal={{ delay: 60, y: 26, blur: 8 }}>
					{aboutPage.beyond.title}<span class="gradient-text" aria-hidden="true">.</span>
				</h2>

				<p class="band-intro-copy" use:reveal={{ delay: 130, y: 22, blur: 6 }}>
					{aboutPage.beyond.intro}
				</p>
			</div>

			<ul class="beyond-grid">
				{#each aboutPage.beyond.items as item, index (item.id)}
					<li class="beyond-card" use:reveal={{ delay: 120 + index * 110, y: 26, blur: 7 }}>
						<div class="beyond-card-top">
							<span class="beyond-icon" aria-hidden="true">
								{#if item.id === 'games'}
									<Gamepad2 size={20} strokeWidth={1.7} />
								{:else}
									<Mountain size={20} strokeWidth={1.7} />
								{/if}
							</span>
							<span class="beyond-number type-label">{item.number}</span>
						</div>
						<h3 class="beyond-title">{item.title}</h3>
						<p class="beyond-copy">{item.description}</p>
					</li>
				{/each}
			</ul>
		</div>
	</div>
</section>

<style>
	.about-hero {
		padding-top: clamp(40px, 5.5vw, 88px);
	}

	.about-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: clamp(36px, 5vw, 56px);
		align-items: center;
	}

	.about-copy {
		min-width: 0;
		max-width: 680px;
	}

	.about-eyebrow,
	.approach-eyebrow,
	.band-eyebrow {
		display: flex;
		align-items: center;
		gap: 18px;
		text-transform: uppercase;
	}

	.about-eyebrow .accent-rule,
	.approach-eyebrow .accent-rule,
	.band-eyebrow .accent-rule {
		width: 84px;
		transform-origin: left center;
		transition: transform 1050ms var(--ease-out-expo) 260ms;
	}

	:global(.about-eyebrow.reveal:not(.is-revealed)) .accent-rule,
	:global(.approach-eyebrow.reveal:not(.is-revealed)) .accent-rule,
	:global(.band-eyebrow.reveal:not(.is-revealed)) .accent-rule {
		transform: scaleX(0);
	}

	.about-title {
		margin-top: clamp(18px, 2.4vw, 28px);
		color: var(--text);
	}

	.about-lead {
		display: flex;
		flex-direction: column;
		gap: 22px;
		max-width: 34em;
		margin-top: clamp(20px, 2.6vw, 30px);
	}

	.about-lead p {
		color: var(--text);
		font-family: var(--font-body);
		font-size: clamp(18px, 1.6vw, 22px);
		font-weight: 400;
		line-height: 1.58;
		letter-spacing: -0.012em;
		text-wrap: pretty;
	}

	.about-signature {
		margin-top: clamp(22px, 3vw, 34px);
		color: var(--text);
	}

	.about-signature :global(.about-signature-svg) {
		width: clamp(160px, 16vw, 212px);
		height: auto;
	}

	.about-visual {
		width: 100%;
		max-width: 720px;
		justify-self: center;
	}

	.about-illustration {
		position: relative;
		width: 100%;
		aspect-ratio: 835 / 625;
	}

	.about-illustration-layer {
		position: absolute;
		inset: 0;
		-webkit-mask-repeat: no-repeat;
		mask-repeat: no-repeat;
		-webkit-mask-position: center;
		mask-position: center;
		-webkit-mask-size: contain;
		mask-size: contain;
	}

	.about-illustration-lines {
		background-color: var(--text);
		-webkit-mask-image: url('/artwork/about-lines.png');
		mask-image: url('/artwork/about-lines.png');
	}

	.about-illustration-sun {
		background-image: linear-gradient(135deg, var(--p2), var(--p3));
		-webkit-mask-image: url('/artwork/about-sun.png');
		mask-image: url('/artwork/about-sun.png');
	}

	.about-cta-row {
		display: flex;
		align-items: center;
		margin-top: clamp(36px, 5vw, 64px);
		padding-top: clamp(20px, 2.5vw, 28px);
		padding-bottom: clamp(8px, 1.5vw, 16px);
		border-top: 1px solid var(--border);
	}

	.about-approach {
		padding-block: clamp(36px, 5vw, 64px) clamp(48px, 5.5vw, 80px);
	}

	.about-band {
		padding-top: clamp(44px, 5.5vw, 76px);
		padding-bottom: clamp(48px, 6vw, 80px);
		border-top: 1px solid var(--border);
	}

	.about-beyond .about-band {
		padding-bottom: clamp(72px, 8vw, 112px);
	}

	.about-approach-inner,
	.about-two-col {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: clamp(32px, 4.5vw, 64px);
		align-items: start;
	}

	.approach-intro,
	.band-intro {
		max-width: 34em;
	}

	.approach-title,
	.band-title {
		margin-top: 18px;
		color: var(--text);
		font-family: var(--font-display);
		font-size: clamp(34px, 3.8vw, 52px);
		font-weight: 500;
		line-height: 1.05;
		letter-spacing: -0.045em;
	}

	.approach-intro-copy,
	.band-intro-copy {
		margin-top: 18px;
		color: var(--text-secondary);
		font-family: var(--font-body);
		font-size: 17px;
		line-height: 1.7;
		text-wrap: pretty;
	}

	.band-cta {
		margin-top: 24px;
	}

	.approach-list {
		border-top: 1px solid var(--border);
	}

	.approach-item {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr);
		gap: clamp(16px, 2.4vw, 28px);
		align-items: start;
		padding-block: clamp(22px, 2.8vw, 30px);
		border-bottom: 1px solid var(--border);
	}

	.approach-number {
		padding-top: 4px;
		color: var(--text-muted);
	}

	.approach-item-title {
		color: var(--text);
		font-family: var(--font-display);
		font-size: clamp(20px, 1.8vw, 24px);
		font-weight: 500;
		line-height: 1.2;
		letter-spacing: -0.03em;
	}

	.approach-item-copy {
		max-width: 42em;
		margin-top: 8px;
		color: var(--text-secondary);
		font-family: var(--font-body);
		font-size: 16px;
		line-height: 1.7;
		text-wrap: pretty;
	}

	.expertise-list {
		border-top: 1px solid var(--border);
	}

	.expertise-row {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 12px 24px;
		padding-block: clamp(20px, 2.6vw, 26px);
		border-bottom: 1px solid var(--border);
	}

	.expertise-label {
		color: var(--text);
		font-family: var(--font-display);
		font-size: clamp(19px, 1.8vw, 23px);
		font-weight: 500;
		line-height: 1.25;
		letter-spacing: -0.03em;
	}

	.expertise-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
	}

	.expertise-tags li {
		padding: 6px 12px;
		border: 1px solid var(--border);
		border-radius: 999px;
		background-color: color-mix(in srgb, var(--surface) 55%, transparent);
		color: var(--text-secondary);
		font-family: var(--font-mono);
		font-size: 12px;
		font-weight: 400;
		line-height: 1.4;
		letter-spacing: 0;
		white-space: nowrap;
	}

	.beyond-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 16px;
		align-items: stretch;
	}

	.beyond-card {
		display: flex;
		flex-direction: column;
		gap: 12px;
		padding: clamp(20px, 2.4vw, 26px);
		border: 1px solid var(--border);
		border-radius: 16px;
		background-color: color-mix(in srgb, var(--surface) 62%, transparent);
		transition: border-color 400ms var(--ease-out-expo);
	}

	.beyond-card:hover {
		border-color: color-mix(in srgb, var(--text) 28%, var(--border));
	}

	.beyond-card-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.beyond-icon {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 42px;
		height: 42px;
		border: 1px solid var(--border);
		border-radius: 999px;
		background-color: color-mix(in srgb, var(--canvas) 60%, transparent);
		color: var(--text);
	}

	.beyond-number {
		color: var(--text-muted);
	}

	.beyond-title {
		margin-top: 6px;
		color: var(--text);
		font-family: var(--font-display);
		font-size: clamp(21px, 1.9vw, 25px);
		font-weight: 500;
		line-height: 1.2;
		letter-spacing: -0.035em;
	}

	.beyond-copy {
		color: var(--text-secondary);
		font-family: var(--font-body);
		font-size: 15.5px;
		line-height: 1.7;
		text-wrap: pretty;
	}

	@media (min-width: 48rem) {
		.expertise-row {
			grid-template-columns: minmax(150px, 0.55fr) minmax(0, 1.45fr);
			align-items: start;
		}

		.beyond-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 20px;
		}
	}

	@media (min-width: 64rem) {
		.about-grid {
			grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
			column-gap: clamp(36px, 4vw, 64px);
		}

		.about-visual {
			max-width: none;
			justify-self: end;
		}

		.about-approach-inner,
		.about-two-col {
			grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
			column-gap: clamp(40px, 5vw, 80px);
		}
	}
</style>
