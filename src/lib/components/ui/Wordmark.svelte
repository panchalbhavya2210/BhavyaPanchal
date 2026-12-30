<script lang="ts">
	import SignatureLogo from './SignatureLogo.svelte';
	import { profile } from '$lib/content/profile';

	let { className = '' }: { className?: string } = $props();
</script>

<a class="wordmark {className}" href="/" aria-label={`${profile.name} — home`}>
	<SignatureLogo className="wordmark-signature" />
</a>

<style>
	.wordmark {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		padding-block: 6px;
		color: var(--text);
		text-decoration: none;
	}

	.wordmark :global(.wordmark-signature) {
		width: 104px;
		transform-origin: left center;
		transition:
			transform 620ms var(--ease-spring),
			opacity 320ms var(--ease-out-expo);
	}

	.wordmark:hover :global(.wordmark-signature),
	.wordmark:focus-visible :global(.wordmark-signature) {
		transform: translateX(2px) scale(1.035);
	}

	@media (min-width: 48rem) {
		.wordmark :global(.wordmark-signature) {
			width: 124px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.wordmark:hover :global(.wordmark-signature),
		.wordmark:focus-visible :global(.wordmark-signature) {
			transform: none;
		}
	}
</style>
