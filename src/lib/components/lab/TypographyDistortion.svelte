<script lang="ts">
	let displacement = $state(14);
	let pointerX = $state(0.5);
	let pointerY = $state(0.5);
	let stageEl = $state<HTMLDivElement | null>(null);
	let fullscreen = $state(false);

	function onPointerMove(event: PointerEvent) {
		const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
		pointerX = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
		pointerY = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
	}

	const scale = $derived(displacement + (pointerX + pointerY) * 45);

	async function toggleFullscreen() {
		if (!stageEl) return;
		try {
			if (document.fullscreenElement === stageEl) await document.exitFullscreen();
			else await stageEl.requestFullscreen();
		} catch {
			fullscreen = !fullscreen;
		}
	}

	function reset() {
		displacement = 14;
		pointerX = 0.5;
		pointerY = 0.5;
	}
</script>

<svelte:window onfullscreenchange={() => (fullscreen = document.fullscreenElement === stageEl)} />

<div class="lab-toolbar">
	<div class="lab-toolbar__controls">
		<label class="lab-control"
			>Displace <input type="range" min="0" max="50" step="1" bind:value={displacement} /></label
		>
	</div>
	<div class="tool-row">
		<button type="button" class="tool-btn tool-btn--sm tool-btn--ghost" onclick={reset}
			>Reset</button
		>
		<button type="button" class="tool-btn tool-btn--sm tool-btn--ghost" onclick={toggleFullscreen}
			>{fullscreen ? 'Exit fullscreen' : 'Fullscreen'}</button
		>
	</div>
</div>
<div
	class="lab-stage distort-stage"
	bind:this={stageEl}
	onpointermove={onPointerMove}
	role="img"
	aria-label="Typography distortion experiment with SVG displacement filter"
>
	<svg viewBox="0 0 900 420" class="distort-svg" aria-hidden="true">
		<defs>
			<filter id="type-distort" x="-15%" y="-25%" width="130%" height="150%">
				<feTurbulence
					type="fractalNoise"
					baseFrequency="0.008 0.024"
					numOctaves="2"
					seed="6"
					result="noise"
				>
					<animate
						attributeName="baseFrequency"
						dur="12s"
						values="0.008 0.024;0.014 0.036;0.008 0.024"
						repeatCount="indefinite"
					/>
				</feTurbulence>
				<feDisplacementMap
					in="SourceGraphic"
					in2="noise"
					{scale}
					xChannelSelector="R"
					yChannelSelector="G"
				/>
			</filter>
		</defs>
		<text
			x="450"
			y="225"
			text-anchor="middle"
			dominant-baseline="middle"
			class="distort-text"
			filter="url(#type-distort)">DISTORT</text
		>
	</svg>
	<div class="distort-meta">
		<span>Pointer X: {(pointerX * 100).toFixed(0)}%</span>
		<span>Pointer Y: {(pointerY * 100).toFixed(0)}%</span>
	</div>
</div>

<style>
	.distort-stage {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		min-height: min(58vh, 470px);
		background:
			radial-gradient(
				circle at 50% 40%,
				color-mix(in srgb, var(--p1) 18%, transparent),
				transparent 62%
			),
			var(--canvas);
		touch-action: pan-y;
	}
	.distort-svg {
		width: 100%;
		height: auto;
		max-height: 430px;
	}
	.distort-text {
		font-family: var(--font-display);
		font-size: 158px;
		font-weight: 700;
		letter-spacing: -0.07em;
		fill: var(--text);
	}
	.distort-meta {
		display: flex;
		gap: 18px;
		padding-bottom: 14px;
		color: var(--text-muted);
		font-family: var(--font-mono);
		font-size: 10.5px;
		letter-spacing: 0.05em;
		text-transform: uppercase;
	}
	@media (prefers-reduced-motion: reduce) {
		.distort-svg animate {
			display: none;
		}
	}
</style>
