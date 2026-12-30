<script lang="ts">
	import { reveal } from '$lib/actions/reveal';
	import ActionLink from '$lib/components/ui/ActionLink.svelte';
	import Seo from '$lib/components/seo/Seo.svelte';
	import { experiencePage } from '$lib/content/experience';
	import {
		absoluteUrl,
		breadcrumbSchema,
		personSchema,
		site,
		webPageSchema,
		webSiteSchema
	} from '$lib/seo';

	const title = `Experience — ${site.name}, Full-Stack Developer`;
	const description =
		'Experience timeline of Bhavya Panchal — full-stack development with React, TypeScript, Express and PostgreSQL, plus frontend work at eQuest Solutions.';
	const path = '/experience';
	const keywords = [
		'Bhavya Panchal experience',
		'full-stack developer experience',
		'frontend developer experience',
		'eQuest Solutions',
		'React developer Ahmedabad',
		'TypeScript developer',
		'Express PostgreSQL'
	];

	const rolesId = `${absoluteUrl(path)}#roles`;

	const rolesSchema = {
		'@context': 'https://schema.org',
		'@type': 'ItemList',
		'@id': rolesId,
		name: `${site.name} — Experience`,
		itemListOrder: 'https://schema.org/ItemListOrderDescending',
		numberOfItems: experiencePage.roles.length,
		itemListElement: experiencePage.roles.map((role, index) => ({
			'@type': 'ListItem',
			position: index + 1,
			name: role.company ? `${role.role} at ${role.company}` : role.role,
			description: role.summary,
			item: {
				'@type': 'Occupation',
				name: role.role
			}
		}))
	};

	const pageSchema = {
		...webPageSchema({
			type: 'WebPage',
			name: title,
			description,
			path
		}),
		mainEntity: { '@id': rolesId }
	};

	let openRoles = $state<Record<string, boolean>>({
		[experiencePage.roles[0].id]: true
	});

	function toggleRole(id: string) {
		openRoles[id] = !openRoles[id];
	}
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
		rolesSchema,
		breadcrumbSchema([
			{ name: 'Home', path: '/' },
			{ name: 'Experience', path: '/experience' }
		])
	]}
/>

<section class="experience-page" aria-labelledby="experience-title">
	<div class="site-container experience-inner">
		<header class="experience-header">
			<h1
				id="experience-title"
				class="experience-heading type-display"
				use:reveal={{ y: 30, blur: 12 }}
			>
				{experiencePage.title}<span class="experience-period gradient-text" aria-hidden="true"
					>.</span
				>
			</h1>
		</header>

		<div class="experience-list">
			{#each experiencePage.roles as role, index (role.id)}
				{@const isOpen = Boolean(openRoles[role.id])}
				<article
					class="experience-item"
					class:is-open={isOpen}
					use:reveal={{ delay: 100 + index * 110, y: 28, blur: 8 }}
				>
					<div class="experience-row">
						<div class="experience-date">
							<p class="experience-date-text">{role.period}</p>
							<span class="experience-date-bar" aria-hidden="true"></span>
						</div>

						<div class="experience-main">
							<button
								type="button"
								class="experience-trigger"
								aria-expanded={isOpen}
								aria-controls={`experience-panel-${role.id}`}
								id={`experience-trigger-${role.id}`}
								onclick={() => toggleRole(role.id)}
							>
								<span class="experience-role-wrap">
									<span class="experience-role">{role.role}</span>
									{#if role.company}
										<span class="experience-company">{role.company}</span>
									{/if}
								</span>
								<span class="experience-icon" aria-hidden="true">
									<span class="experience-icon-bar"></span>
									<span class="experience-icon-bar experience-icon-bar--v"></span>
								</span>
							</button>

							<div
								id={`experience-panel-${role.id}`}
								class="experience-panel"
								role="region"
								aria-labelledby={`experience-trigger-${role.id}`}
								aria-hidden={!isOpen}
								inert={!isOpen}
							>
								<div class="experience-panel-inner">
									<div class="experience-panel-content">
										<p class="experience-summary">{role.summary}</p>

										<ul class="experience-contributions">
											{#each role.contributions as contribution (contribution)}
												<li>{contribution}</li>
											{/each}
										</ul>

										<p class="experience-stack">
											{#each role.stack as tech, techIndex (tech)}
												{#if techIndex > 0}
													<span class="experience-stack-sep" aria-hidden="true">/</span>
												{/if}
												<span>{tech}</span>
											{/each}
										</p>
									</div>
								</div>
							</div>
						</div>
					</div>
				</article>
			{/each}
		</div>

		<p class="experience-provisional type-label" use:reveal={{ y: 14, blur: 4 }}>
			{experiencePage.provisionalNote}
		</p>

		<div class="experience-after">
			<section
				class="experience-education"
				aria-labelledby="experience-education-title"
				use:reveal={{ y: 26, blur: 8 }}
			>
				<p class="experience-band-eyebrow type-label">
					<span class="gradient-text">{experiencePage.education.eyebrow}</span>
					<span class="accent-rule experience-band-rule" aria-hidden="true"></span>
				</p>

				<h2 id="experience-education-title" class="experience-band-title">
					{experiencePage.education.title}<span class="gradient-text" aria-hidden="true">.</span>
				</h2>

				<ul class="education-list">
					{#each experiencePage.education.entries as entry (entry.degree)}
						<li class="education-item">
							<h3 class="education-degree">{entry.degree}</h3>
							<p class="education-institution">{entry.institution}</p>
							{#if entry.location || entry.note}
								<p class="education-meta type-label">
									{[entry.location, entry.note].filter(Boolean).join(' \u00b7 ')}
								</p>
							{/if}
						</li>
					{/each}
				</ul>
			</section>

			<section
				class="experience-resume"
				aria-labelledby="experience-resume-title"
				use:reveal={{ delay: 120, y: 26, blur: 8 }}
			>
				<p class="experience-band-eyebrow type-label">
					<span class="gradient-text">{experiencePage.resume.eyebrow}</span>
					<span class="accent-rule experience-band-rule" aria-hidden="true"></span>
				</p>

				<h2 id="experience-resume-title" class="experience-band-title">
					{experiencePage.resume.title}<span class="gradient-text" aria-hidden="true">.</span>
				</h2>

				<p class="experience-resume-copy">{experiencePage.resume.copy}</p>

				<div class="experience-resume-action">
					<ActionLink
						href={experiencePage.resume.href}
						label={experiencePage.resume.label}
						icon="down"
						variant="secondary"
						download={experiencePage.resume.filename}
					/>
					<span class="experience-resume-meta type-label">{experiencePage.resume.meta}</span>
				</div>
			</section>
		</div>
	</div>
</section>

<style>
	.experience-page {
		padding-top: clamp(36px, 4.5vw, 64px);
		padding-bottom: clamp(72px, 8vw, 112px);
	}

	.experience-header {
		padding-bottom: clamp(18px, 2.4vw, 26px);
		border-bottom: 1px solid var(--border);
	}

	.experience-heading {
		color: var(--text);
	}

	.experience-period {
		display: inline-block;
	}

	.experience-item {
		border-bottom: 1px solid var(--border);
	}

	.experience-row {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 14px;
		padding-block: clamp(26px, 3.4vw, 42px);
	}

	.experience-date {
		padding-top: 8px;
	}

	.experience-date-text {
		color: var(--text);
		font-family: var(--font-mono);
		font-size: clamp(15px, 1.25vw, 17px);
		font-weight: 400;
		line-height: 1.5;
		letter-spacing: 0.02em;
		white-space: nowrap;
	}

	.experience-date-bar {
		display: block;
		width: clamp(126px, 12vw, 178px);
		height: 3px;
		margin-top: 14px;
		border-radius: 999px;
		background: var(--gradient-art);
	}

	.experience-main {
		min-width: 0;
	}

	.experience-trigger {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 20px;
		width: 100%;
		padding: 0;
		border: 0;
		background: none;
		color: inherit;
		text-align: left;
		cursor: pointer;
	}

	.experience-trigger:focus-visible {
		outline-offset: 5px;
		border-radius: 4px;
	}

	.experience-role-wrap {
		display: block;
		min-width: 0;
	}

	.experience-role {
		display: block;
		color: var(--text);
		font-family: var(--font-display);
		font-size: clamp(28px, 3.1vw, 44px);
		font-weight: 500;
		line-height: 1.08;
		letter-spacing: -0.045em;
		text-wrap: balance;
	}

	.experience-company {
		display: block;
		margin-top: 8px;
		color: var(--text-secondary);
		font-family: var(--font-body);
		font-size: clamp(17px, 1.5vw, 21px);
		font-weight: 400;
		line-height: 1.4;
		letter-spacing: -0.015em;
	}

	.experience-icon {
		position: relative;
		display: block;
		width: 28px;
		height: 28px;
		flex: none;
		margin-top: 8px;
		color: var(--text);
		transition: transform 520ms var(--ease-spring);
	}

	.experience-trigger:hover .experience-icon,
	.experience-trigger:focus-visible .experience-icon {
		transform: scale(1.08);
	}

	.experience-icon-bar {
		position: absolute;
		left: 50%;
		top: 50%;
		width: 21px;
		height: 1.75px;
		border-radius: 999px;
		background-color: currentColor;
		transform: translate(-50%, -50%);
	}

	.experience-icon-bar--v {
		transform: translate(-50%, -50%) rotate(90deg);
		transition:
			transform 520ms var(--ease-out-expo),
			opacity 280ms var(--ease-out-expo);
	}

	.experience-item.is-open .experience-icon-bar--v {
		opacity: 0;
		transform: translate(-50%, -50%) rotate(0deg);
	}

	.experience-panel {
		display: grid;
		grid-template-rows: 0fr;
		opacity: 0;
		transition:
			grid-template-rows 580ms var(--ease-out-expo),
			opacity 360ms var(--ease-out-expo);
	}

	.experience-item.is-open .experience-panel {
		grid-template-rows: 1fr;
		opacity: 1;
	}

	.experience-panel-inner {
		min-height: 0;
		overflow: hidden;
	}

	.experience-panel-content {
		padding-top: clamp(18px, 2vw, 24px);
	}

	.experience-summary {
		max-width: 58em;
		color: var(--text);
		font-family: var(--font-body);
		font-size: clamp(16px, 1.35vw, 19px);
		font-weight: 400;
		line-height: 1.58;
		letter-spacing: -0.01em;
		text-wrap: pretty;
	}

	.experience-contributions {
		display: flex;
		flex-direction: column;
		gap: 12px;
		margin-top: 20px;
	}

	.experience-contributions li {
		display: flex;
		align-items: flex-start;
		gap: 14px;
		color: var(--text-secondary);
		font-family: var(--font-body);
		font-size: clamp(15px, 1.25vw, 17px);
		line-height: 1.55;
		letter-spacing: -0.008em;
	}

	.experience-contributions li::before {
		content: '';
		width: 14px;
		height: 2px;
		flex: none;
		margin-top: 0.72em;
		border-radius: 999px;
		background: var(--gradient-art);
	}

	.experience-stack {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 6px 14px;
		margin-top: 24px;
		color: var(--text-secondary);
		font-family: var(--font-mono);
		font-size: 14px;
		font-weight: 400;
		line-height: 1.6;
		letter-spacing: 0.01em;
	}

	.experience-stack-sep {
		color: var(--text-muted);
	}

	.experience-provisional {
		margin-top: 20px;
		color: var(--text-muted);
		letter-spacing: 0.06em;
	}

	.experience-after {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: clamp(32px, 4.5vw, 56px);
		margin-top: clamp(48px, 6vw, 84px);
		padding-top: clamp(36px, 4.5vw, 56px);
		border-top: 1px solid var(--border);
	}

	.experience-band-eyebrow {
		display: flex;
		align-items: center;
		gap: 18px;
		text-transform: uppercase;
	}

	.experience-band-rule {
		width: 84px;
	}

	.experience-band-title {
		margin-top: 18px;
		color: var(--text);
		font-family: var(--font-display);
		font-size: clamp(32px, 3.4vw, 46px);
		font-weight: 500;
		line-height: 1.05;
		letter-spacing: -0.045em;
	}

	.education-list {
		margin-top: 24px;
		border-top: 1px solid var(--border);
	}

	.education-item {
		padding-top: 22px;
	}

	.education-degree {
		color: var(--text);
		font-family: var(--font-display);
		font-size: clamp(21px, 2vw, 26px);
		font-weight: 500;
		line-height: 1.2;
		letter-spacing: -0.035em;
	}

	.education-institution {
		margin-top: 6px;
		color: var(--text-secondary);
		font-family: var(--font-body);
		font-size: 16px;
		line-height: 1.55;
	}

	.education-meta {
		margin-top: 10px;
		color: var(--text-muted);
	}

	.experience-resume-copy {
		max-width: 34em;
		margin-top: 18px;
		color: var(--text-secondary);
		font-family: var(--font-body);
		font-size: 17px;
		line-height: 1.7;
		text-wrap: pretty;
	}

	.experience-resume-action {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 14px 18px;
		margin-top: 26px;
	}

	.experience-resume-meta {
		color: var(--text-muted);
	}

	@media (min-width: 48rem) {
		.experience-after {
			grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
			column-gap: clamp(32px, 4vw, 64px);
		}
	}

	@media (min-width: 64rem) {
		.experience-row {
			grid-template-columns: minmax(180px, 0.44fr) minmax(0, 1.56fr);
			column-gap: clamp(28px, 4vw, 56px);
			align-items: start;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.experience-panel,
		.experience-icon-bar--v {
			transition-duration: 0.01ms !important;
		}
	}
</style>
