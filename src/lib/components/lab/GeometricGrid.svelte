<script lang="ts">
	import { mountCanvasLoop } from '$lib/tools/canvasLoop';

	let canvas = $state<HTMLCanvasElement | null>(null);
	let stageEl = $state<HTMLDivElement | null>(null);
	let density = $state(14);
	let speed = $state(1);
	let fullscreen = $state(false);
	let resetKey = $state(0);

	$effect(() => {
		if (!canvas) return;
		const cleanup = mountCanvasLoop(canvas, ({ ctx, width, height, time, pointer, reduced }) => {
			ctx.fillStyle = '#f7f7f7';
			ctx.fillRect(0, 0, width, height);
			const cols = Math.max(4, Math.min(26, Math.round(density)));
			const cell = width / cols;
			const rows = Math.max(2, Math.ceil(height / cell));
			const offsetY = (height - rows * cell) / 2;
			const t = reduced ? 0.6 : time * speed;
			for (let r = 0; r < rows; r++) {
				for (let c = 0; c < cols; c++) {
					const x = c * cell + cell / 2;
					const y = offsetY + r * cell + cell / 2;
					const wave = Math.sin(t * 0.9 + c * 0.55 + r * 0.45);
					const pointerBoost = pointer.active
						? Math.max(0, 1 - Math.hypot(x - pointer.x, y - pointer.y) / (cell * 3.5))
						: 0;
					const scale = Math.max(0.08, 0.4 + wave * 0.26 + pointerBoost * 0.35);
					const angle = t * 0.25 + c * 0.2 + r * 0.15 + pointerBoost * 1.4;
					const size = cell * scale;
					ctx.save();
					ctx.translate(x, y);
					ctx.rotate(angle);
					ctx.fillStyle =
						(c + r) % 5 === 0 ? '#875cff' : (c * 3 + r) % 4 === 0 ? '#101010' : '#d6d6d6';
					ctx.fillRect(-size / 2, -size / 2, size, size);
					if ((c + r) % 7 === 0) {
						ctx.strokeStyle = '#101010';
						ctx.lineWidth = 1;
						ctx.strokeRect(-size / 2, -size / 2, size, size);
					}
					ctx.restore();
				}
			}
			ctx.strokeStyle = 'rgba(16,16,16,0.18)';
			ctx.lineWidth = 1;
			for (let c = 0; c <= cols; c++) {
				ctx.beginPath();
				ctx.moveTo(c * cell, 0);
				ctx.lineTo(c * cell, height);
				ctx.stroke();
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
		density = 14;
		speed = 1;
		resetKey++;
	}
</script>

<svelte:window onfullscreenchange={() => (fullscreen = document.fullscreenElement === stageEl)} />

<div class="lab-toolbar">
	<div class="lab-toolbar__controls">
		<label class="lab-control"
			>Grid density <input type="range" min="6" max="26" step="1" bind:value={density} /></label
		>
		<label class="lab-control"
			>Speed <input type="range" min="0.2" max="2" step="0.1" bind:value={speed} /></label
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
			aria-label="Animated geometric grid responding to pointer"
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
