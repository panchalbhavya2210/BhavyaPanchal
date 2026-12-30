<script lang="ts">
	import { page } from '$app/state';
	import Container from '$lib/components/ui/Container.svelte';

	const isNotFound = $derived(page.status === 404);
</script>

<svelte:head>
	<title>{isNotFound ? 'Page not found' : 'Something went wrong'} | Bhavya Panchal</title>
	<meta name="robots" content="noindex, nofollow" />
</svelte:head>

<section class="error-page" aria-labelledby="error-title">
	<Container>
		<p class="type-label error-code">Error {page.status}</p>
		<h1 id="error-title" class="type-page-h1 error-title">
			{isNotFound ? 'Page not found' : 'Something went wrong'}
		</h1>
		<p class="type-lead error-copy">
			{isNotFound
				? 'The page you’re looking for doesn’t exist or may have moved.'
				: 'An unexpected error interrupted this page. Please try again.'}
		</p>
		<a class="btn-primary error-action" href="/">Back to home</a>
	</Container>
</section>

<style>
	.error-page {
		padding-block: clamp(64px, 12vh, 128px) clamp(80px, 14vh, 160px);
	}

	.error-code {
		color: var(--text-muted);
		text-transform: uppercase;
	}

	.error-title {
		margin-top: 20px;
		color: var(--text);
	}

	.error-copy {
		max-width: 34em;
		margin-top: 24px;
		color: var(--text-secondary);
	}

	.error-action {
		margin-top: 36px;
	}
</style>
