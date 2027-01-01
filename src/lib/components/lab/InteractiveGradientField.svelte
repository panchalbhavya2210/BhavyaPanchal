<script lang="ts">
	import { mountCanvasLoop } from '$lib/tools/canvasLoop';
	import { paletteColors } from '$lib/tools/canvasLoop';

	let canvas = $state<HTMLCanvasElement | null>(null);
	let stageEl = $state<HTMLDivElement | null>(null);
	let speed = $state(1);
	let scale = $state(1);
	let fullscreen = $state(false);
	let resetKey = $state(0);

	$effect(() => {
		if (!canvas) return;
		const colors = paletteColors;
		const cleanup = mountCanvasLoop(canvas, ({ ctx, width, height, time, pointer }) => {
			ctx.fillStyle = '#08070a';
			ctx.fillRect(0, 0, width, height);
			ctx.globalCompositeOperation = 'screen';
			const t = time * speed;
			for (let i = 0; i < colors.length; i++) {
				const bx = width * (0.5 + Math.sin(t * (0.18 + i * 0.05) + i * 1.7) * 0.28);
				const by = height * (0.5 + Math.cos(t * (0.14 + i * 0.04) + i * 2.1) * 0.28);
				const px = pointer.active ? (bx + pointer.x) / 2 : bx;
				const py = pointer.active ? (by + pointer.y) / 2 : by;
				const radius = Math.min(width, height) * (0.42 + (i % 2) * 0.12) * scale;
				const gradient = ctx.createRadialGradient(px, py, 0, px, py, Math.max(1, radius));
				const alpha = i === 0 ? 0.8 : 0.62;
				gradient.addColorStop(0, colors[i] + 'cc');
				gradient.addColorStop(0.45, colors[i] + '55');
				gradient.addColorStop(1, colors[i] + '00');
				ctx.globalAlpha = alpha;
				ctx.fillStyle = gradient;
				ctx.fillRect(0, 0, width, height);
			}
			ctx.globalAlpha = 1;
			ctx.globalCompositeOperation = 'source-over';
		});
		return cleanup;
	});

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
		speed = 1;
		scale = 1;
		resetKey++;
	}
</script>

<svelte:window onfullscreenchange={() => (fullscreen = document.fullscreenElement === stageEl)} />

<div class="lab-toolbar">
	<div class="lab-toolbar__controls">
		<label class="lab-control"
			>Speed <input type="range" min="0.2" max="2.2" step="0.1" bind:value={speed} /></label
		>
		<label class="lab-control"
			>Blob scale <input type="range" min="0.7" max="1.35" step="0.05" bind:value={scale} /></label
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
<div class="lab-stage" bind:this={stageEl}>
	{#key resetKey}
		<canvas
			bind:this={canvas}
			class="lab-canvas"
			aria-label="Interactive gradient field. Move pointer to steer the field."
		></canvas>
	{/key}
</div>

<style>
	.lab-canvas {
		display: block;
		width: 100%;
		height: min(62vh, 520px);
		touch-action: none;
	}
</style>
