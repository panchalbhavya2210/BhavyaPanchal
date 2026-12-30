<script lang="ts">
	import { onMount } from 'svelte';
	import { RIBBON_VIEWBOX, RIBBON_OUTER_PATH } from '$lib/artwork/ribbon';

	const FIELD_SRC = '/artwork/silk-field.png';
	const VIEW_WIDTH = 800;
	const VIEW_HEIGHT = 600;
	const MAX_DISPLACEMENT_PX = 30;
	const INFLUENCE_RADIUS_PX = 220;
	const POINTER_RATE = 8.5;
	const INFLUENCE_IN_RATE = 9;
	const INFLUENCE_OUT_RATE = 5.5;

	let artworkEl = $state<HTMLDivElement | null>(null);
	let ribbonEl = $state<SVGGElement | null>(null);
	let fieldEl = $state<SVGFEImageElement | null>(null);
	let displacementEl = $state<SVGFEDisplacementMapElement | null>(null);

	onMount(() => {
		const root = artworkEl;
		const ribbon = ribbonEl;
		const fieldImageEl = fieldEl;
		const displacement = displacementEl;
		if (!root || !ribbon || !fieldImageEl || !displacement) return;
		const rootEl = root;
		const ribbonGroup = ribbon;
		const fieldImage = fieldImageEl;
		const displacementMap = displacement;
		if (
			typeof window === 'undefined' ||
			typeof window.matchMedia !== 'function' ||
			typeof IntersectionObserver === 'undefined' ||
			typeof SVGFEDisplacementMapElement === 'undefined'
		) {
			return;
		}

		const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
		const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

		let enabled = false;
		let fieldReady = false;
		let visible = true;
		let pageVisible = !document.hidden;
		let targetActive = false;
		let influence = 0;
		let currentX = 0;
		let currentY = 0;
		let targetX = 0;
		let targetY = 0;
		let userUnitsPerPx = VIEW_WIDTH / 800;
		let rafId = 0;
		let lastTimestamp = 0;
		let filterApplied = false;
		let cleanedUp = false;

		const fieldLoader = new Image();
		fieldLoader.decoding = 'async';

		function resetFilter(): void {
			influence = 0;
			displacementMap.setAttribute('scale', '0');
			if (filterApplied) {
				ribbonGroup.removeAttribute('filter');
				filterApplied = false;
			}
		}

		function applyFilterState(): void {
			const radiusUser = INFLUENCE_RADIUS_PX * userUnitsPerPx;
			const maxDispUser = MAX_DISPLACEMENT_PX * userUnitsPerPx;
			const size = Math.max(1, radiusUser * 2);
			fieldImage.setAttribute('x', (currentX - radiusUser).toFixed(2));
			fieldImage.setAttribute('y', (currentY - radiusUser).toFixed(2));
			fieldImage.setAttribute('width', size.toFixed(2));
			fieldImage.setAttribute('height', size.toFixed(2));
			displacementMap.setAttribute('scale', (2 * maxDispUser * influence).toFixed(2));
			if (!filterApplied) {
				ribbonGroup.setAttribute('filter', 'url(#hero-art-silk)');
				filterApplied = true;
			}
		}

		function stopLoop(): void {
			if (rafId) {
				cancelAnimationFrame(rafId);
				rafId = 0;
			}
			lastTimestamp = 0;
		}

		function startLoop(): void {
			if (cleanedUp || !enabled || !fieldReady || rafId || !visible || !pageVisible) return;
			lastTimestamp = 0;
			rafId = requestAnimationFrame(tick);
		}

		function tick(timestamp: number): void {
			rafId = 0;
			if (cleanedUp || !enabled || !fieldReady || !visible || !pageVisible) return;

			const dt = lastTimestamp === 0 ? 1 / 60 : Math.min(0.05, (timestamp - lastTimestamp) / 1000);
			lastTimestamp = timestamp;

			const positionFactor = 1 - Math.exp(-dt * POINTER_RATE);
			const influenceTarget = targetActive ? 1 : 0;
			const influenceFactor =
				1 - Math.exp(-dt * (targetActive ? INFLUENCE_IN_RATE : INFLUENCE_OUT_RATE));

			currentX += (targetX - currentX) * positionFactor;
			currentY += (targetY - currentY) * positionFactor;
			influence += (influenceTarget - influence) * influenceFactor;

			const settled =
				Math.abs(targetX - currentX) < 0.02 &&
				Math.abs(targetY - currentY) < 0.02 &&
				Math.abs(influenceTarget - influence) < 0.002;

			if (settled) {
				currentX = targetX;
				currentY = targetY;
				influence = influenceTarget;
				if (targetActive) {
					// Hold the bent shape at rest; the next pointer move restarts the loop.
					applyFilterState();
					lastTimestamp = 0;
					return;
				}
				resetFilter();
				lastTimestamp = 0;
				return;
			}

			applyFilterState();
			rafId = requestAnimationFrame(tick);
		}

		function deactivate(): void {
			if (!targetActive) return;
			targetActive = false;
			startLoop();
		}

		function isOverUi(target: EventTarget | null): boolean {
			return (
				target instanceof Element &&
				Boolean(target.closest('a, button, .hero-copy, .hero-footer, .hero-tech, .site-header'))
			);
		}

		function onPointerMove(event: PointerEvent): void {
			if (!enabled || event.pointerType !== 'mouse') return;
			if (isOverUi(event.target)) {
				deactivate();
				return;
			}

			const rect = rootEl.getBoundingClientRect();
			if (rect.width <= 0 || rect.height <= 0) {
				deactivate();
				return;
			}
			const inside =
				event.clientX >= rect.left &&
				event.clientX <= rect.right &&
				event.clientY >= rect.top &&
				event.clientY <= rect.bottom;
			if (!inside) {
				deactivate();
				return;
			}

			if (!targetActive) {
				// Entering the artwork: start from the pointer instead of easing across.
				currentX = ((event.clientX - rect.left) / rect.width) * VIEW_WIDTH;
				currentY = ((event.clientY - rect.top) / rect.height) * VIEW_HEIGHT;
			}
			targetX = ((event.clientX - rect.left) / rect.width) * VIEW_WIDTH;
			targetY = ((event.clientY - rect.top) / rect.height) * VIEW_HEIGHT;
			userUnitsPerPx = VIEW_WIDTH / rect.width;
			targetActive = true;
			startLoop();
		}

		function onPointerLeave(): void {
			deactivate();
		}

		function onMotionChange(): void {
			syncEnabled();
		}

		function syncEnabled(): void {
			const next = finePointerQuery.matches && !reducedMotionQuery.matches && fieldReady;
			if (next === enabled) return;
			enabled = next;
			if (!enabled) {
				targetActive = false;
				stopLoop();
				resetFilter();
			}
		}

		function onPageVisibilityChange(): void {
			pageVisible = !document.hidden;
			if (!pageVisible) stopLoop();
			else if (targetActive || influence > 0.001) startLoop();
		}

		const intersectionObserver = new IntersectionObserver(
			(entries) => {
				visible = entries[0]?.isIntersecting ?? true;
				if (!visible) stopLoop();
				else if (targetActive || influence > 0.001) startLoop();
			},
			{ threshold: 0.01 }
		);
		intersectionObserver.observe(rootEl);

		fieldLoader.onload = () => {
			if (cleanedUp) return;
			fieldReady = true;
			syncEnabled();
			if (targetActive || influence > 0.001) startLoop();
		};
		fieldLoader.onerror = () => {
			if (cleanedUp) return;
			fieldReady = false;
			syncEnabled();
		};
		fieldLoader.src = FIELD_SRC;

		window.addEventListener('pointermove', onPointerMove, { passive: true });
		window.addEventListener('pointercancel', deactivate, { passive: true });
		window.addEventListener('blur', deactivate);
		document.documentElement.addEventListener('pointerleave', onPointerLeave);
		document.addEventListener('visibilitychange', onPageVisibilityChange);
		finePointerQuery.addEventListener('change', onMotionChange);
		reducedMotionQuery.addEventListener('change', onMotionChange);

		syncEnabled();

		return () => {
			cleanedUp = true;
			stopLoop();
			intersectionObserver.disconnect();
			fieldLoader.onload = null;
			fieldLoader.onerror = null;
			window.removeEventListener('pointermove', onPointerMove);
			window.removeEventListener('pointercancel', deactivate);
			window.removeEventListener('blur', deactivate);
			document.documentElement.removeEventListener('pointerleave', onPointerLeave);
			document.removeEventListener('visibilitychange', onPageVisibilityChange);
			finePointerQuery.removeEventListener('change', onMotionChange);
			reducedMotionQuery.removeEventListener('change', onMotionChange);
			resetFilter();
		};
	});
</script>

<div class="hero-artwork" bind:this={artworkEl} aria-hidden="true">
	<svg
		class="art-svg"
		viewBox={RIBBON_VIEWBOX}
		preserveAspectRatio="xMidYMid meet"
		aria-hidden="true"
		focusable="false"
	>
		<defs>
			<linearGradient id="hero-art-gradient" x1="0" y1="1" x2="1" y2="0">
				<stop offset="0" class="art-stop-1" />
				<stop offset="0.5" class="art-stop-2" />
				<stop offset="1" class="art-stop-3" />
			</linearGradient>

			<radialGradient id="hero-art-star-glow" cx="50%" cy="50%" r="50%">
				<stop offset="0" class="art-stop-3" stop-opacity="0.32" />
				<stop offset="1" class="art-stop-3" stop-opacity="0" />
			</radialGradient>

			<filter id="hero-art-blur-wide" x="-30%" y="-30%" width="160%" height="160%">
				<feGaussianBlur stdDeviation="24" />
			</filter>

			<filter id="hero-art-blur-medium" x="-25%" y="-25%" width="150%" height="150%">
				<feGaussianBlur stdDeviation="9" />
			</filter>

			<filter id="hero-art-blur-soft" x="-25%" y="-25%" width="150%" height="150%">
				<feGaussianBlur stdDeviation="3.5" />
			</filter>

			<filter id="hero-art-grain" x="0" y="0" width="100%" height="100%">
				<feTurbulence
					type="fractalNoise"
					baseFrequency="0.8"
					numOctaves="2"
					seed="17"
					stitchTiles="stitch"
					result="noise"
				/>
				<feColorMatrix type="saturate" values="0" in="noise" result="mono" />
				<feComponentTransfer in="mono">
					<feFuncA type="table" tableValues="0 0.6" />
				</feComponentTransfer>
			</filter>

			<!-- Pointer-driven silk distortion: a 440px radial falloff field is
			     positioned at the smoothed cursor and displaces the ribbon locally. -->
			<filter
				id="hero-art-silk"
				x="0"
				y="0"
				width="800"
				height="600"
				filterUnits="userSpaceOnUse"
				primitiveUnits="userSpaceOnUse"
				color-interpolation-filters="sRGB"
			>
				<feImage
					bind:this={fieldEl}
					href={FIELD_SRC}
					x="-1000"
					y="-1000"
					width="1"
					height="1"
					preserveAspectRatio="none"
					result="field"
				/>
				<feFlood flood-color="#808080" result="neutral" />
				<feComposite in="field" in2="neutral" operator="over" result="map" />
				<feDisplacementMap
					bind:this={displacementEl}
					in="SourceGraphic"
					in2="map"
					scale="0"
					xChannelSelector="R"
					yChannelSelector="G"
				/>
			</filter>

			<clipPath id="hero-art-clip">
				<path d={RIBBON_OUTER_PATH} />
			</clipPath>
		</defs>

		<!-- Hairline orbits — decorative, revealed stroke by stroke -->
		<g class="art-orbits">
			<ellipse
				class="orbit-line orbit-line--1"
				cx="430"
				cy="306"
				rx="452"
				ry="252"
				pathLength="1"
				transform="rotate(-24 430 306)"
				fill="none"
				stroke="var(--art-orbit)"
				stroke-width="1.2"
			/>
			<path
				class="orbit-line orbit-line--2"
				d="M 40 458 C 168 276 404 168 716 206"
				pathLength="1"
				fill="none"
				stroke="var(--art-orbit)"
				stroke-width="1.1"
			/>
			<path
				class="orbit-line orbit-line--3"
				d="M 494 52 C 648 76 744 164 786 296"
				pathLength="1"
				fill="none"
				stroke="var(--art-orbit-strong)"
				stroke-width="1"
			/>
		</g>

		<!-- Full grainy gradient ribbon: outer glow, filled body, grain, crisp edge -->
		<g class="art-ribbon" bind:this={ribbonEl}>
			<path
				class="ribbon-glow ribbon-glow--wide"
				d={RIBBON_OUTER_PATH}
				fill="url(#hero-art-gradient)"
				filter="url(#hero-art-blur-wide)"
			/>
			<path
				class="ribbon-glow ribbon-glow--close"
				d={RIBBON_OUTER_PATH}
				fill="url(#hero-art-gradient)"
				filter="url(#hero-art-blur-medium)"
			/>
			<path class="ribbon-body" d={RIBBON_OUTER_PATH} fill="url(#hero-art-gradient)" />

			<g clip-path="url(#hero-art-clip)">
				<rect
					class="ribbon-grain"
					x="0"
					y="0"
					width="800"
					height="600"
					filter="url(#hero-art-grain)"
				/>
			</g>

			<path
				class="ribbon-edge"
				d={RIBBON_OUTER_PATH}
				fill="none"
				stroke="url(#hero-art-gradient)"
				stroke-width="1.4"
			/>
		</g>

		<!-- One small four-point star -->
		<g class="art-star" transform="translate(658 98)">
			<circle
				class="art-star-halo"
				r="26"
				fill="url(#hero-art-star-glow)"
				filter="url(#hero-art-blur-soft)"
			/>
			<path
				class="art-star-core"
				d="M 0 -15 C 1.5 -3.6 3.6 -1.5 15 0 C 3.6 1.5 1.5 3.6 0 15 C -1.5 3.6 -3.6 1.5 -15 0 C -3.6 -1.5 -1.5 -3.6 0 -15 Z"
				fill="var(--art-star)"
			/>
		</g>
	</svg>
</div>

<style>
	.hero-artwork {
		position: relative;
		width: 100%;
		aspect-ratio: 4 / 3;
	}

	.art-svg {
		display: block;
		width: 100%;
		height: 100%;
		overflow: hidden;
	}

	.art-stop-1 {
		stop-color: var(--p1);
	}

	.art-stop-2 {
		stop-color: var(--p2);
	}

	.art-stop-3 {
		stop-color: var(--p3);
	}

	.ribbon-glow--wide {
		opacity: var(--art-glow-opacity);
	}

	.ribbon-glow--close {
		opacity: calc(var(--art-glow-opacity) * 0.9);
	}

	.ribbon-body {
		opacity: var(--art-body-opacity);
	}

	.ribbon-grain {
		opacity: var(--art-grain-opacity);
		mix-blend-mode: var(--art-grain-blend);
	}

	.ribbon-edge {
		opacity: 0.8;
	}

	/* --- Entrance choreography (starts when the loader curtain lifts) ------- */
	.orbit-line {
		stroke-dasharray: 1;
		stroke-dashoffset: 1;
		opacity: 0;
	}

	.art-ribbon {
		opacity: 0;
		transform-box: view-box;
		transform-origin: 430px 310px;
	}

	.art-star-core {
		transform-box: fill-box;
		transform-origin: center;
		opacity: 0;
	}

	.art-star-halo {
		opacity: 0;
	}

	:global(html:not([data-intro])) .orbit-line--1 {
		animation: orbit-draw 1800ms var(--ease-out-expo) 420ms both;
	}

	:global(html:not([data-intro])) .orbit-line--2 {
		animation: orbit-draw 1700ms var(--ease-out-expo) 560ms both;
	}

	:global(html:not([data-intro])) .orbit-line--3 {
		animation: orbit-draw 1500ms var(--ease-out-expo) 700ms both;
	}

	:global(html:not([data-intro])) .art-ribbon {
		animation: ribbon-in 1500ms var(--ease-out-expo) 520ms both;
	}

	:global(html:not([data-intro])) .art-star-halo {
		animation: halo-in 1200ms var(--ease-out-expo) 980ms both;
	}

	:global(html:not([data-intro])) .art-star-core {
		animation:
			star-pop 1100ms var(--ease-spring) 980ms both,
			star-twinkle 4.6s ease-in-out 2200ms infinite alternate;
	}

	@keyframes orbit-draw {
		from {
			stroke-dashoffset: 1;
			opacity: 0;
		}
		to {
			stroke-dashoffset: 0;
			opacity: 1;
		}
	}

	@keyframes ribbon-in {
		from {
			opacity: 0;
			transform: translate(56px, 34px) scale(0.93) rotate(2.4deg);
		}
		to {
			opacity: 1;
			transform: translate(0, 0) scale(1) rotate(0deg);
		}
	}

	@keyframes halo-in {
		from {
			opacity: 0;
		}
		to {
			opacity: 1;
		}
	}

	@keyframes star-pop {
		0% {
			opacity: 0;
			transform: scale(0.2) rotate(-70deg);
		}
		100% {
			opacity: 1;
			transform: scale(1) rotate(0deg);
		}
	}

	@keyframes star-twinkle {
		from {
			opacity: 1;
			transform: scale(1) rotate(0deg);
		}
		to {
			opacity: 0.78;
			transform: scale(1.16) rotate(14deg);
		}
	}
</style>
