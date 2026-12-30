<script lang="ts">
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import { reveal } from '$lib/actions/reveal';
	import ActionLink from '$lib/components/ui/ActionLink.svelte';
	import { inquiryTypes, type InquiryType } from '$lib/content/contact';
	import { profile } from '$lib/content/profile';

	type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

	let name = $state('');
	let email = $state('');
	let inquiryType = $state<InquiryType>('Job opportunity');
	let message = $state('');
	let website = $state('');
	let status = $state<FormStatus>('idle');
	let errorMessage = $state('');

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		if (status === 'submitting') return;

		status = 'submitting';
		errorMessage = '';

		try {
			const response = await fetch('/api/contact', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
				body: JSON.stringify({ name, email, inquiryType, message, website })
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
</script>

<form class="contact-form" aria-label="Contact form" onsubmit={handleSubmit}>
	<div class="contact-field" use:reveal={{ delay: 80, y: 24, blur: 6 }}>
		<label class="contact-label" for="contact-page-name">Your name</label>
		<input
			class="contact-input"
			id="contact-page-name"
			name="name"
			type="text"
			autocomplete="name"
			maxlength="120"
			required
			bind:value={name}
		/>
	</div>

	<div class="contact-field" use:reveal={{ delay: 150, y: 24, blur: 6 }}>
		<label class="contact-label" for="contact-page-email">Email address</label>
		<input
			class="contact-input"
			id="contact-page-email"
			name="email"
			type="email"
			placeholder="you@example.com"
			autocomplete="email"
			maxlength="200"
			required
			bind:value={email}
		/>
	</div>

	<fieldset class="contact-field contact-fieldset" use:reveal={{ delay: 220, y: 24, blur: 6 }}>
		<legend class="contact-label">Inquiry type</legend>
		<div class="inquiry-options">
			{#each inquiryTypes as type (type)}
				<label class="inquiry-option">
					<input
						type="radio"
						name="inquiryType"
						value={type}
						checked={inquiryType === type}
						onchange={() => (inquiryType = type)}
					/>
					<span>{type}</span>
				</label>
			{/each}
		</div>
	</fieldset>

	<div class="contact-field" use:reveal={{ delay: 290, y: 24, blur: 6 }}>
		<label class="contact-label" for="contact-page-message">Message</label>
		<textarea
			class="contact-input contact-textarea"
			id="contact-page-message"
			name="message"
			rows="3"
			placeholder="Tell me about your project..."
			maxlength="5000"
			required
			bind:value={message}
		></textarea>
	</div>

	<div class="contact-trap" aria-hidden="true">
		<label for="contact-page-website">Website</label>
		<input
			id="contact-page-website"
			name="website"
			type="text"
			tabindex="-1"
			autocomplete="off"
			bind:value={website}
		/>
	</div>

	<div class="contact-submit-row" use:reveal={{ delay: 360, y: 20, blur: 6 }}>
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
				<a href={`mailto:${profile.email}`}>
					Email me directly
					<ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" />
				</a>
			{/if}
		</p>
	</div>
</form>

<style>
	.contact-form {
		display: flex;
		flex-direction: column;
		gap: 26px;
		width: 100%;
	}

	.contact-field {
		position: relative;
		padding-bottom: 13px;
		border-bottom: 1px solid color-mix(in srgb, var(--text) 38%, transparent);
		transition: border-color 360ms var(--ease-out-expo);
	}

	.contact-field:hover {
		border-color: color-mix(in srgb, var(--text) 58%, transparent);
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

	.contact-fieldset {
		margin: 0;
		padding-inline: 0;
		border: 0;
		border-bottom: 1px solid color-mix(in srgb, var(--text) 38%, transparent);
		min-width: 0;
	}

	.contact-label {
		display: block;
		margin-bottom: 8px;
		padding: 0;
		color: var(--text);
		font-family: var(--font-display);
		font-size: 19px;
		font-weight: 500;
		line-height: 1.3;
		letter-spacing: -0.02em;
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
		color: var(--text);
		font-family: var(--font-mono);
		font-size: 15px;
		font-weight: 400;
		line-height: 1.65;
		letter-spacing: 0;
		appearance: none;
		-webkit-appearance: none;
	}

	.contact-input::placeholder {
		color: var(--text-muted);
		opacity: 0.85;
	}

	.contact-input:-webkit-autofill,
	.contact-input:-webkit-autofill:hover,
	.contact-input:-webkit-autofill:focus {
		-webkit-text-fill-color: var(--text);
		box-shadow: 0 0 0 1000px var(--canvas) inset;
		transition: background-color 9999s ease-in-out 0s;
	}

	.contact-textarea {
		min-height: 112px;
		resize: none;
	}

	.inquiry-options {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		padding-bottom: 4px;
	}

	.inquiry-option {
		position: relative;
		cursor: pointer;
	}

	.inquiry-option input {
		position: absolute;
		opacity: 0;
		width: 1px;
		height: 1px;
	}

	.inquiry-option span {
		display: inline-flex;
		align-items: center;
		min-height: 36px;
		padding: 5px 13px;
		border: 1px solid var(--border-interactive);
		border-radius: 999px;
		color: var(--text-secondary);
		font-family: var(--font-mono);
		font-size: 12px;
		line-height: 1.4;
		white-space: nowrap;
		transition:
			background-color 320ms var(--ease-out-expo),
			border-color 320ms var(--ease-out-expo),
			color 320ms var(--ease-out-expo);
	}

	.inquiry-option:hover span {
		border-color: var(--text);
		color: var(--text);
	}

	.inquiry-option input:checked + span {
		border-color: var(--text);
		background-color: var(--text);
		color: var(--canvas);
	}

	.inquiry-option input:focus-visible + span {
		outline: 2px solid var(--focus);
		outline-offset: 3px;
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
		margin-top: 6px;
	}

	.contact-submit-row :global(.action-link) {
		font-weight: 600;
	}

	.contact-status {
		margin: 0;
		color: var(--text-secondary);
		font-family: var(--font-mono);
		font-size: 13px;
		line-height: 1.6;
	}

	.contact-status:empty {
		display: none;
	}

	.contact-status--success {
		color: var(--success);
	}

	.contact-status--error {
		color: var(--error);
	}

	.contact-status a {
		display: inline-flex;
		align-items: center;
		gap: 4px;
		color: var(--text);
		text-decoration: underline;
		text-underline-offset: 4px;
		text-decoration-color: var(--border-interactive);
	}

	@media (max-width: 30rem) {
		.contact-fieldset .contact-label {
			margin-bottom: 12px;
		}
	}
</style>
