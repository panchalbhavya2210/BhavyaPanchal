<script lang="ts">
	import Seo from '$lib/components/seo/Seo.svelte';
	import Breadcrumbs from '$lib/components/resource/Breadcrumbs.svelte';
	import { profile } from '$lib/content/profile';
	import { experiencePage } from '$lib/content/experience';
	import { aboutPage } from '$lib/content/about';
	import { workPage } from '$lib/content/work';
	import {
		absoluteUrl,
		breadcrumbSchema,
		personSchema,
		site,
		webPageSchema,
		webSiteSchema
	} from '$lib/seo';
	import { trackEvent } from '$lib/analytics';

	const title = `Résumé — Bhavya Panchal, Full-Stack Developer | ${site.name}`;
	const description =
		'Accessible HTML résumé for Bhavya Panchal: professional summary, technical skills, experience, education and selected projects.';
	const path = '/resume';
	const summary =
		'Full-stack developer based in Ahmedabad, India. I work across React, TypeScript, Node.js and PostgreSQL, from interfaces and APIs to database design, and build offline-first mobile apps with React Native, Expo and SQLite.';

	const schemas = [
		personSchema(),
		webSiteSchema(),
		webPageSchema({
			type: 'ProfilePage',
			name: title,
			description,
			path,
			image: absoluteUrl('/og/pages/resume.png')
		}),
		breadcrumbSchema([
			{ name: 'Home', path: '/' },
			{ name: 'Résumé', path: '/resume' }
		])
	];
</script>

<Seo
	{title}
	{description}
	{path}
	keywords={[
		'Bhavya Panchal resume',
		'full-stack developer resume',
		'React developer Ahmedabad',
		'TypeScript developer',
		'Bhavya Panchal CV'
	]}
	image={{ src: '/og/pages/resume.png', width: 1200, height: 630, alt: `Résumé — ${profile.name}` }}
	{schemas}
/>

<section class="resource-page resume-page">
	<div class="site-container resume-shell">
		<div class="resume-top no-print">
			<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Résumé' }]} />
			<div class="tool-row">
				<a
					class="tool-btn tool-btn--primary"
					href={experiencePage.resume.href}
					download={experiencePage.resume.filename}
					onclick={() => trackEvent('resume_download', { placement: 'resume_page' })}
					>Download PDF résumé</a
				>
				<a class="tool-btn" href="/contact">Contact</a>
			</div>
		</div>

		<article class="resume-document">
			<header class="resume-header">
				<div>
					<h1 class="resume-name">{profile.name}</h1>
					<p class="resume-role">{profile.role}</p>
				</div>
				<ul class="resume-contact" aria-label="Contact and profiles">
					<li>{profile.location.display}</li>
					<li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
					<li><a href={profile.url}>{profile.url.replace(/^https?:\/\//, '')}</a></li>
					<li><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
					<li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
				</ul>
			</header>

			<section class="resume-section" aria-labelledby="resume-summary">
				<h2 id="resume-summary">Professional summary</h2>
				<p>{summary}</p>
			</section>

			<section class="resume-section" aria-labelledby="resume-skills">
				<h2 id="resume-skills">Technical skills</h2>
				<dl class="resume-skills">
					{#each aboutPage.expertise.groups as group (group.label)}
						<div>
							<dt>{group.label}</dt>
							<dd>{group.items.join(', ')}</dd>
						</div>
					{/each}
				</dl>
			</section>

			<section class="resume-section" aria-labelledby="resume-experience">
				<h2 id="resume-experience">Experience</h2>
				{#each experiencePage.roles as role (role.id)}
					<div class="resume-entry">
						<div class="resume-entry-head">
							<div>
								<h3>
									{role.role}{#if role.company}
										· {role.company}{/if}
								</h3>
								<p class="resume-period">{role.period}</p>
							</div>
						</div>
						<p>{role.summary}</p>
						<ul>
							{#each role.contributions as item (item)}<li>{item}</li>{/each}
						</ul>
						<p class="resume-stack"><strong>Stack:</strong> {role.stack.join(' · ')}</p>
					</div>
				{/each}
			</section>

			<section class="resume-section" aria-labelledby="resume-projects">
				<h2 id="resume-projects">Selected projects</h2>
				<ul class="resume-projects">
					{#each workPage.projects as project (project.slug)}
						<li>
							<a href={project.href}><strong>{project.title}</strong></a> — {project.caption}
						</li>
					{/each}
				</ul>
			</section>

			<section class="resume-section" aria-labelledby="resume-education">
				<h2 id="resume-education">Education</h2>
				{#each experiencePage.education.entries as entry (entry.degree)}
					<div class="resume-entry">
						<h3>{entry.degree}</h3>
						<p>
							{entry.institution}{#if entry.note}
								· {entry.note}{/if}
						</p>
					</div>
				{/each}
			</section>

			<section class="resume-section" aria-labelledby="resume-links">
				<h2 id="resume-links">Profiles</h2>
				<ul class="resume-projects">
					<li>
						<a href={profile.github} target="_blank" rel="noopener noreferrer"
							>github.com/panchalbhavya2210</a
						>
					</li>
					<li>
						<a href={profile.linkedin} target="_blank" rel="noopener noreferrer"
							>linkedin.com/in/bhavyapanchal</a
						>
					</li>
				</ul>
			</section>
		</article>
	</div>
</section>

<style>
	.resume-shell {
		max-width: calc(900px + 2 * var(--gutter));
	}
	.resume-top {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		margin-bottom: 22px;
	}
	.resume-top :global(.resource-breadcrumbs) {
		margin-bottom: 0;
	}
	.resume-document {
		padding: clamp(24px, 4vw, 48px);
		border: 1px solid var(--border);
		border-radius: 14px;
		background: var(--canvas);
	}
	.resume-header {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 16px 32px;
		padding-bottom: 22px;
		border-bottom: 1px solid var(--border);
	}
	.resume-name {
		color: var(--text);
		font-family: var(--font-display);
		font-size: clamp(32px, 5vw, 48px);
		font-weight: 500;
		line-height: 1;
		letter-spacing: -0.05em;
	}
	.resume-role {
		margin-top: 6px;
		color: var(--text-secondary);
		font-family: var(--font-mono);
		font-size: 12px;
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}
	.resume-contact {
		display: flex;
		flex-direction: column;
		gap: 3px;
		color: var(--text-secondary);
		font-family: var(--font-mono);
		font-size: 12px;
		line-height: 1.5;
	}
	.resume-contact a,
	.resume-projects a {
		color: var(--text);
		text-decoration: underline;
		text-decoration-color: var(--border-interactive);
		text-underline-offset: 3px;
	}
	.resume-section {
		margin-top: 26px;
	}
	.resume-section h2 {
		margin-bottom: 12px;
		color: var(--text);
		font-family: var(--font-mono);
		font-size: 11px;
		font-weight: 500;
		letter-spacing: 0.1em;
		text-transform: uppercase;
	}
	.resume-section p,
	.resume-section li,
	.resume-section dd {
		color: var(--text-secondary);
		font-size: 14px;
		line-height: 1.65;
	}
	.resume-section ul {
		display: flex;
		flex-direction: column;
		gap: 6px;
		margin-top: 10px;
		padding-left: 1.15em;
		list-style: disc;
	}
	.resume-skills {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	.resume-skills > div {
		display: grid;
		grid-template-columns: minmax(110px, 0.28fr) minmax(0, 1fr);
		gap: 14px;
	}
	.resume-skills dt {
		color: var(--text);
		font-family: var(--font-mono);
		font-size: 11px;
		letter-spacing: 0.02em;
		text-transform: uppercase;
	}
	.resume-entry + .resume-entry {
		margin-top: 20px;
	}
	.resume-entry h3 {
		color: var(--text);
		font-family: var(--font-display);
		font-size: 20px;
		font-weight: 500;
		line-height: 1.2;
		letter-spacing: -0.025em;
	}
	.resume-period {
		margin-top: 4px;
		color: var(--text-muted) !important;
		font-family: var(--font-mono);
		font-size: 11.5px !important;
	}
	.resume-entry > p:not(.resume-period) {
		margin-top: 8px;
	}
	.resume-stack {
		margin-top: 10px;
		font-family: var(--font-mono);
		font-size: 11.5px !important;
	}
	.resume-projects {
		display: flex;
		flex-direction: column;
		gap: 6px;
	}
	@media print {
		:global(.site-header),
		:global(.skip-link),
		:global(.contact-footer),
		:global(.site-footer-directory),
		.no-print {
			display: none !important;
		}
		:global(body) {
			background: #fff !important;
			color: #000 !important;
		}
		:global(main) {
			padding: 0 !important;
		}
		.resume-page {
			padding: 0 !important;
		}
		.resume-shell {
			max-width: none !important;
			padding: 0 !important;
		}
		.resume-document {
			padding: 0;
			border: 0;
			border-radius: 0;
		}
		.resume-section {
			margin-top: 18px;
		}
		.resume-section p,
		.resume-section li,
		.resume-section dd {
			color: #000 !important;
			font-size: 11pt;
		}
		a {
			color: #000 !important;
			text-decoration: none !important;
		}
		.resume-name {
			color: #000 !important;
		}
	}
</style>
