<script lang="ts">
	import { mountCanvasLoop } from '$lib/tools/canvasLoop';
	import { paletteColors } from '$lib/tools/canvasLoop';

	type Drop = { x: number; y: number; life: number; color: string; size: number };
	let canvas = $state<HTMLCanvasElement | null>(null);
	let stageEl = $state<HTMLDivElement | null>(null);
	let trailSize = $state(1);
	let fullscreen = $state(false);
	let resetKey = $state(0);

	$effect(() => {
		if (!canvas) return;
		const state: Drop[] = [];
		const cleanup = mountCanvasLoop(canvas, ({ ctx, width, height, time, pointer, reduced }) => {
			ctx.fillStyle = '#09090b';
			ctx.fillRect(0, 0, width, height);
			if (!reduced) {
				const targetX = pointer.active ? pointer.x : width * (0.5 + Math.sin(time * 0.7) * 0.28);
				const targetY = pointer.active ? pointer.y : height * (0.5 + Math.cos(time * 0.5) * 0.24);
				if (state.length === 0 || Math.hypot(targetX - state[0].x, targetY - state[0].y) > 3) {
					const color = paletteColors[Math.floor(time * 0.8) % paletteColors.length];
					state.unshift({ x: targetX, y: targetY, life: 1, color, size: 1 + Math.random() * 0.5 });
					if (state.length > 90) state.pop();
				}
			}
			ctx.globalCompositeOperation = 'screen';
			for (const drop of state) {
				drop.life -= 0.009;
				if (drop.life <= 0) continue;
				const radius = (22 + (1 - drop.life) * 54) * trailSize * drop.size;
				const gradient = ctx.createRadialGradient(drop.x, drop.y, 0, drop.x, drop.y, radius);
				gradient.addColorStop(
					0,
					drop.color +
						Math.round(drop.life * 160)
							.toString(16)
							.padStart(2, '0')
				);
				gradient.addColorStop(
					0.45,
					drop.color +
						Math.round(drop.life * 70)
							.toString(16)
							.padStart(2, '0')
				);
				gradient.addColorStop(1, drop.color + '00');
				ctx.fillStyle = gradient;
				ctx.beginPath();
				ctx.arc(drop.x, drop.y, radius, 0, Math.PI * 2);
				ctx.fill();
			}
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
</script>

<svelte:window onfullscreenchange={() => (fullscreen = document.fullscreenElement === stageEl)} />

<div class="lab-toolbar">
	<div class="lab-toolbar__controls">
		<label class="lab-control"
			>Trail size <input
				type="range"
				min="0.5"
				max="1.8"
				step="0.1"
				bind:value={trailSize}
			/></label
		>
	</div>
	<div class="tool-row">
		<button type="button" class="tool-btn tool-btn--sm tool-btn--ghost" onclick={() => resetKey++}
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
			aria-label="Fluid cursor trail. Move pointer or drag to paint."
		></canvas>
	{/key}
</div>

<style>
	.lab-canvas {
		display: block;
		width: 100%;
		height: min(62vh, 520px);
		touch-action: none;
		cursor: crosshair;
	}
</style>
