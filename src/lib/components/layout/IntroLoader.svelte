<script lang="ts">
	import { onMount } from 'svelte';

	// Curtain exit timings (ms). The spectrum line fills immediately via CSS,
	// then the six-slat curtain lifts while the hero choreography starts.
	const EXIT_AT = 900;
	const SLAT_STAGGER = 36;
	const SLAT_MS = 620;
	const REVEAL_AFTER_EXIT = 200;
	const DONE_AFTER_EXIT = 40 + SLAT_STAGGER * 5 + SLAT_MS + 40;

	const slats = [0, 1, 2, 3, 4, 5];

	let exiting = $state(false);

	onMount(() => {
		const doc = document.documentElement;
		if (!doc.hasAttribute('data-intro')) return;

		const reduced =
			typeof window.matchMedia === 'function' &&
			window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (reduced) {
			doc.removeAttribute('data-intro');
			return;
		}

		let destroyed = false;
		let exitStarted = false;
		let revealTimer = 0;
		let doneTimer = 0;

		const exitTimer = window.setTimeout(() => {
			if (destroyed || exitStarted) return;
			exitStarted = true;
			exiting = true;
			revealTimer = window.setTimeout(() => {
				doc.removeAttribute('data-intro');
			}, REVEAL_AFTER_EXIT);
			doneTimer = window.setTimeout(() => {
				doc.removeAttribute('data-intro');
				exiting = false;
			}, DONE_AFTER_EXIT);
		}, EXIT_AT);

		return () => {
			destroyed = true;
			window.clearTimeout(exitTimer);
			window.clearTimeout(revealTimer);
			window.clearTimeout(doneTimer);
		};
	});
</script>

<div class="intro-loader" class:is-exiting={exiting} aria-hidden="true">
	<div class="intro-slats">
		{#each slats as index (index)}
			<span class="intro-slat" style={`--i:${index}`}></span>
		{/each}
	</div>

	<div class="intro-mark">
		<span class="intro-spectrum">
			<span class="intro-spectrum-fill"></span>
		</span>
	</div>
</div>

<style>
	.intro-loader {
		display: none;
		position: fixed;
		inset: 0;
		z-index: 400;
		overflow: hidden;
		pointer-events: none;
	}

	:global(html[data-intro]) .intro-loader {
		display: block;
		pointer-events: auto;
	}

	.intro-loader.is-exiting {
		display: block;
		pointer-events: auto;
	}

	/* Six full-height canvas slats form the solid curtain; each lifts upward
	   with a 36ms offset and carries its slice of the bottom gradient line. */
	.intro-slats {
		position: absolute;
		inset: 0;
		display: flex;
	}

	.intro-slat {
		position: relative;
		flex: 1 1 0;
		height: 100%;
		background-color: var(--canvas);
		transform: translate3d(0, 0, 0);
		will-change: transform;
	}

	.intro-slat::after {
		content: '';
		position: absolute;
		left: 0;
		right: 0;
		bottom: 0;
		height: 1px;
		background-image: var(--gradient-art);
		background-size: 600% 100%;
		background-position: calc(var(--i) * 20%) 0;
		opacity: 0.85;
		transition: opacity 240ms ease-out;
	}

	.intro-loader.is-exiting .intro-slat {
		transform: translate3d(0, -101%, 0);
		transition: transform 620ms var(--ease-in-out) calc(40ms + var(--i) * 36ms);
	}

	.intro-loader.is-exiting .intro-slat::after {
		opacity: 0.4;
	}

	.intro-mark {
		position: absolute;
		inset: 0;
		z-index: 1;
		display: grid;
		place-items: center;
		pointer-events: none;
		opacity: 1;
		transition:
			opacity 220ms ease-out,
			transform 420ms var(--ease-out-expo);
	}

	/* Minimal loading line: 3px tall, 7-stop spectrum. */
	.intro-spectrum {
		display: block;
		width: clamp(180px, 28vw, 300px);
		height: 3px;
		overflow: hidden;
		border-radius: 999px;
		background-color: color-mix(in srgb, var(--border) 68%, transparent);
	}

	.intro-spectrum-fill {
		display: block;
		width: 100%;
		height: 100%;
		border-radius: inherit;
		background-image: var(--gradient-art);
		transform: scaleX(0);
		transform-origin: left center;
		animation: intro-spectrum-fill 860ms var(--ease-out-expo) 60ms both;
	}

	.intro-loader.is-exiting .intro-mark {
		opacity: 0;
		transform: translate3d(0, -10px, 0);
	}

	@keyframes intro-spectrum-fill {
		from {
			transform: scaleX(0);
		}
		to {
			transform: scaleX(1);
		}
	}

	@media (max-width: 30rem) {
		.intro-spectrum {
			width: clamp(160px, 52vw, 240px);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		:global(html[data-intro]) .intro-loader {
			display: none;
		}

		.intro-loader.is-exiting {
			display: none;
		}
	}
</style>
