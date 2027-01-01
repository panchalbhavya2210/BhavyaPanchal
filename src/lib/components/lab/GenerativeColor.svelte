<script lang="ts">
	let canvas = $state<HTMLCanvasElement | null>(null);
	let stageEl = $state<HTMLDivElement | null>(null);
	let seed = $state(418);
	let shapes = $state(9);
	let palette = $state<'afterglow' | 'glacier' | 'mono'>('afterglow');
	let fullscreen = $state(false);

	function mulberry32(a: number) {
		return () => {
			a |= 0;
			a = (a + 0x6d2b79f5) | 0;
			let t = Math.imul(a ^ (a >>> 15), 1 | a);
			t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
			return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
		};
	}

	function render() {
		if (!canvas) return;
		const rect = canvas.getBoundingClientRect();
		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		const width = Math.max(1, rect.width);
		const height = Math.max(1, rect.height);
		canvas.width = Math.round(width * dpr);
		canvas.height = Math.round(height * dpr);
		const ctx = canvas.getContext('2d');
		if (!ctx) return;
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		const palettes = {
			afterglow: ['#875cff', '#e94e9b', '#ff8958', '#111111', '#f7f2ec'],
			glacier: ['#164bff', '#22d3ee', '#a5f3fc', '#0b1f2a', '#f5fafc'],
			mono: ['#101010', '#333333', '#737373', '#d9d9d9', '#f7f7f7']
		};
		const colors = palettes[palette];
		ctx.fillStyle = colors[4];
		ctx.fillRect(0, 0, width, height);
		const rand = mulberry32(seed);
		ctx.strokeStyle = colors[3];
		ctx.lineWidth = 1;
		const cols = 12;
		for (let c = 1; c < cols; c++) {
			ctx.beginPath();
			ctx.moveTo((width / cols) * c, 0);
			ctx.lineTo((width / cols) * c, height);
			ctx.stroke();
		}
		for (let i = 0; i < shapes; i++) {
			const color = colors[Math.floor(rand() * 4)];
			const x = rand() * width;
			const y = rand() * height;
			const size = (0.08 + rand() * 0.28) * Math.min(width, height);
			const kind = Math.floor(rand() * 3);
			ctx.globalAlpha = 0.68 + rand() * 0.32;
			ctx.fillStyle = color;
			if (kind === 0) {
				ctx.beginPath();
				ctx.arc(x, y, size * 0.55, 0, Math.PI * 2);
				ctx.fill();
			} else if (kind === 1) {
				ctx.fillRect(x - size / 2, y - size / 2, size, size * (0.2 + rand() * 0.6));
			} else {
				ctx.beginPath();
				ctx.moveTo(x, y - size);
				ctx.lineTo(x + size, y + size);
				ctx.lineTo(x - size, y + size);
				ctx.closePath();
				ctx.fill();
			}
		}
		ctx.globalAlpha = 1;
	}

	$effect(() => {
		if (!canvas) return;
		const observer = new ResizeObserver(render);
		observer.observe(canvas);
		render();
		return () => observer.disconnect();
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
		seed = 418;
		shapes = 9;
		palette = 'afterglow';
	}
</script>

<svelte:window onfullscreenchange={() => (fullscreen = document.fullscreenElement === stageEl)} />

<div class="lab-toolbar">
	<div class="lab-toolbar__controls">
		<label class="lab-control"
			>Shape count <input type="range" min="3" max="18" step="1" bind:value={shapes} /></label
		>
		<label class="lab-control">
			Palette
			<select bind:value={palette}>
				<option value="afterglow">Afterglow</option>
				<option value="glacier">Glacier</option>
				<option value="mono">Monochrome</option>
			</select>
		</label>
		<button
			type="button"
			class="tool-btn tool-btn--sm"
			onclick={() => (seed = Math.floor(Math.random() * 100000))}>Regenerate</button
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
	<canvas
		bind:this={canvas}
		class="lab-canvas"
		aria-label={`Generative colour composition for seed ${seed}`}
	></canvas>
</div>
<p class="tool-muted" style="margin-top:8px;">Seed: <span class="tool-mono">{seed}</span></p>

<style>
	.lab-canvas {
		display: block;
		width: 100%;
		height: min(62vh, 520px);
	}
</style>
