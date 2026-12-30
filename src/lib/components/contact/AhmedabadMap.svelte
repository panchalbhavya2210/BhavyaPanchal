<script lang="ts">
	import Minus from '@lucide/svelte/icons/minus';
	import Plus from '@lucide/svelte/icons/plus';
	import RotateCcw from '@lucide/svelte/icons/rotate-ccw';

	const uid = $props.id();
	const gridId = `${uid}-grid`;
	const markerGradientId = `${uid}-marker`;

	const CENTER_X = 400;
	const CENTER_Y = 260;
	const MAX_ZOOM = 2.6;
	const MIN_ZOOM = 1;

	let zoom = $state(1);
	let panX = $state(0);
	let panY = $state(0);
	let dragging = $state(false);
	let pointerId: number | null = null;
	let lastPoint = { x: 0, y: 0 };

	const minorRoads = [
		'M 115 112 L 305 92',
		'M 120 154 L 330 132',
		'M 126 196 L 350 174',
		'M 134 238 L 360 218',
		'M 150 280 L 365 262',
		'M 168 322 L 370 305',
		'M 196 364 L 360 350',
		'M 342 78 L 366 434',
		'M 392 66 L 414 428',
		'M 446 82 L 462 396',
		'M 498 196 L 668 166',
		'M 506 238 L 682 208',
		'M 512 280 L 696 252',
		'M 518 322 L 704 296',
		'M 520 364 L 688 342',
		'M 400 342 L 568 320',
		'M 586 292 L 732 352',
		'M 580 338 L 738 392',
		'M 552 104 C 596 144 610 188 596 244',
		'M 666 112 C 702 158 716 214 702 274',
		'M 236 152 C 218 220 220 290 242 350',
		'M 312 126 C 288 188 286 262 302 328',
		'M 262 396 C 336 416 410 422 482 408',
		'M 318 440 C 396 458 476 456 550 436',
		'M 570 116 L 636 78',
		'M 620 120 L 694 94',
		'M 148 418 L 214 456',
		'M 208 66 L 266 48'
	];

	const neighborhoodLabels = [
		{ x: 508, y: 126, label: 'Chandkheda' },
		{ x: 306, y: 218, label: 'Sabarmati' },
		{ x: 250, y: 300, label: 'Navrangpura' },
		{ x: 592, y: 314, label: 'Maninagar' },
		{ x: 186, y: 448, label: 'Sarkhej' },
		{ x: 636, y: 188, label: 'Naroda' }
	];

	function clampPan() {
		const limit = 180 * (zoom - 1);
		panX = Math.min(limit, Math.max(-limit, panX));
		panY = Math.min(limit, Math.max(-limit, panY));
	}

	function setZoom(next: number) {
		const clamped = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Math.round(next * 100) / 100));
		if (clamped === zoom) return;
		if (zoom > 1 && clamped > 1) {
			panX = (panX * clamped) / zoom;
			panY = (panY * clamped) / zoom;
		}
		zoom = clamped;
		if (zoom === 1) {
			panX = 0;
			panY = 0;
		}
		clampPan();
	}

	function zoomIn() {
		setZoom(zoom + 0.25);
	}

	function zoomOut() {
		setZoom(zoom - 0.25);
	}

	function resetMap() {
		zoom = 1;
		panX = 0;
		panY = 0;
	}

	function onPointerDown(event: PointerEvent) {
		if (event.pointerType === 'mouse' && event.button !== 0) return;
		if ((event.target as Element | null)?.closest?.('.map-controls')) return;
		if (zoom <= 1) return;
		dragging = true;
		pointerId = event.pointerId;
		lastPoint = { x: event.clientX, y: event.clientY };
		(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
	}

	function onPointerMove(event: PointerEvent) {
		if (!dragging || pointerId !== event.pointerId) return;
		const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
		if (rect.width <= 0) return;
		const unitsPerPx = 800 / rect.width;
		const dx = (event.clientX - lastPoint.x) * unitsPerPx;
		const dy = (event.clientY - lastPoint.y) * unitsPerPx;
		lastPoint = { x: event.clientX, y: event.clientY };
		panX += dx;
		panY += dy;
		clampPan();
	}

	function onPointerUp(event: PointerEvent) {
		if (pointerId !== event.pointerId) return;
		dragging = false;
		pointerId = null;
	}

	function onKeydown(event: KeyboardEvent) {
		const panStep = 26;
		if (event.key === '+' || event.key === '=') {
			event.preventDefault();
			zoomIn();
		} else if (event.key === '-' || event.key === '_') {
			event.preventDefault();
			zoomOut();
		} else if (event.key === '0') {
			event.preventDefault();
			resetMap();
		} else if (event.key === 'ArrowLeft') {
			event.preventDefault();
			panX -= panStep;
			clampPan();
		} else if (event.key === 'ArrowRight') {
			event.preventDefault();
			panX += panStep;
			clampPan();
		} else if (event.key === 'ArrowUp') {
			event.preventDefault();
			panY -= panStep;
			clampPan();
		} else if (event.key === 'ArrowDown') {
			event.preventDefault();
			panY += panStep;
			clampPan();
		}
	}

	function pointerPan(node: HTMLElement) {
		const down = (event: Event) => onPointerDown(event as PointerEvent);
		const move = (event: Event) => onPointerMove(event as PointerEvent);
		const up = (event: Event) => onPointerUp(event as PointerEvent);
		node.addEventListener('pointerdown', down);
		node.addEventListener('pointermove', move);
		node.addEventListener('pointerup', up);
		node.addEventListener('pointercancel', up);
		return {
			destroy() {
				node.removeEventListener('pointerdown', down);
				node.removeEventListener('pointermove', move);
				node.removeEventListener('pointerup', up);
				node.removeEventListener('pointercancel', up);
			}
		};
	}
</script>

<div class="map-frame">
	<div class="map-stage" class:is-zoomed={zoom > 1} class:is-dragging={dragging} use:pointerPan>
		<svg
			class="map-svg"
			viewBox="0 0 800 520"
			preserveAspectRatio="xMidYMid slice"
			role="img"
			aria-label="Stylised monochrome map of Ahmedabad showing the Sabarmati river, ring road, city neighbourhoods and a city-level location marker."
			focusable="false"
		>
			<defs>
				<pattern id={gridId} width="22" height="22" patternUnits="userSpaceOnUse">
					<circle cx="1" cy="1" r="0.8" class="map-grid-dot" />
				</pattern>
				<linearGradient id={markerGradientId} x1="0" y1="1" x2="1" y2="0">
					<stop offset="0" class="map-stop map-stop--1" />
					<stop offset="0.5" class="map-stop map-stop--2" />
					<stop offset="1" class="map-stop map-stop--3" />
				</linearGradient>
			</defs>

			<rect x="-300" y="-300" width="1400" height="1120" fill={`url(#${gridId})`} />

			<g
				transform={`translate(${CENTER_X + panX} ${CENTER_Y + panY}) scale(${zoom}) translate(${-CENTER_X} ${-CENTER_Y})`}
			>
				<!-- Sabarmati river corridor (abstracted) -->
				<path
					class="map-river"
					d="M 548 -140 C 506 12 520 88 476 164 C 432 240 377 283 350 354 C 325 421 331 495 304 660"
				/>
				<path
					class="map-river-line"
					d="M 548 -140 C 506 12 520 88 476 164 C 432 240 377 283 350 354 C 325 421 331 495 304 660"
				/>

				<!-- Soft park / open-space shapes -->
				<path
					class="map-park"
					d="M 560 392 C 606 380 654 392 690 430 C 652 452 604 456 566 438 C 548 430 546 404 560 392 Z"
				/>
				<path
					class="map-park"
					d="M 152 122 C 192 102 246 100 282 118 C 256 146 202 158 160 148 C 146 144 142 132 152 122 Z"
				/>

				<!-- Major roads and ring road -->
				<g class="map-roads">
					<path
						class="map-road-major"
						d="M -80 176 C 110 152 286 156 452 138 C 592 122 696 80 880 24"
					/>
					<path
						class="map-road-major"
						d="M 64 590 C 132 462 214 386 284 330 C 366 264 480 236 620 246 C 720 252 800 226 884 184"
					/>
					<path class="map-road-major" d="M 86 70 C 220 196 352 344 444 520" />
					<path class="map-road-major" d="M 650 -40 C 604 118 560 268 520 560" />
					<path
						class="map-road-ring"
						d="M 144 252 C 184 106 350 34 558 54 C 716 70 796 174 738 304 C 680 436 478 498 306 472 C 168 450 108 354 144 252 Z"
					/>
				</g>

				<!-- Secondary street network -->
				<g class="map-roads-minor">
					{#each minorRoads as road (road)}
						<path d={road} />
					{/each}
				</g>

				<!-- Neighbourhood labels, city-level only -->
				<g>
					{#each neighborhoodLabels as item (item.label)}
						<text class="map-label" x={item.x} y={item.y}>{item.label}</text>
					{/each}
				</g>

				<!-- Location marker: today's palette gradient + pulse -->
				<g transform="translate(456 274)">
					<circle
						class="map-marker-pulse"
						r="16"
						stroke={`url(#${markerGradientId})`}
						stroke-width="1.4"
					/>
					<circle
						class="map-marker-pulse map-marker-pulse--delay"
						r="16"
						stroke={`url(#${markerGradientId})`}
						stroke-width="1.2"
					/>
					<circle r="22" class="map-marker-halo" fill={`url(#${markerGradientId})`} />
					<circle r="8" fill={`url(#${markerGradientId})`} />
					<circle r="2.6" class="map-marker-core" />
				</g>
			</g>
		</svg>

		<div class="map-badge">
			<span class="map-badge-dot" aria-hidden="true"></span>
			<span class="map-badge-copy">
				<span class="map-badge-title">Ahmedabad, Gujarat</span>
				<span class="map-badge-sub">City-level location only</span>
			</span>
		</div>

		<div
			class="map-controls"
			role="group"
			aria-label="Map controls. Zoom in, zoom out or reset; use arrow keys to pan and plus or minus to zoom."
		>
			<button
				type="button"
				class="map-control"
				aria-label="Zoom in"
				disabled={zoom >= MAX_ZOOM}
				onclick={zoomIn}
				onkeydown={onKeydown}
			>
				<Plus size={17} strokeWidth={1.8} aria-hidden="true" />
			</button>
			<button
				type="button"
				class="map-control"
				aria-label="Zoom out"
				disabled={zoom <= MIN_ZOOM}
				onclick={zoomOut}
				onkeydown={onKeydown}
			>
				<Minus size={17} strokeWidth={1.8} aria-hidden="true" />
			</button>
			<button
				type="button"
				class="map-control"
				aria-label="Reset map view"
				disabled={zoom <= MIN_ZOOM && panX === 0 && panY === 0}
				onclick={resetMap}
				onkeydown={onKeydown}
			>
				<RotateCcw size={15} strokeWidth={1.8} aria-hidden="true" />
			</button>
		</div>
	</div>
</div>

<style>
	.map-frame {
		width: 100%;
	}

	.map-stage {
		position: relative;
		aspect-ratio: 8 / 5;
		overflow: hidden;
		border: 1px solid var(--border);
		border-radius: 18px;
		background-color: color-mix(in srgb, var(--surface) 62%, var(--canvas));
		cursor: default;
		touch-action: none;
		user-select: none;
	}

	.map-stage.is-zoomed {
		cursor: grab;
	}

	.map-stage.is-dragging {
		cursor: grabbing;
	}

	.map-svg {
		display: block;
		width: 100%;
		height: 100%;
	}

	.map-grid-dot {
		fill: var(--border);
		opacity: 0.6;
	}

	.map-river {
		fill: none;
		stroke: color-mix(in srgb, var(--border-interactive) 32%, transparent);
		stroke-width: 26;
		stroke-linecap: round;
	}

	.map-river-line {
		fill: none;
		stroke: var(--border-interactive);
		stroke-width: 1;
		stroke-linecap: round;
		opacity: 0.38;
	}

	.map-park {
		fill: color-mix(in srgb, var(--text) 5%, transparent);
		stroke: var(--border);
		stroke-width: 1;
	}

	.map-road-major {
		fill: none;
		stroke: var(--border-interactive);
		stroke-width: 2.4;
		stroke-linecap: round;
		opacity: 0.55;
	}

	.map-road-ring {
		fill: none;
		stroke: var(--border-interactive);
		stroke-width: 2.8;
		stroke-linecap: round;
		opacity: 0.48;
	}

	.map-roads-minor path {
		fill: none;
		stroke: var(--border);
		stroke-width: 1.2;
		stroke-linecap: round;
		opacity: 0.9;
	}

	.map-label {
		fill: var(--text-muted);
		font-family: var(--font-mono);
		font-size: 9px;
		font-weight: 400;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		opacity: 0.8;
		pointer-events: none;
	}

	.map-stop--1 {
		stop-color: var(--p1);
	}

	.map-stop--2 {
		stop-color: var(--p2);
	}

	.map-stop--3 {
		stop-color: var(--p3);
	}

	.map-marker-pulse {
		fill: none;
		transform-box: fill-box;
		transform-origin: center;
		opacity: 0;
		animation: map-pulse 3.2s var(--ease-out-expo) infinite;
		pointer-events: none;
	}

	.map-marker-pulse--delay {
		animation-delay: -1.6s;
	}

	.map-marker-halo {
		opacity: 0.2;
	}

	.map-marker-core {
		fill: var(--canvas);
	}

	.map-badge {
		position: absolute;
		top: 16px;
		left: 16px;
		display: inline-flex;
		align-items: center;
		gap: 10px;
		padding: 9px 13px;
		border: 1px solid color-mix(in srgb, var(--border-interactive) 45%, var(--border));
		border-radius: 12px;
		background-color: color-mix(in srgb, var(--canvas) 76%, transparent);
		-webkit-backdrop-filter: blur(14px) saturate(1.4);
		backdrop-filter: blur(14px) saturate(1.4);
		box-shadow: 0 14px 30px -24px color-mix(in srgb, var(--text) 45%, transparent);
		pointer-events: none;
	}

	.map-badge-dot {
		width: 8px;
		height: 8px;
		flex: none;
		border-radius: 999px;
		background: var(--gradient-art);
		box-shadow: 0 0 0 4px color-mix(in srgb, var(--p2) 18%, transparent);
	}

	.map-badge-copy {
		display: flex;
		flex-direction: column;
		gap: 1px;
	}

	.map-badge-title {
		color: var(--text);
		font-family: var(--font-display);
		font-size: 13px;
		font-weight: 500;
		line-height: 1.25;
		letter-spacing: -0.015em;
	}

	.map-badge-sub {
		color: var(--text-secondary);
		font-family: var(--font-mono);
		font-size: 9.5px;
		line-height: 1.4;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.map-controls {
		position: absolute;
		right: 14px;
		bottom: 14px;
		display: flex;
		gap: 6px;
	}

	.map-control {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 38px;
		height: 38px;
		padding: 0;
		border: 1px solid color-mix(in srgb, var(--border-interactive) 45%, var(--border));
		border-radius: 999px;
		background-color: color-mix(in srgb, var(--canvas) 80%, transparent);
		-webkit-backdrop-filter: blur(12px) saturate(1.4);
		backdrop-filter: blur(12px) saturate(1.4);
		color: var(--text);
		cursor: pointer;
		transition:
			background-color 280ms var(--ease-out-expo),
			border-color 280ms var(--ease-out-expo),
			transform 460ms var(--ease-spring);
	}

	.map-control:hover:not(:disabled),
	.map-control:focus-visible:not(:disabled) {
		border-color: var(--text);
		background-color: var(--surface-raised);
		transform: translateY(-1px);
	}

	.map-control:active:not(:disabled) {
		transform: scale(0.94);
	}

	.map-control:disabled {
		opacity: 0.36;
		cursor: default;
	}

	@keyframes map-pulse {
		0% {
			transform: scale(0.55);
			opacity: 0.85;
		}
		100% {
			transform: scale(2.6);
			opacity: 0;
		}
	}

	@media (max-width: 30rem) {
		.map-badge {
			top: 12px;
			left: 12px;
			padding: 8px 11px;
		}

		.map-controls {
			right: 12px;
			bottom: 12px;
		}

		.map-control {
			width: 40px;
			height: 40px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.map-marker-pulse {
			animation: none;
			opacity: 0.4;
		}

		.map-marker-pulse--delay {
			display: none;
		}

		.map-control {
			transition: none;
		}
	}
</style>
