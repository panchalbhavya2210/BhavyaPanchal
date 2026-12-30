<script lang="ts">
	import { tick } from 'svelte';
	import Menu from '@lucide/svelte/icons/menu';
	import X from '@lucide/svelte/icons/x';
	import { isNavItemActive, primaryNavigation } from '$lib/content/navigation';

	let { pathname }: { pathname: string } = $props();

	let open = $state(false);
	let menuButton = $state<HTMLButtonElement | null>(null);
	let lastPathname: string | undefined;

	$effect(() => {
		const current = pathname;
		if (lastPathname !== undefined && current !== lastPathname) {
			open = false;
		}
		lastPathname = current;
	});

	async function closeMenu(restoreFocus = false) {
		open = false;
		if (restoreFocus) {
			await tick();
			menuButton?.focus();
		}
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && open) {
			event.preventDefault();
			void closeMenu(true);
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<div class="mobile-nav">
	<button
		bind:this={menuButton}
		type="button"
		class="icon-button menu-toggle"
		aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
		aria-expanded={open}
		aria-controls="mobile-navigation"
		onclick={() => (open = !open)}
	>
		<span class="menu-icon" class:is-open={open} aria-hidden="true">
			<span class="menu-glyph menu-glyph--menu">
				<Menu size={20} strokeWidth={1.75} />
			</span>
			<span class="menu-glyph menu-glyph--close">
				<X size={20} strokeWidth={1.75} />
			</span>
		</span>
	</button>

	{#if open}
		<div class="mobile-panel" id="mobile-navigation">
			<nav aria-label="Mobile primary navigation">
				<ul>
					{#each primaryNavigation as item, index (item.href)}
						{@const active = isNavItemActive(item.href, pathname)}
						<li style={`--i:${index}`}>
							<a
								href={item.href}
								class="mobile-link"
								class:is-active={active}
								aria-current={active ? 'page' : undefined}
								onclick={() => closeMenu(false)}
							>
								<span class="mobile-dot" aria-hidden="true"></span>
								<span>{item.label}</span>
							</a>
						</li>
					{/each}
				</ul>
			</nav>
		</div>
	{/if}
</div>

<style>
	.mobile-nav {
		display: flex;
		align-items: center;
	}

	.menu-toggle {
		overflow: hidden;
		transition:
			border-color var(--duration-control) var(--ease-out-expo),
			background-color var(--duration-control) var(--ease-out-expo),
			transform 480ms var(--ease-spring);
	}

	.menu-toggle:active {
		transform: scale(0.93);
	}

	.menu-icon {
		position: relative;
		display: grid;
		place-items: center;
		width: 20px;
		height: 20px;
	}

	.menu-glyph {
		display: grid;
		place-items: center;
		grid-area: 1 / 1;
		transition:
			transform 560ms var(--ease-spring),
			opacity 260ms var(--ease-out-expo);
	}

	.menu-glyph--close {
		opacity: 0;
		transform: rotate(-70deg) scale(0.4);
	}

	.menu-icon.is-open .menu-glyph--menu {
		opacity: 0;
		transform: rotate(70deg) scale(0.4);
	}

	.menu-icon.is-open .menu-glyph--close {
		opacity: 1;
		transform: rotate(0deg) scale(1);
	}

	.mobile-panel {
		position: absolute;
		top: 100%;
		left: 0;
		right: 0;
		z-index: 90;
		padding-block: 10px 20px;
		border-top: 1px solid color-mix(in srgb, var(--border) 70%, transparent);
		border-bottom: 1px solid var(--border);
		background-color: var(--canvas);
		background-image: radial-gradient(
			120% 90% at 100% 0%,
			color-mix(in srgb, var(--p2) 7%, transparent),
			transparent 60%
		);
		box-shadow: 0 28px 50px -30px color-mix(in srgb, var(--text) 34%, transparent);
		transform-origin: top center;
		animation: panel-in 480ms var(--ease-out-expo) both;
	}

	.mobile-panel ul {
		display: flex;
		flex-direction: column;
	}

	.mobile-panel li {
		opacity: 0;
		animation: item-in 560ms var(--ease-out-expo) calc(70ms + var(--i) * 42ms) both;
	}

	.mobile-link {
		display: flex;
		align-items: center;
		gap: 12px;
		min-height: 52px;
		padding: 8px var(--gutter);
		color: var(--text-secondary);
		font-family: var(--font-body);
		font-size: 16px;
		font-weight: 500;
		line-height: 1.4;
		text-decoration: none;
		transition:
			color var(--duration-control) var(--ease-out-expo),
			padding-left var(--duration-control) var(--ease-out-expo);
	}

	.mobile-link:hover,
	.mobile-link:focus-visible {
		color: var(--text);
		padding-left: calc(var(--gutter) + 4px);
	}

	.mobile-link.is-active {
		color: var(--text);
	}

	.mobile-dot {
		display: inline-block;
		width: 5px;
		height: 5px;
		flex: none;
		border-radius: 999px;
		background: var(--gradient-art);
		opacity: 0;
		transform: scale(0.4);
		transition:
			opacity 300ms var(--ease-out-expo),
			transform 500ms var(--ease-spring);
	}

	.mobile-link.is-active .mobile-dot {
		opacity: 1;
		transform: scale(1);
	}

	@keyframes panel-in {
		from {
			opacity: 0;
			transform: translate3d(0, -10px, 0) scaleY(0.96);
		}
		to {
			opacity: 1;
			transform: translate3d(0, 0, 0) scaleY(1);
		}
	}

	@keyframes item-in {
		from {
			opacity: 0;
			transform: translate3d(0, 10px, 0);
		}
		to {
			opacity: 1;
			transform: translate3d(0, 0, 0);
		}
	}

	@media (min-width: 48rem) {
		.mobile-nav {
			display: none;
		}

		.mobile-panel {
			display: none;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.mobile-panel li {
			opacity: 1;
		}
	}
</style>
