<script lang="ts">
	import { onMount } from 'svelte';

	let patternUrl = $state('');
	let stageEl = $state<HTMLDivElement | null>(null);
	let displacement = $state(24);
	let pointerInfluence = $state(0);
	let fullscreen = $state(false);
	let reduced = $state(false);

	function makePattern() {
		const canvas = document.createElement('canvas');
		canvas.width = 900;
		canvas.height = 480;
		const ctx = canvas.getContext('2d');
		if (!ctx) return '';
		const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
		grad.addColorStop(0, '#f7f6f2');
		grad.addColorStop(1, '#e7e5df');
		ctx.fillStyle = grad;
		ctx.fillRect(0, 0, canvas.width, canvas.height);
		ctx.lineWidth = 2;
		for (let y = 0; y < 480; y += 48) {
			for (let x = 0; x < 900; x += 48) {
				ctx.strokeStyle = (x / 48 + y / 48) % 2 === 0 ? '#101010' : '#875cff';
				ctx.strokeRect(x + 8, y + 8, 32, 32);
				if ((x / 48 + y / 48) % 5 === 0) {
					ctx.fillStyle = '#e94e9b';
					ctx.beginPath();
					ctx.arc(x + 24, y + 24, 9, 0, Math.PI * 2);
					ctx.fill();
				}
			}
		}
		ctx.fillStyle = '#101010';
		ctx.font = "700 88px 'Space Grotesk', Arial, sans-serif";
		ctx.fillText('DISPLACE', 30, 440);
		return canvas.toDataURL('image/png');
	}

	onMount(() => {
		patternUrl = makePattern();
		reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	});

	function onPointerMove(event: PointerEvent) {
		const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
		const nx = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
		pointerInfluence = nx;
	}
	function reset() {
		displacement = 24;
		pointerInfluence = 0;
	}
	async function toggleFullscreen() {
		if (!stageEl) return;
		try {
			if (document.fullscreenElement === stageEl) await document.exitFullscreen();
			else await stageEl.requestFullscreen();
		} catch {
			fullscreen = !fullscreen;
		}
	}
	const activeScale = $derived(Math.round(displacement + pointerInfluence * (reduced ? 0 : 70)));
</script>

<svelte:window onfullscreenchange={() => (fullscreen = document.fullscreenElement === stageEl)} />

<div class="lab-toolbar">
	<div class="lab-toolbar__controls">
		<label class="lab-control"
			>Displacement <input
				type="range"
				min="0"
				max="70"
				step="1"
				bind:value={displacement}
			/></label
		>
		<span class="lab-control">Pointer influence · {(pointerInfluence * 100).toFixed(0)}%</span>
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
	class="lab-stage displacement-stage"
	bind:this={stageEl}
	onpointermove={onPointerMove}
	role="img"
	aria-label="Generated pattern distorted with an SVG displacement filter"
>
	{#if patternUrl}
		<svg viewBox="0 0 900 480" class="displacement-svg" aria-hidden="true">
			<defs>
				<filter id="img-displace" x="-10%" y="-10%" width="120%" height="120%">
					<feTurbulence
						type="fractalNoise"
						baseFrequency="0.012 0.022"
						numOctaves="2"
						seed="9"
						result="noise"
					/>
					<feDisplacementMap
						in="SourceGraphic"
						in2="noise"
						scale={activeScale}
						xChannelSelector="R"
						yChannelSelector="G"
					/>
				</filter>
			</defs>
			<image
				href={patternUrl}
				width="900"
				height="480"
				preserveAspectRatio="xMidYMid slice"
				filter="url(#img-displace)"
			/>
		</svg>
	{:else}
		<p class="tool-muted">Preparing pattern…</p>
	{/if}
	<div class="displacement-badge">filter scale · {activeScale}</div>
</div>

<style>
	.displacement-stage {
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: min(58vh, 470px);
		background: var(--surface);
		touch-action: pan-y;
	}
	.displacement-svg {
		display: block;
		width: 100%;
		height: auto;
	}
	.displacement-badge {
		position: absolute;
		left: 14px;
		bottom: 12px;
		padding: 5px 8px;
		border: 1px solid rgba(16, 16, 16, 0.22);
		border-radius: 999px;
		background: rgba(255, 255, 255, 0.75);
		color: #101010;
		font-family: var(--font-mono);
		font-size: 10px;
		backdrop-filter: blur(8px);
	}
</style>
