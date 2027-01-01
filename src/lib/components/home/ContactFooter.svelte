<script lang="ts">
	import ArrowUp from '@lucide/svelte/icons/arrow-up';
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import Download from '@lucide/svelte/icons/download';
	import { reveal } from '$lib/actions/reveal';
	import ActionLink from '$lib/components/ui/ActionLink.svelte';
	import SiteFooterDirectory from '$lib/components/layout/SiteFooterDirectory.svelte';
	import { profile } from '$lib/content/profile';

	type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

	const year = new Date().getFullYear();
	const gradientId = $props.id();
	const glowFilterId = `${gradientId}-glow`;

	let name = $state('');
	let email = $state('');
	let message = $state('');
	let website = $state('');
	let status = $state<FormStatus>('idle');
	let errorMessage = $state('');

	const socialLinks = [
		{ label: 'GitHub', href: profile.github },
		{ label: 'LinkedIn', href: profile.linkedin }
	];

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		if (status === 'submitting') return;

		status = 'submitting';
		errorMessage = '';

		try {
			const response = await fetch('/api/contact', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
				body: JSON.stringify({ name, email, message, website })
			});
			const data = (await response.json().catch(() => null)) as { error?: string } | null;

			if (!response.ok) {
				status = 'error';
				errorMessage = data?.error ?? 'Something went wrong sending your message.';
				return;
			}

			status = 'success';
			name = '';
			email = '';
			message = '';
			website = '';
		} catch {
			status = 'error';
			errorMessage = 'Could not reach the server. Please try again.';
		}
	}

	function backToTop() {
		const reduce =
			typeof window !== 'undefined' &&
			window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
	}
</script>

<section class="contact-footer" id="contact" aria-labelledby="contact-title">
	<div class="site-container contact-inner">
		<div class="contact-top">
			<div class="contact-intro">
				<p class="contact-eyebrow type-label" use:reveal={{ y: 14, blur: 4 }}>
					<span>Contact</span>
					<span class="accent-rule contact-eyebrow-rule" aria-hidden="true"></span>
				</p>

				<h2
					id="contact-title"
					class="contact-heading type-display"
					use:reveal={{ delay: 80, y: 32, blur: 12 }}
				>
					<span class="contact-heading-line">Have a project</span>
					<span class="contact-heading-line contact-heading-line--accent">in mind?</span>
				</h2>

				<div class="contact-art" aria-hidden="true" use:reveal={{ y: 0, blur: 0, delay: 180 }}>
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

			<form class="contact-form" aria-label="Contact form" onsubmit={handleSubmit}>
				<div class="contact-field" use:reveal={{ delay: 70, y: 24, blur: 6 }}>
					<label class="contact-label" for="contact-name">Your name</label>
					<input
						class="contact-input"
						id="contact-name"
						name="name"
						type="text"
						placeholder="Full name"
						autocomplete="name"
						maxlength="120"
						required
						bind:value={name}
					/>
				</div>

				<div class="contact-field" use:reveal={{ delay: 150, y: 24, blur: 6 }}>
					<label class="contact-label" for="contact-email">Email address</label>
					<input
						class="contact-input"
						id="contact-email"
						name="email"
						type="email"
						placeholder="you@example.com"
						autocomplete="email"
						maxlength="200"
						required
						bind:value={email}
					/>
				</div>

				<div class="contact-field" use:reveal={{ delay: 230, y: 24, blur: 6 }}>
					<label class="contact-label" for="contact-message">Message</label>
					<textarea
						class="contact-input contact-textarea"
						id="contact-message"
						name="message"
						rows="3"
						placeholder="Tell me about your project..."
						maxlength="5000"
						required
						bind:value={message}
					></textarea>
				</div>

				<div class="contact-trap" aria-hidden="true">
					<label for="contact-website">Website</label>
					<input
						id="contact-website"
						name="website"
						type="text"
						tabindex="-1"
						autocomplete="off"
						bind:value={website}
					/>
				</div>

				<div class="contact-submit-row" use:reveal={{ delay: 310, y: 20, blur: 6 }}>
					<ActionLink
						label={status === 'submitting' ? 'Sending…' : 'Send message'}
						icon="up-right"
						variant="primary"
						type="submit"
						disabled={status === 'submitting'}
						className="contact-submit"
					/>

					<p
						class="contact-status"
						class:contact-status--success={status === 'success'}
						class:contact-status--error={status === 'error'}
						aria-live="polite"
					>
						{#if status === 'success'}
							Message sent — I’ll get back to you soon.
						{:else if status === 'error'}
							{errorMessage}
							<a href={`mailto:${profile.email}`}>Email me directly</a>
						{/if}
					</p>
				</div>
			</form>
		</div>

		<div class="contact-footer-tail">
			<SiteFooterDirectory />

			<footer class="contact-bar">
				<p class="contact-copy">© {year} {profile.name}</p>

				<ul class="contact-socials" aria-label="Résumé and social links">
					<li>
						<a
							class="contact-resume"
							href="/resume/bhavya-panchal-resume.pdf"
							download="Bhavya-Panchal-Fullstack-Developer.pdf"
						>
							Résumé
							<Download size={15} strokeWidth={1.8} aria-hidden="true" />
						</a>
					</li>
					{#each socialLinks as link (link.label)}
						<li>
							<a href={link.href} target="_blank" rel="noopener noreferrer">
								{link.label}
								<ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
								<span class="visually-hidden">(opens in a new tab)</span>
							</a>
						</li>
					{/each}
				</ul>

				<button type="button" class="contact-top-button" onclick={backToTop}>
					Back to top
					<ArrowUp size={15} strokeWidth={1.8} aria-hidden="true" />
				</button>
			</footer>
		</div>
	</div>
</section>

<style>
	.contact-footer {
		--canvas: #030303;
		--surface: #0a0a0a;
		--surface-raised: #141414;
		--text: #f5f5f5;
		--text-secondary: #b3b3b3;
		--text-muted: #8c8c8c;
		--border: #262626;
		--border-interactive: #737373;
		--focus: #c4a7ff;
		--link-accent: #c4a7ff;
		--cf-bg: #030303;
		--cf-text: #f5f5f5;
		--cf-muted: #a3a3a3;
		--cf-placeholder: #777777;
		--cf-line: #333333;
		position: relative;
		overflow: clip;
		padding-block: clamp(64px, 8vw, 120px) 28px;
		background-color: var(--cf-bg);
		color: var(--cf-text);
		color-scheme: dark;
	}

	.contact-inner {
		display: flex;
		flex-direction: column;
		gap: clamp(56px, 7vw, 96px);
	}

	.contact-footer-tail {
		display: flex;
		flex-direction: column;
	}

	.contact-top {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: clamp(44px, 6vw, 64px);
		align-items: start;
	}

	.contact-intro {
		min-width: 0;
	}

	.contact-eyebrow {
		display: flex;
		align-items: center;
		gap: 18px;
		color: #cfcfcf;
		text-transform: uppercase;
	}

	.contact-eyebrow-rule {
		width: 84px;
		transform-origin: left center;
		transition: transform 1050ms var(--ease-out-expo) 260ms;
	}

	:global(.contact-eyebrow.reveal:not(.is-revealed)) .contact-eyebrow-rule {
		transform: scaleX(0);
	}

	.contact-heading {
		margin-top: clamp(22px, 3vw, 34px);
		color: var(--cf-text);
	}

	.contact-heading-line {
		display: block;
		white-space: nowrap;
	}

	.contact-heading-line--accent {
		color: var(--d3);
		background-image: linear-gradient(105deg, var(--d1) 0%, var(--d2) 50%, var(--d3) 100%);
		background-repeat: no-repeat;
		-webkit-background-clip: text;
		background-clip: text;
		-webkit-text-fill-color: transparent;
	}

	.contact-art {
		width: min(100%, 560px);
		margin-top: clamp(28px, 4vw, 46px);
		pointer-events: none;
	}

	.contact-art svg {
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

	:global(.contact-art.reveal:not(.is-revealed)) .contact-swoosh-path {
		stroke-dashoffset: 1;
	}

	.contact-form {
		display: flex;
		flex-direction: column;
		gap: 30px;
		width: 100%;
		max-width: 640px;
	}

	.contact-field {
		position: relative;
		padding-bottom: 13px;
		border-bottom: 1px solid var(--cf-line);
		transition: border-color 360ms var(--ease-out-expo);
	}

	.contact-field:hover {
		border-color: #4d4d4d;
	}

	.contact-field::after {
		content: '';
		position: absolute;
		left: 0;
		right: 0;
		bottom: -1px;
		height: 1px;
		background: var(--gradient-art);
		transform: scaleX(0);
		transform-origin: left center;
		transition: transform 900ms var(--ease-out-expo);
	}

	.contact-field:focus-within::after {
		transform: scaleX(1);
	}

	.contact-label {
		display: block;
		margin-bottom: 8px;
		color: var(--cf-text);
		font-family: var(--font-display);
		font-size: 17px;
		font-weight: 500;
		line-height: 1.3;
		letter-spacing: -0.015em;
	}

	.contact-input {
		display: block;
		width: 100%;
		margin: 0;
		padding: 0;
		border: 0;
		border-radius: 0;
		outline: none;
		background: transparent;
		color: var(--cf-text);
		font-family: var(--font-mono);
		font-size: 15px;
		font-weight: 400;
		line-height: 1.65;
		letter-spacing: 0;
		appearance: none;
		-webkit-appearance: none;
	}

	.contact-input::placeholder {
		color: var(--cf-placeholder);
		opacity: 1;
	}

	.contact-input:-webkit-autofill,
	.contact-input:-webkit-autofill:hover,
	.contact-input:-webkit-autofill:focus {
		-webkit-text-fill-color: var(--cf-text);
		box-shadow: 0 0 0 1000px var(--cf-bg) inset;
		transition: background-color 9999s ease-in-out 0s;
	}

	.contact-textarea {
		min-height: 112px;
		resize: none;
	}

	.contact-trap {
		position: absolute;
		left: -9999px;
		width: 1px;
		height: 1px;
		overflow: hidden;
	}

	.contact-submit-row {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 14px;
		margin-top: 4px;
	}

	.contact-submit-row :global(.action-link) {
		font-weight: 600;
	}

	.contact-status {
		margin: 0;
		color: var(--cf-muted);
		font-family: var(--font-mono);
		font-size: 13px;
		line-height: 1.6;
	}

	.contact-status:empty {
		display: none;
	}

	.contact-status--success {
		color: #7ce0a8;
	}

	.contact-status--error {
		color: #ff9c9c;
	}

	.contact-status a {
		color: var(--cf-text);
		text-decoration: underline;
		text-underline-offset: 4px;
		text-decoration-color: #666;
		transition: text-decoration-color 300ms var(--ease-out-expo);
	}

	.contact-status a:hover,
	.contact-status a:focus-visible {
		text-decoration-color: currentColor;
	}

	.contact-bar {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 10px;
		padding-top: 22px;
		border-top: 1px solid #262626;
		font-family: var(--font-display);
		font-size: 15px;
		line-height: 1.4;
	}

	.contact-copy {
		color: var(--cf-muted);
		font-weight: 400;
		letter-spacing: -0.01em;
	}

	.contact-socials {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 4px 28px;
	}

	.contact-socials a,
	.contact-top-button {
		display: inline-flex;
		align-items: center;
		gap: 7px;
		min-height: 44px;
		padding: 0;
		border: 0;
		background: none;
		color: var(--cf-text);
		font-family: inherit;
		font-size: inherit;
		font-weight: 500;
		line-height: inherit;
		letter-spacing: -0.018em;
		text-decoration: none;
		cursor: pointer;
		transition: color 300ms var(--ease-out-expo);
	}

	.contact-socials a :global(svg),
	.contact-top-button :global(svg) {
		flex: none;
		transition: transform 520ms var(--ease-out-expo);
	}

	.contact-socials a:hover,
	.contact-socials a:focus-visible,
	.contact-top-button:hover,
	.contact-top-button:focus-visible {
		color: #ffffff;
	}

	.contact-socials a:hover :global(svg),
	.contact-socials a:focus-visible :global(svg) {
		transform: translate(2px, -2px);
	}

	.contact-socials a.contact-resume:hover :global(svg),
	.contact-socials a.contact-resume:focus-visible :global(svg) {
		transform: translateY(2px);
	}

	.contact-top-button:hover :global(svg),
	.contact-top-button:focus-visible :global(svg) {
		transform: translateY(-3px);
	}

	.contact-top-button {
		justify-self: start;
	}

	@media (min-width: 48rem) {
		.contact-bar {
			grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
			align-items: center;
			gap: 24px;
			padding-top: 20px;
		}

		.contact-socials {
			justify-content: center;
		}

		.contact-top-button {
			justify-self: end;
		}
	}

	@media (min-width: 80rem) {
		.contact-top {
			grid-template-columns: max-content minmax(0, 1fr);
			column-gap: clamp(48px, 5vw, 96px);
		}
	}

	@media (forced-colors: active) {
		.contact-heading-line--accent {
			background-image: none;
			-webkit-text-fill-color: currentColor;
			color: CanvasText;
		}

		.contact-field {
			border-bottom-color: CanvasText;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.contact-swoosh-path {
			stroke-dashoffset: 0 !important;
		}
	}
</style>
