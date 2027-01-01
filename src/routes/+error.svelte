<script lang="ts">
	import { page } from '$app/state';
	import Container from '$lib/components/ui/Container.svelte';

	const isNotFound = $derived(page.status === 404);

	const links = [
		{ label: 'Home', href: '/' },
		{ label: 'Work', href: '/work' },
		{ label: 'Tools', href: '/tools' },
		{ label: 'Guides', href: '/guides' },
		{ label: 'Blog', href: '/blog' },
		{ label: 'Sitemap', href: '/sitemap' }
	];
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
				? 'The page you’re looking for doesn’t exist or may have moved. Try a link below or search the site.'
				: 'An unexpected error interrupted this page. Please try again.'}
		</p>
		<div class="error-actions">
			<a class="btn-primary error-action" href="/">Back to home</a>
			<button
				type="button"
				class="error-search"
				onclick={() => window.dispatchEvent(new CustomEvent('bp:open-search'))}
				>Search site <span class="tool-kbd">Ctrl K</span></button
			>
		</div>
		<nav class="error-links" aria-label="Useful pages">
			{#each links as link (link.href)}
				<a href={link.href}>{link.label}</a>
			{/each}
		</nav>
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

	.error-actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 12px;
		margin-top: 32px;
	}

	.error-action {
		margin-top: 0;
	}

	.error-search {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		min-height: 48px;
		padding: 8px 16px;
		border: 1px solid var(--border-interactive);
		border-radius: 999px;
		background: transparent;
		color: var(--text);
		font-family: var(--font-body);
		font-size: 14px;
		cursor: pointer;
	}

	.error-search:hover,
	.error-search:focus-visible {
		background: var(--surface);
	}

	.error-links {
		display: flex;
		flex-wrap: wrap;
		gap: 8px 20px;
		margin-top: 28px;
		padding-top: 18px;
		border-top: 1px solid var(--border);
	}

	.error-links a {
		color: var(--text-secondary);
		font-family: var(--font-mono);
		font-size: 12px;
		text-decoration: underline;
		text-underline-offset: 4px;
	}

	.error-links a:hover,
	.error-links a:focus-visible {
		color: var(--text);
	}
</style>
