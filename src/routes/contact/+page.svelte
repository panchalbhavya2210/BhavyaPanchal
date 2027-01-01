<script lang="ts">
	import { onMount } from 'svelte';
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import Check from '@lucide/svelte/icons/check';
	import Copy from '@lucide/svelte/icons/copy';
	import { reveal } from '$lib/actions/reveal';
	import AhmedabadMap from '$lib/components/contact/AhmedabadMap.svelte';
	import ContactFaq from '$lib/components/contact/ContactFaq.svelte';
	import ContactForm from '$lib/components/contact/ContactForm.svelte';
	import Seo from '$lib/components/seo/Seo.svelte';
	import SiteFooterDirectory from '$lib/components/layout/SiteFooterDirectory.svelte';
	import { contactPage } from '$lib/content/contact';
	import { profile } from '$lib/content/profile';
	import {
		absoluteUrl,
		breadcrumbSchema,
		personSchema,
		site,
		webPageSchema,
		webSiteSchema
	} from '$lib/seo';

	const title = `Contact — Let’s Talk | ${site.name}`;
	const description =
		'Contact Bhavya Panchal — full-stack developer in Ahmedabad, India. Send a message about a job opportunity, freelance work, collaboration, or just to say hi.';
	const path = '/contact';
	const keywords = [
		'Contact Bhavya Panchal',
		'hire full-stack developer',
		'freelance developer Ahmedabad',
		'web developer contact',
		'React developer India',
		'SvelteKit developer',
		'job opportunity',
		'freelance projects'
	];

	const gradientId = $props.id();
	const glowFilterId = `${gradientId}-glow`;

	const contactPointId = `${absoluteUrl(path)}#contact`;
	const faqId = `${absoluteUrl(path)}#faq`;

	const pageSchema = {
		...webPageSchema({
			type: 'ContactPage',
			name: title,
			description,
			path
		}),
		mainEntity: { '@id': contactPointId },
		hasPart: { '@id': faqId }
	};

	const contactPointSchema = {
		'@context': 'https://schema.org',
		'@type': 'ContactPoint',
		'@id': contactPointId,
		contactType: 'Professional inquiries',
		email: profile.email,
		url: absoluteUrl(path),
		availableLanguage: ['English', 'Hindi', 'Gujarati'],
		areaServed: { '@type': 'Country', name: 'India' }
	};

	const faqSchema = {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		'@id': faqId,
		mainEntity: contactPage.faq.items.map((item) => ({
			'@type': 'Question',
			name: item.question,
			acceptedAnswer: {
				'@type': 'Answer',
				text: item.answer
			}
		}))
	};

	let copied = $state(false);
	let copyTimer = 0;
	let timeLabel = $state('');
	let timeTimer = 0;

	async function copyEmail() {
		let success = false;
		try {
			if (navigator.clipboard?.writeText) {
				await navigator.clipboard.writeText(profile.email);
				success = true;
			}
		} catch {
			success = false;
		}

		if (!success) {
			const field = document.createElement('textarea');
			field.value = profile.email;
			field.setAttribute('readonly', '');
			field.style.position = 'fixed';
			field.style.opacity = '0';
			document.body.appendChild(field);
			field.select();
			try {
				success = document.execCommand('copy');
			} catch {
				success = false;
			}
			document.body.removeChild(field);
		}

		if (!success) return;
		copied = true;
		window.clearTimeout(copyTimer);
		copyTimer = window.setTimeout(() => {
			copied = false;
		}, 2000);
	}

	function updateLocalTime() {
		const parts = new Intl.DateTimeFormat('en-IN', {
			timeZone: 'Asia/Kolkata',
			hour: 'numeric',
			minute: '2-digit',
			hour12: true
		}).formatToParts(new Date());
		const hour = parts.find((part) => part.type === 'hour')?.value ?? '';
		const minute = parts.find((part) => part.type === 'minute')?.value ?? '';
		const period = parts.find((part) => part.type === 'dayPeriod')?.value ?? '';
		if (hour && minute) {
			timeLabel = `${hour}:${minute} ${period.toUpperCase()}`.trim();
		}
	}

	onMount(() => {
		updateLocalTime();
		timeTimer = window.setInterval(updateLocalTime, 30_000);
		return () => {
			window.clearInterval(timeTimer);
			window.clearTimeout(copyTimer);
		};
	});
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
		contactPointSchema,
		faqSchema,
		breadcrumbSchema([
			{ name: 'Home', path: '/' },
			{ name: 'Contact', path: '/contact' }
		])
	]}
/>

<div class="contact-page">
	<section class="contact-hero" aria-labelledby="contact-title">
		<div class="site-container contact-hero-grid">
			<div class="contact-hero-copy">
				<div class="contact-eyebrow" use:reveal={{ y: 14, blur: 4 }}>
					<span class="contact-kicker type-label">{contactPage.eyebrow}</span>
					<span class="contact-rule" aria-hidden="true"></span>
				</div>

				<h1
					id="contact-title"
					class="contact-title type-display"
					use:reveal={{ delay: 60, y: 30, blur: 12 }}
				>
					{contactPage.titleLead} <span class="gradient-text">{contactPage.titleHighlight}</span>.
				</h1>

				<p class="contact-lead" use:reveal={{ delay: 140, y: 22, blur: 6 }}>
					{contactPage.lead}
				</p>

				<ul
					class="contact-direct"
					aria-label="Direct contact and social links"
					use:reveal={{ delay: 200, y: 20, blur: 6 }}
				>
					{#each contactPage.directLinks as link (link.label)}
						<li>
							<a
								href={link.href}
								target={link.external ? '_blank' : undefined}
								rel={link.external ? 'noopener noreferrer' : undefined}
							>
								{link.label}
								<ArrowUpRight size={18} strokeWidth={1.7} aria-hidden="true" />
								{#if link.external}
									<span class="visually-hidden">(opens in a new tab)</span>
								{/if}
							</a>
						</li>
					{/each}
				</ul>

				<div class="contact-copy-email" use:reveal={{ delay: 250, y: 16, blur: 4 }}>
					<span class="contact-copy-address">{profile.email}</span>
					<button
						type="button"
						class="contact-copy-btn"
						class:is-copied={copied}
						aria-label={copied ? 'Email address copied' : `Copy email address ${profile.email}`}
						onclick={copyEmail}
					>
						{#if copied}
							<Check size={13} strokeWidth={2} aria-hidden="true" />
						{:else}
							<Copy size={13} strokeWidth={1.8} aria-hidden="true" />
						{/if}
						<span>{copied ? 'Copied' : 'Copy'}</span>
					</button>
					<span class="visually-hidden" role="status" aria-live="polite">
						{copied ? 'Email address copied to clipboard' : ''}
					</span>
				</div>

				<div class="contact-meta" use:reveal={{ delay: 300, y: 16, blur: 4 }}>
					<span class="contact-available">
						<span class="contact-available-dot" aria-hidden="true"></span>
						{contactPage.availability}
					</span>
					<span class="contact-meta-sep" aria-hidden="true">·</span>
					<span>
						{timeLabel
							? `${timeLabel} ${contactPage.location.timezoneShort}`
							: `${contactPage.location.timezoneShort} (${contactPage.location.timezone})`}
					</span>
				</div>

				<div class="contact-swoosh" aria-hidden="true" use:reveal={{ y: 0, blur: 0, delay: 220 }}>
					<svg viewBox="0 0 620 180" fill="none" focusable="false">
						<defs>
							<linearGradient
								id={gradientId}
								x1="0"
								y1="0"
								x2="620"
								y2="0"
								gradientUnits="userSpaceOnUse"
							>
								<stop
									offset="0"
									class="contact-swoosh-stop contact-swoosh-stop--1"
									stop-opacity="0"
								/>
								<stop
									offset="0.22"
									class="contact-swoosh-stop contact-swoosh-stop--1"
									stop-opacity="0.8"
								/>
								<stop
									offset="0.55"
									class="contact-swoosh-stop contact-swoosh-stop--2"
									stop-opacity="0.9"
								/>
								<stop
									offset="0.85"
									class="contact-swoosh-stop contact-swoosh-stop--3"
									stop-opacity="0.95"
								/>
								<stop
									offset="1"
									class="contact-swoosh-stop contact-swoosh-stop--3"
									stop-opacity="0"
								/>
							</linearGradient>
							<filter id={glowFilterId} x="-20%" y="-80%" width="140%" height="260%">
								<feGaussianBlur stdDeviation="6" />
							</filter>
						</defs>

						<path
							class="contact-swoosh-path contact-swoosh-glow"
							d="M 6 58 C 120 112 224 168 340 136 C 438 109 520 56 614 22"
							pathLength={1}
							stroke={`url(#${gradientId})`}
							stroke-width="5"
							stroke-linecap="round"
							filter={`url(#${glowFilterId})`}
							opacity="0.6"
						/>
						<path
							class="contact-swoosh-path"
							d="M 6 58 C 120 112 224 168 340 136 C 438 109 520 56 614 22"
							pathLength={1}
							stroke={`url(#${gradientId})`}
							stroke-width="1.4"
							stroke-linecap="round"
						/>
					</svg>
				</div>
			</div>

			<div class="contact-hero-form" use:reveal={{ delay: 160, y: 30, blur: 10 }}>
				<ContactForm />
			</div>
		</div>
	</section>

	<section class="contact-section" id="location" aria-labelledby="contact-location-title">
		<div class="site-container contact-section-grid">
			<div class="contact-section-intro">
				<p class="contact-section-eyebrow type-label" use:reveal={{ y: 14, blur: 4 }}>
					<span class="gradient-text">{contactPage.location.eyebrow}</span>
					<span class="accent-rule contact-section-rule" aria-hidden="true"></span>
				</p>

				<h2
					id="contact-location-title"
					class="contact-section-title"
					use:reveal={{ delay: 60, y: 26, blur: 8 }}
				>
					{contactPage.location.title}<span class="gradient-text" aria-hidden="true">.</span>
				</h2>

				<p class="contact-section-copy" use:reveal={{ delay: 130, y: 22, blur: 6 }}>
					{contactPage.location.copy}
				</p>

				<p class="contact-location-line type-label" use:reveal={{ delay: 190, y: 16, blur: 4 }}>
					<span>{contactPage.location.label}</span>
					<span aria-hidden="true"> · </span>
					<span>{contactPage.location.timezone}</span>
				</p>
			</div>

			<div class="contact-map-wrap" use:reveal={{ delay: 140, y: 28, blur: 8, scale: 0.985 }}>
				<AhmedabadMap />
			</div>
		</div>
	</section>

	<section class="contact-section" id="faq" aria-labelledby="contact-faq-title">
		<div class="site-container contact-section-grid">
			<div class="contact-section-intro">
				<p class="contact-section-eyebrow type-label" use:reveal={{ y: 14, blur: 4 }}>
					<span class="gradient-text">{contactPage.faq.eyebrow}</span>
					<span class="accent-rule contact-section-rule" aria-hidden="true"></span>
				</p>

				<h2
					id="contact-faq-title"
					class="contact-section-title"
					use:reveal={{ delay: 60, y: 26, blur: 8 }}
				>
					{contactPage.faq.title}<span class="gradient-text" aria-hidden="true">.</span>
				</h2>

				<p class="contact-section-copy" use:reveal={{ delay: 130, y: 22, blur: 6 }}>
					{contactPage.faq.copy}
				</p>

				<a
					class="contact-section-link"
					href={`mailto:${profile.email}`}
					use:reveal={{ delay: 190, y: 16, blur: 4 }}
				>
					Email me directly
					<ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
				</a>
			</div>

			<div class="contact-faq-wrap">
				<ContactFaq items={contactPage.faq.items} />
			</div>
		</div>
	</section>

	<section
		class="contact-section contact-section--elsewhere"
		id="elsewhere"
		aria-labelledby="contact-elsewhere-title"
	>
		<div class="site-container contact-section-grid">
			<div class="contact-section-intro">
				<p class="contact-section-eyebrow type-label" use:reveal={{ y: 14, blur: 4 }}>
					<span class="gradient-text">{contactPage.elsewhere.eyebrow}</span>
					<span class="accent-rule contact-section-rule" aria-hidden="true"></span>
				</p>

				<h2
					id="contact-elsewhere-title"
					class="contact-section-title"
					use:reveal={{ delay: 60, y: 26, blur: 8 }}
				>
					{contactPage.elsewhere.title}<span class="gradient-text" aria-hidden="true">.</span>
				</h2>

				<p class="contact-section-copy" use:reveal={{ delay: 130, y: 22, blur: 6 }}>
					{contactPage.elsewhere.copy}
				</p>
			</div>

			<ul class="elsewhere-list">
				{#each contactPage.elsewhere.links as link, index (link.label)}
					<li class="elsewhere-item" use:reveal={{ delay: 100 + index * 90, y: 24, blur: 6 }}>
						<a
							class="elsewhere-link"
							href={link.href}
							target={link.external ? '_blank' : undefined}
							rel={link.external ? 'noopener noreferrer' : undefined}
							download={link.download}
						>
							<span class="elsewhere-main">
								<span class="elsewhere-label">{link.label}</span>
								<span class="elsewhere-meta">{link.description}</span>
								{#if link.external}
									<span class="visually-hidden">(opens in a new tab)</span>
								{/if}
							</span>
							<span class="elsewhere-arrow" aria-hidden="true">
								<ArrowUpRight size={22} strokeWidth={1.7} />
							</span>
						</a>
					</li>
				{/each}
			</ul>
		</div>
	</section>

	<div class="site-container">
		<SiteFooterDirectory />
	</div>

	<footer class="contact-page-footer">
		<div class="site-container contact-page-footer-inner">
			<p>© {new Date().getFullYear()} {profile.name}</p>
			<p>{contactPage.location.label} · {contactPage.location.timezone}</p>
		</div>
	</footer>
</div>

<style>
	.contact-page {
		position: relative;
	}

	.contact-hero {
		padding-top: clamp(48px, 6.5vw, 104px);
		padding-bottom: clamp(44px, 6vw, 80px);
	}

	.contact-hero-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: clamp(40px, 5vw, 64px);
		align-items: start;
	}

	.contact-hero-copy {
		min-width: 0;
		max-width: 620px;
	}

	.contact-eyebrow {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 14px;
	}

	.contact-kicker {
		color: var(--text);
		font-family: var(--font-display);
		font-size: clamp(15px, 1.35vw, 19px);
		font-weight: 500;
		letter-spacing: 0.34em;
		text-transform: uppercase;
	}

	.contact-rule {
		display: block;
		width: 180px;
		height: 3px;
		border-radius: 999px;
		background: var(--gradient-art);
		transform-origin: left center;
	}

	:global(.contact-eyebrow.reveal:not(.is-revealed)) .contact-rule {
		transform: scaleX(0);
	}

	.contact-eyebrow {
		--rule-draw: transform 1050ms var(--ease-out-expo) 220ms;
	}

	.contact-eyebrow .contact-rule {
		transition: transform 1050ms var(--ease-out-expo) 220ms;
	}

	.contact-title {
		margin-top: clamp(22px, 3vw, 36px);
		color: var(--text);
	}

	.contact-lead {
		max-width: 31em;
		margin-top: clamp(20px, 2.4vw, 30px);
		color: var(--text);
		font-family: var(--font-body);
		font-size: clamp(18px, 1.6vw, 22px);
		font-weight: 400;
		line-height: 1.55;
		letter-spacing: -0.015em;
		text-wrap: pretty;
	}

	.contact-direct {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 6px clamp(22px, 3.4vw, 42px);
		margin-top: clamp(22px, 2.8vw, 32px);
	}

	.contact-direct a {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		min-height: 44px;
		color: var(--text);
		font-family: var(--font-body);
		font-size: clamp(16px, 1.35vw, 19px);
		font-weight: 400;
		line-height: 1.4;
		letter-spacing: -0.01em;
		text-decoration: none;
		transition: color 280ms var(--ease-out-expo);
	}

	.contact-direct a :global(svg) {
		flex: none;
		transition: transform 520ms var(--ease-out-expo);
	}

	.contact-direct a:hover,
	.contact-direct a:focus-visible {
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-underline-offset: 5px;
		text-decoration-color: var(--border-interactive);
	}

	.contact-direct a:hover :global(svg),
	.contact-direct a:focus-visible :global(svg) {
		transform: translate(3px, -3px);
	}

	.contact-copy-email {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 8px 12px;
		margin-top: 8px;
	}

	.contact-copy-address {
		color: var(--text-secondary);
		font-family: var(--font-mono);
		font-size: 13px;
		line-height: 1.5;
		letter-spacing: 0;
		overflow-wrap: anywhere;
	}

	.contact-copy-btn {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		min-height: 32px;
		padding: 4px 10px;
		border: 1px solid var(--border);
		border-radius: 999px;
		background-color: transparent;
		color: var(--text-secondary);
		font-family: var(--font-mono);
		font-size: 10.5px;
		line-height: 1.4;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		cursor: pointer;
		transition:
			border-color 300ms var(--ease-out-expo),
			color 300ms var(--ease-out-expo),
			background-color 300ms var(--ease-out-expo);
	}

	.contact-copy-btn:hover,
	.contact-copy-btn:focus-visible {
		border-color: var(--text);
		color: var(--text);
	}

	.contact-copy-btn.is-copied {
		border-color: var(--success);
		color: var(--success);
	}

	.contact-meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 6px 12px;
		margin-top: 18px;
		color: var(--text-secondary);
		font-family: var(--font-mono);
		font-size: 12px;
		line-height: 1.6;
		letter-spacing: 0.015em;
	}

	.contact-available {
		display: inline-flex;
		align-items: center;
		gap: 8px;
	}

	.contact-available-dot {
		width: 7px;
		height: 7px;
		flex: none;
		border-radius: 999px;
		background-color: var(--success);
		box-shadow: 0 0 0 4px color-mix(in srgb, var(--success) 16%, transparent);
	}

	.contact-meta-sep {
		color: var(--text-muted);
	}

	.contact-swoosh {
		width: min(100%, 560px);
		margin-top: clamp(22px, 3vw, 36px);
		pointer-events: none;
	}

	.contact-swoosh svg {
		display: block;
		width: 100%;
		height: auto;
		overflow: visible;
	}

	.contact-swoosh-stop--1 {
		stop-color: var(--d1);
	}

	.contact-swoosh-stop--2 {
		stop-color: var(--d2);
	}

	.contact-swoosh-stop--3 {
		stop-color: var(--d3);
	}

	.contact-swoosh-path {
		stroke-dasharray: 1;
		stroke-dashoffset: 0;
		transition: stroke-dashoffset 2100ms var(--ease-out-expo) 220ms;
	}

	:global(.contact-swoosh.reveal:not(.is-revealed)) .contact-swoosh-path {
		stroke-dashoffset: 1;
	}

	.contact-hero-form {
		width: 100%;
		max-width: 640px;
	}

	.contact-section {
		padding-block: clamp(44px, 5.5vw, 76px);
		border-top: 1px solid var(--border);
	}

	.contact-section--elsewhere {
		padding-bottom: clamp(64px, 7vw, 96px);
	}

	.contact-section-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: clamp(28px, 4vw, 48px);
		align-items: start;
	}

	.contact-section-intro {
		max-width: 34em;
	}

	.contact-section-eyebrow {
		display: flex;
		align-items: center;
		gap: 18px;
		text-transform: uppercase;
	}

	.contact-section-eyebrow .accent-rule {
		width: 84px;
		transform-origin: left center;
		transition: transform 1050ms var(--ease-out-expo) 260ms;
	}

	:global(.contact-section-eyebrow.reveal:not(.is-revealed)) .accent-rule {
		transform: scaleX(0);
	}

	.contact-section-title {
		margin-top: 18px;
		color: var(--text);
		font-family: var(--font-display);
		font-size: clamp(32px, 3.4vw, 46px);
		font-weight: 500;
		line-height: 1.05;
		letter-spacing: -0.045em;
	}

	.contact-section-copy {
		margin-top: 18px;
		color: var(--text-secondary);
		font-family: var(--font-body);
		font-size: 17px;
		line-height: 1.7;
		text-wrap: pretty;
	}

	.contact-location-line {
		margin-top: 18px;
		color: var(--text);
	}

	.contact-section-link {
		display: inline-flex;
		align-items: center;
		gap: 7px;
		min-height: 44px;
		margin-top: 10px;
		color: var(--text);
		font-family: var(--font-body);
		font-size: 15px;
		font-weight: 500;
		line-height: 1.4;
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-underline-offset: 5px;
		text-decoration-color: var(--border-interactive);
	}

	.contact-section-link :global(svg) {
		flex: none;
		transition: transform 520ms var(--ease-out-expo);
	}

	.contact-section-link:hover :global(svg),
	.contact-section-link:focus-visible :global(svg) {
		transform: translate(3px, -3px);
	}

	.contact-map-wrap,
	.contact-faq-wrap {
		min-width: 0;
	}

	.elsewhere-list {
		border-top: 1px solid var(--border);
	}

	.elsewhere-item {
		border-bottom: 1px solid var(--border);
	}

	.elsewhere-link {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 24px;
		padding-block: clamp(16px, 2.2vw, 24px);
		color: var(--text);
		text-decoration: none;
	}

	.elsewhere-main {
		display: flex;
		flex-direction: column;
		gap: 4px;
		min-width: 0;
	}

	.elsewhere-label {
		color: var(--text);
		font-family: var(--font-display);
		font-size: clamp(30px, 3.4vw, 46px);
		font-weight: 500;
		line-height: 1.05;
		letter-spacing: -0.045em;
	}

	.elsewhere-meta {
		color: var(--text-secondary);
		font-family: var(--font-mono);
		font-size: 12px;
		line-height: 1.5;
		letter-spacing: 0;
		overflow-wrap: anywhere;
	}

	.elsewhere-arrow {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 48px;
		height: 48px;
		flex: none;
		border: 1px solid var(--border);
		border-radius: 999px;
		background-color: color-mix(in srgb, var(--surface) 55%, transparent);
		color: var(--text);
		transition:
			transform 620ms var(--ease-spring),
			background-color 340ms var(--ease-out-expo),
			border-color 340ms var(--ease-out-expo),
			color 340ms var(--ease-out-expo);
	}

	.elsewhere-link:hover .elsewhere-arrow,
	.elsewhere-link:focus-visible .elsewhere-arrow {
		border-color: var(--text);
		background-color: var(--text);
		color: var(--canvas);
		transform: translate(4px, -4px) scale(1.04);
	}

	.elsewhere-link:focus-visible {
		outline: 2px solid var(--focus);
		outline-offset: 5px;
		border-radius: 6px;
	}

	.contact-page-footer {
		border-top: 1px solid var(--border);
		padding-block: 22px;
	}

	.contact-page-footer-inner {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 8px 24px;
		color: var(--text-secondary);
		font-family: var(--font-display);
		font-size: 14px;
		font-weight: 400;
		line-height: 1.5;
		letter-spacing: -0.01em;
	}

	@media (min-width: 64rem) {
		.contact-hero-grid {
			grid-template-columns: minmax(0, 1.02fr) minmax(0, 0.98fr);
			column-gap: clamp(48px, 6vw, 96px);
		}

		.contact-hero-form {
			justify-self: end;
		}

		.contact-section-grid {
			grid-template-columns: minmax(0, 0.78fr) minmax(0, 1.22fr);
			column-gap: clamp(40px, 5vw, 80px);
		}
	}

	@media (max-width: 30rem) {
		.contact-kicker {
			font-size: 13px;
			letter-spacing: 0.3em;
		}

		.contact-rule {
			width: 150px;
		}

		.contact-meta {
			flex-direction: column;
			align-items: flex-start;
			gap: 4px;
		}

		.contact-meta-sep {
			display: none;
		}

		.elsewhere-arrow {
			width: 42px;
			height: 42px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.contact-swoosh-path {
			stroke-dashoffset: 0 !important;
		}

		.contact-direct a:hover :global(svg),
		.contact-direct a:focus-visible :global(svg),
		.contact-section-link:hover :global(svg),
		.contact-section-link:focus-visible :global(svg),
		.elsewhere-link:hover .elsewhere-arrow,
		.elsewhere-link:focus-visible .elsewhere-arrow {
			transform: none;
		}
	}
</style>
