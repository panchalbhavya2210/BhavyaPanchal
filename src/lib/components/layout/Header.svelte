<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import Wordmark from '$lib/components/ui/Wordmark.svelte';
	import MobileNav from './MobileNav.svelte';
	import SearchTrigger from './SearchTrigger.svelte';
	import { isNavItemActive, primaryNavigation } from '$lib/content/navigation';

	const pathname = $derived(page.url.pathname);
	const HIDE_AFTER = 8;
	const TOP_ZONE = 24;

	let hidden = $state(false);

	$effect(() => {
		if (typeof document === 'undefined') return;
		document.documentElement.style.setProperty(
			'--header-offset',
			hidden ? '0px' : 'var(--header-height)'
		);
		return () => document.documentElement.style.removeProperty('--header-offset');
	});

	onMount(() => {
		// Read scroll position only inside the scroll handler. Touching scrollY
		// in onMount would force a synchronous layout right after hydration.
		let lastY = 0;
		let primed = false;
		let ticking = false;

		function update() {
			ticking = false;
			const y = Math.max(0, window.scrollY);

			if (!primed) {
				primed = true;
				lastY = y;
				return;
			}

			// Always keep the header visible at the very top.
			if (y <= TOP_ZONE) {
				hidden = false;
				lastY = y;
				return;
			}

			const delta = y - lastY;
			if (delta >= HIDE_AFTER) {
				// Moving down the page — tuck the header away.
				hidden = true;
			} else if (delta <= -HIDE_AFTER) {
				// Scrolling back up a little — bring it back.
				hidden = false;
			} else {
				return;
			}
			lastY = y;
		}

		function onScroll() {
			if (ticking) return;
			ticking = true;
			requestAnimationFrame(update);
		}

		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	});
</script>

<header class="site-header" class:is-hidden={hidden}>
	<div class="site-container header-inner">
		<Wordmark />

		<div class="header-actions">
			<nav class="desktop-nav" aria-label="Primary navigation">
				<ul>
					{#each primaryNavigation as item (item.href)}
						{@const active = isNavItemActive(item.href, pathname)}
						<li>
							<a
								href={item.href}
								class="nav-link"
								class:is-active={active}
								aria-current={active ? 'page' : undefined}
							>
								{item.label}
							</a>
						</li>
					{/each}
				</ul>
			</nav>

			<SearchTrigger />
			<MobileNav {pathname} />
		</div>
	</div>
</header>

<style>
	.site-header {
		position: sticky;
		top: 0;
		z-index: 100;
		background-color: color-mix(in srgb, var(--canvas) 78%, transparent);
		border-bottom: 1px solid color-mix(in srgb, var(--border) 62%, transparent);
		-webkit-backdrop-filter: blur(20px) saturate(1.7);
		backdrop-filter: blur(20px) saturate(1.7);
		transform: translate3d(0, 0, 0);
		transition: transform 560ms var(--ease-out-expo);
		will-change: transform;
	}

	.site-header.is-hidden {
		transform: translate3d(0, -101%, 0);
	}

	@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
		.site-header {
			background-color: var(--canvas);
		}
	}

	.header-inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
		height: var(--header-height);
	}

	.header-actions {
		display: flex;
		align-items: center;
		gap: 8px;
		height: 100%;
	}

	.header-actions :global(.command-trigger) {
		flex: none;
	}

	.desktop-nav {
		display: none;
		height: 100%;
	}

	.desktop-nav ul {
		display: flex;
		align-items: stretch;
		gap: 0;
		height: 100%;
	}

	.desktop-nav li {
		display: flex;
		height: 100%;
	}

	.nav-link {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		height: 100%;
		padding: 0 14px;
		color: var(--text-secondary);
		font-family: var(--font-body);
		font-size: 14px;
		font-weight: 500;
		line-height: 1.4;
		text-decoration: none;
		transition: color var(--duration-control) var(--ease-out);
	}

	.nav-link:hover,
	.nav-link:focus-visible {
		color: var(--text);
	}

	.nav-link:focus-visible {
		outline-offset: -4px;
	}

	.nav-link.is-active {
		color: var(--text);
	}

	/* Active marker sits on the header's bottom edge instead of inside it. */
	.nav-link.is-active::after {
		content: '';
		position: absolute;
		left: 50%;
		bottom: -1px;
		width: 24px;
		height: 2px;
		border-radius: 999px;
		background: var(--gradient-art);
		transform: translateX(-50%);
	}

	@media (min-width: 48rem) {
		.desktop-nav {
			display: block;
		}
	}

	@media (min-width: 64rem) {
		.nav-link {
			padding-inline: 18px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.site-header {
			transition: none;
		}
	}
</style>
