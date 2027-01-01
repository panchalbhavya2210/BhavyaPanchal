<script lang="ts">
	import { mountCanvasLoop } from '$lib/tools/canvasLoop';

	let canvas = $state<HTMLCanvasElement | null>(null);
	let stageEl = $state<HTMLDivElement | null>(null);
	let noiseAmount = $state(0.45);
	let grain = $state(1);
	let seed = $state(7);
	let resetKey = $state(0);
	let fullscreen = $state(false);

	function noise(x: number, y: number, s: number): number {
		const n = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453;
		return n - Math.floor(n);
	}

	$effect(() => {
		if (!canvas) return;
		const currentSeed = seed;
		const cleanup = mountCanvasLoop(canvas, ({ ctx, width, height, pointer, time }) => {
			const grad = ctx.createLinearGradient(0, 0, width, height);
			grad.addColorStop(0, '#ff8958');
			grad.addColorStop(0.45, '#e94e9b');
			grad.addColorStop(1, '#4338ca');
			ctx.fillStyle = grad;
			ctx.fillRect(0, 0, width, height);

			const cx = pointer.active ? pointer.x : width * 0.5;
			const cy = pointer.active ? pointer.y : height * 0.5;
			const light = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(width, height) * 0.7);
			light.addColorStop(0, `rgba(255,255,255,${0.28 * noiseAmount})`);
			light.addColorStop(1, 'rgba(255,255,255,0)');
			ctx.fillStyle = light;
			ctx.fillRect(0, 0, width, height);

			const cell = 3;
			const cols = Math.ceil(width / cell);
			const rows = Math.ceil(height / cell);
			const opacity = noiseAmount * 0.55;
			for (let y = 0; y < rows; y++) {
				for (let x = 0; x < cols; x++) {
					const v = noise(x * grain, y * grain, currentSeed + Math.floor(time * 0.15));
					if (v > 0.56) {
						ctx.fillStyle = `rgba(255,255,255,${(v - 0.56) * opacity})`;
						ctx.fillRect(x * cell, y * cell, cell, cell);
					} else if (v < 0.08) {
						ctx.fillStyle = `rgba(0,0,0,${(0.08 - v) * opacity})`;
						ctx.fillRect(x * cell, y * cell, cell, cell);
					}
				}
			}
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
		noiseAmount = 0.45;
		grain = 1;
		seed = 7;
		resetKey++;
	}
</script>

<svelte:window onfullscreenchange={() => (fullscreen = document.fullscreenElement === stageEl)} />

<div class="lab-toolbar">
	<div class="lab-toolbar__controls">
		<label class="lab-control"
			>Noise <input type="range" min="0" max="1" step="0.05" bind:value={noiseAmount} /></label
		>
		<label class="lab-control"
			>Grain <input type="range" min="0.5" max="3" step="0.25" bind:value={grain} /></label
		>
		<button
			type="button"
			class="tool-btn tool-btn--sm tool-btn--ghost"
			onclick={() => (seed = Math.floor(Math.random() * 999) + 1)}>New seed</button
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
			aria-label="Noise modulated gradient field. Move pointer to shift the light."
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
