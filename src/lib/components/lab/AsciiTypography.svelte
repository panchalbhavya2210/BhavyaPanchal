<script lang="ts">
	import { mountCanvasLoop } from '$lib/tools/canvasLoop';

	let canvas = $state<HTMLCanvasElement | null>(null);
	let stageEl = $state<HTMLDivElement | null>(null);
	let charset = $state<'standard' | 'dense' | 'blocks'>('standard');
	let speed = $state(1);
	let fullscreen = $state(false);
	let resetKey = $state(0);

	const charsets = {
		standard: ' .:-=+*#%@',
		dense: ' ·•○●◆◇▪▫─│┌┐└┘',
		blocks: ' ░▒▓█'
	} as const;

	$effect(() => {
		if (!canvas) return;
		const sampleCanvas = document.createElement('canvas');
		const sampleCtx = sampleCanvas.getContext('2d');
		const cleanup = mountCanvasLoop(canvas, ({ ctx, width, height, time, pointer }) => {
			ctx.fillStyle = '#070709';
			ctx.fillRect(0, 0, width, height);
			const cols = Math.max(36, Math.min(90, Math.round(width / 10)));
			const rows = Math.max(14, Math.min(36, Math.round(height / 18)));
			const cellW = width / cols;
			const cellH = height / rows;
			const font = `700 ${Math.ceil(cellH * 1.05)}px 'Geist Mono', monospace`;
			if (!sampleCtx) return;
			sampleCanvas.width = cols;
			sampleCanvas.height = rows;
			sampleCtx.fillStyle = '#000';
			sampleCtx.fillRect(0, 0, cols, rows);
			sampleCtx.fillStyle = '#fff';
			sampleCtx.font = `900 ${Math.floor(rows * 0.95)}px 'Space Grotesk', sans-serif`;
			sampleCtx.textAlign = 'center';
			sampleCtx.textBaseline = 'middle';
			sampleCtx.fillText('ASCII', cols / 2, rows / 2 + rows * 0.03);
			const data = sampleCtx.getImageData(0, 0, cols, rows).data;
			ctx.font = font;
			ctx.textAlign = 'center';
			ctx.textBaseline = 'middle';
			const chars = charsets[charset];
			for (let r = 0; r < rows; r++) {
				for (let c = 0; c < cols; c++) {
					const alpha = data[(r * cols + c) * 4];
					const gx = (c + 0.5) * cellW;
					const gy = (r + 0.5) * cellH;
					let index = Math.floor((alpha / 255) * (chars.length - 1));
					if (pointer.active) {
						const dist = Math.hypot(gx - pointer.x, gy - pointer.y);
						if (dist < 110) {
							const nudge = Math.sin(time * 5 * speed + dist * 0.08 + c * 0.4);
							index = Math.max(
								0,
								Math.min(chars.length - 1, index + Math.round(nudge * (1 - dist / 110) * 3))
							);
						}
					}
					const char = chars[index];
					if (!char || char === ' ') continue;
					const bright = 0.28 + (index / Math.max(1, chars.length - 1)) * 0.72;
					ctx.fillStyle =
						alpha > 140 ? `rgba(233,231,255,${bright})` : `rgba(135,92,255,${bright * 0.7})`;
					ctx.fillText(char, gx, gy + Math.sin(time * 0.8 * speed + c * 0.2 + r * 0.3) * 0.8);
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
		charset = 'standard';
		speed = 1;
		resetKey++;
	}
</script>

<svelte:window onfullscreenchange={() => (fullscreen = document.fullscreenElement === stageEl)} />

<div class="lab-toolbar">
	<div class="lab-toolbar__controls">
		<label class="lab-control">
			Character set
			<select bind:value={charset}>
				<option value="standard">Standard</option>
				<option value="dense">Dense symbols</option>
				<option value="blocks">Blocks</option>
			</select>
		</label>
		<label class="lab-control"
			>Wave speed <input type="range" min="0.2" max="2" step="0.1" bind:value={speed} /></label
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
			aria-label="ASCII typography grid reacting to pointer movement"
		></canvas>
	{/key}
</div>

<style>
	.lab-canvas {
		display: block;
		width: 100%;
		height: min(62vh, 520px);
		touch-action: none;
		background: #070709;
	}
</style>
