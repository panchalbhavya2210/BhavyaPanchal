<script lang="ts">
	import ArrowDown from '@lucide/svelte/icons/arrow-down';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import Mail from '@lucide/svelte/icons/mail';
	import { magnetic } from '$lib/actions/magnetic';

	type IconName = 'down' | 'right' | 'up-right' | 'mail';

	let {
		href,
		label,
		variant = 'primary',
		icon = 'right',
		external = false,
		className = '',
		style,
		type = 'button',
		disabled = false,
		download
	}: {
		href?: string;
		label: string;
		variant?: 'primary' | 'secondary';
		icon?: IconName;
		external?: boolean;
		className?: string;
		style?: string;
		type?: 'button' | 'submit' | 'reset';
		disabled?: boolean;
		download?: string | boolean;
	} = $props();

	const icons = {
		down: ArrowDown,
		right: ArrowRight,
		'up-right': ArrowUpRight,
		mail: Mail
	} as const;

	const animated = $derived(icon !== 'mail');
</script>

{#snippet content()}
	<span class="action-link__spot" aria-hidden="true"></span>
	<span class="action-link__label">{label}</span>
	<span class="action-link__icon" aria-hidden="true">
		{#if animated}
			{@const GlyphA = icons[icon]}
			<span class="action-link__glyph action-link__glyph--a">
				<GlyphA size={18} strokeWidth={1.9} />
			</span>
			<span class="action-link__glyph action-link__glyph--b">
				<GlyphA size={18} strokeWidth={1.9} />
			</span>
		{:else}
			<span class="action-link__glyph">
				<Mail size={17} strokeWidth={1.8} />
			</span>
		{/if}
	</span>
{/snippet}

{#if href}
	<a
		class="action-link action-link--{variant} {className}"
		{href}
		{style}
		{download}
		target={external ? '_blank' : undefined}
		rel={external ? 'noopener noreferrer' : undefined}
		data-icon={icon}
		use:magnetic
	>
		{@render content()}
	</a>
{:else}
	<button
		{type}
		class="action-link action-link--{variant} {className}"
		{style}
		{disabled}
		data-icon={icon}
		use:magnetic
	>
		{@render content()}
	</button>
{/if}

<style>
	.action-link {
		--pull-x: 0px;
		--pull-y: 0px;
		--glow-x: 50%;
		--glow-y: 50%;
		position: relative;
		isolation: isolate;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 14px;
		min-height: 56px;
		padding: 7px 8px 7px 26px;
		overflow: hidden;
		border: 1px solid transparent;
		border-radius: 999px;
		font-family: var(--font-body);
		font-size: 15px;
		font-weight: 550;
		line-height: 1.3;
		letter-spacing: -0.012em;
		white-space: nowrap;
		text-decoration: none;
		-webkit-tap-highlight-color: transparent;
		transform: translate3d(var(--pull-x), var(--pull-y), 0);
		transition:
			transform 480ms var(--ease-out-expo),
			background-color 360ms var(--ease-out-expo),
			border-color 360ms var(--ease-out-expo),
			color 360ms var(--ease-out-expo),
			box-shadow 480ms var(--ease-out-expo);
		will-change: transform;
	}

	.action-link__spot {
		position: absolute;
		inset: 0;
		z-index: -1;
		border-radius: inherit;
		opacity: 0;
		pointer-events: none;
		background: radial-gradient(
			130px circle at var(--glow-x) var(--glow-y),
			color-mix(in srgb, var(--canvas) 26%, transparent),
			transparent 65%
		);
		transition: opacity 360ms var(--ease-out-expo);
	}

	.action-link__label {
		position: relative;
		z-index: 1;
	}

	.action-link__icon {
		position: relative;
		z-index: 1;
		display: grid;
		place-items: center;
		width: 42px;
		height: 42px;
		flex: none;
		overflow: hidden;
		border-radius: 999px;
		transition:
			background-color 360ms var(--ease-out-expo),
			color 360ms var(--ease-out-expo),
			transform 620ms var(--ease-spring);
	}

	.action-link__glyph {
		display: grid;
		place-items: center;
		transition:
			transform 560ms var(--ease-out-expo),
			opacity 300ms var(--ease-out-expo);
	}

	.action-link__glyph--a,
	.action-link__glyph--b {
		grid-area: 1 / 1;
	}

	.action-link[data-icon='up-right'] .action-link__glyph--b {
		transform: translate3d(-140%, 140%, 0);
	}

	.action-link[data-icon='down'] .action-link__glyph--b {
		transform: translate3d(0, -150%, 0);
	}

	.action-link[data-icon='right'] .action-link__glyph--b {
		transform: translate3d(-150%, 0, 0);
	}

	.action-link:hover,
	.action-link:focus-visible {
		transform: translate3d(var(--pull-x), calc(var(--pull-y) - 2px), 0) scale(1.015);
	}

	.action-link:hover .action-link__spot,
	.action-link:focus-visible .action-link__spot {
		opacity: 1;
	}

	.action-link:hover .action-link__icon,
	.action-link:focus-visible .action-link__icon {
		transform: scale(1.04);
	}

	.action-link:hover .action-link__glyph--a,
	.action-link:focus-visible .action-link__glyph--a {
		opacity: 0.85;
	}

	.action-link[data-icon='up-right']:hover .action-link__glyph--a,
	.action-link[data-icon='up-right']:focus-visible .action-link__glyph--a {
		transform: translate3d(140%, -140%, 0);
	}

	.action-link[data-icon='down']:hover .action-link__glyph--a,
	.action-link[data-icon='down']:focus-visible .action-link__glyph--a {
		transform: translate3d(0, 150%, 0);
	}

	.action-link[data-icon='right']:hover .action-link__glyph--a,
	.action-link[data-icon='right']:focus-visible .action-link__glyph--a {
		transform: translate3d(150%, 0, 0);
	}

	.action-link:hover .action-link__glyph--b,
	.action-link:focus-visible .action-link__glyph--b {
		transform: translate3d(0, 0, 0);
	}

	.action-link:hover .action-link__glyph:not(.action-link__glyph--a),
	.action-link:focus-visible .action-link__glyph:not(.action-link__glyph--a) {
		transform: scale(1.08);
	}

	.action-link:active {
		transform: translate3d(0, 0, 0) scale(0.965);
		transition-duration: 140ms;
	}

	.action-link:disabled {
		opacity: 0.68;
		pointer-events: none;
	}

	.action-link:focus-visible {
		outline: 2px solid var(--focus);
		outline-offset: 4px;
	}

	/* Primary — high-contrast capsule with a glass icon chip */
	.action-link--primary {
		color: var(--canvas);
		background-color: var(--text);
		box-shadow:
			inset 0 0 0 1px color-mix(in srgb, var(--canvas) 12%, transparent),
			inset 0 1px 0 0 color-mix(in srgb, var(--canvas) 28%, transparent),
			0 20px 40px -22px color-mix(in srgb, var(--text) 55%, transparent);
	}

	.action-link--primary .action-link__icon {
		color: var(--canvas);
		background-color: color-mix(in srgb, var(--canvas) 14%, transparent);
		box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--canvas) 18%, transparent);
	}

	.action-link--primary:hover,
	.action-link--primary:focus-visible {
		background-color: color-mix(in srgb, var(--text) 93%, var(--canvas));
		box-shadow:
			inset 0 0 0 1px color-mix(in srgb, var(--canvas) 14%, transparent),
			inset 0 1px 0 0 color-mix(in srgb, var(--canvas) 34%, transparent),
			0 26px 48px -22px color-mix(in srgb, var(--text) 62%, transparent);
	}

	.action-link--primary:hover .action-link__icon,
	.action-link--primary:focus-visible .action-link__icon {
		background-color: color-mix(in srgb, var(--canvas) 24%, transparent);
	}

	/* Secondary — frosted capsule that inverts its icon chip on hover */
	.action-link--secondary {
		color: var(--text);
		background-color: color-mix(in srgb, var(--canvas) 62%, transparent);
		border-color: color-mix(in srgb, var(--border-interactive) 55%, var(--border));
		-webkit-backdrop-filter: blur(18px) saturate(1.4);
		backdrop-filter: blur(18px) saturate(1.4);
		box-shadow:
			inset 0 1px 0 color-mix(in srgb, var(--canvas) 70%, transparent),
			0 16px 32px -24px color-mix(in srgb, var(--text) 30%, transparent);
	}

	.action-link--secondary .action-link__spot {
		background: radial-gradient(
			120px circle at var(--glow-x) var(--glow-y),
			color-mix(in srgb, var(--text) 10%, transparent),
			transparent 65%
		);
	}

	.action-link--secondary .action-link__icon {
		background-color: var(--surface-raised);
		color: var(--text);
		box-shadow: inset 0 0 0 1px var(--border);
	}

	.action-link--secondary:hover,
	.action-link--secondary:focus-visible {
		border-color: color-mix(in srgb, var(--text) 55%, var(--border));
		background-color: color-mix(in srgb, var(--canvas) 88%, transparent);
	}

	.action-link--secondary:hover .action-link__icon,
	.action-link--secondary:focus-visible .action-link__icon {
		background-color: var(--text);
		color: var(--canvas);
		box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--canvas) 12%, transparent);
	}

	@media (max-width: 47.999rem) {
		.action-link {
			gap: 10px;
			min-height: 52px;
			padding: 6px 7px 6px 18px;
			font-size: 14px;
		}

		.action-link__icon {
			width: 38px;
			height: 38px;
		}
	}

	@media (min-width: 48rem) and (max-width: 63.999rem) {
		.action-link {
			gap: 10px;
			min-height: 52px;
			padding: 6px 7px 6px 20px;
			font-size: 14px;
		}

		.action-link__icon {
			width: 38px;
			height: 38px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.action-link {
			transform: none !important;
		}

		.action-link__glyph--b {
			display: none;
		}

		.action-link__glyph--a {
			transform: none !important;
			opacity: 1 !important;
		}
	}

	@media (forced-colors: active) {
		.action-link {
			border-color: ButtonText;
		}

		.action-link__icon {
			border: 1px solid ButtonText;
		}
	}
</style>
