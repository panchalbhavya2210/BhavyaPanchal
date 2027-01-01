<script lang="ts">
	import { mountCanvasLoop } from '$lib/tools/canvasLoop';

	type Particle = { x: number; y: number; vx: number; vy: number };
	let canvas = $state<HTMLCanvasElement | null>(null);
	let stageEl = $state<HTMLDivElement | null>(null);
	let density = $state(70);
	let linkDistance = $state(92);
	let speed = $state(1);
	let fullscreen = $state(false);
	let resetKey = $state(0);

	$effect(() => {
		if (!canvas) return;
		let particles: Particle[] = [];
		const cleanup = mountCanvasLoop(canvas, ({ ctx, width, height, dt, pointer, reduced }) => {
			ctx.fillStyle = 'rgba(8,8,11,0.32)';
			ctx.fillRect(0, 0, width, height);
			const target = Math.max(10, Math.min(160, Math.round(density)));
			if (particles.length > target) particles.length = target;
			while (particles.length < target) {
				particles.push({
					x: Math.random() * width,
					y: Math.random() * height,
					vx: (Math.random() - 0.5) * 48 * speed,
					vy: (Math.random() - 0.5) * 48 * speed
				});
			}
			if (!reduced) {
				for (const p of particles) {
					p.x += p.vx * dt;
					p.y += p.vy * dt;
					if (p.x < 0 || p.x > width) p.vx *= -1;
					if (p.y < 0 || p.y > height) p.vy *= -1;
					if (pointer.active) {
						const dx = p.x - pointer.x;
						const dy = p.y - pointer.y;
						const dist = Math.hypot(dx, dy);
						if (dist < 130 && dist > 0.1) {
							p.x += (dx / dist) * (130 - dist) * 0.035;
							p.y += (dy / dist) * (130 - dist) * 0.035;
						}
					}
				}
			}
			for (let i = 0; i < particles.length; i++) {
				const a = particles[i];
				for (let j = i + 1; j < particles.length; j++) {
					const b = particles[j];
					const d = Math.hypot(a.x - b.x, a.y - b.y);
					if (d < linkDistance) {
						ctx.strokeStyle = `rgba(165,160,255,${(1 - d / linkDistance) * 0.34})`;
						ctx.lineWidth = 1;
						ctx.beginPath();
						ctx.moveTo(a.x, a.y);
						ctx.lineTo(b.x, b.y);
						ctx.stroke();
					}
				}
				ctx.fillStyle = '#e9e7ff';
				ctx.beginPath();
				ctx.arc(a.x, a.y, 1.5, 0, Math.PI * 2);
				ctx.fill();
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
		density = 70;
		linkDistance = 92;
		speed = 1;
		resetKey++;
	}
</script>

<svelte:window onfullscreenchange={() => (fullscreen = document.fullscreenElement === stageEl)} />

<div class="lab-toolbar">
	<div class="lab-toolbar__controls">
		<label class="lab-control"
			>Density <input type="range" min="20" max="140" step="5" bind:value={density} /></label
		>
		<label class="lab-control"
			>Link distance <input
				type="range"
				min="40"
				max="130"
				step="2"
				bind:value={linkDistance}
			/></label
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
			aria-label="Particle field. Move pointer to gently repel particles."
		></canvas>
	{/key}
</div>

<style>
	.lab-canvas {
		display: block;
		width: 100%;
		height: min(62vh, 520px);
		touch-action: none;
		background: #08080b;
	}
</style>
