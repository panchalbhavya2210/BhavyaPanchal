<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import '$lib/styles/global.css';
	import Header from '$lib/components/layout/Header.svelte';
	import IntroLoader from '$lib/components/layout/IntroLoader.svelte';
	import ContactFooter from '$lib/components/home/ContactFooter.svelte';
	import { startDayPaletteSync } from '$lib/day-palette';

	let { children } = $props();

	const normalizedPath = $derived(page.url.pathname.replace(/\/+$/, '') || '/');
	const showContactFooter = $derived(normalizedPath !== '/contact');

	onMount(() => startDayPaletteSync());
</script>

<IntroLoader />

<a href="#main-content" class="skip-link">Skip to main content</a>

<Header />

<main id="main-content" tabindex="-1">
	{@render children()}
</main>

{#if showContactFooter}
	<ContactFooter />
{/if}
