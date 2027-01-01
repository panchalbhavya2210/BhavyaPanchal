<script lang="ts">
	import { onMount } from 'svelte';
	import CopyButton from '$lib/components/resource/CopyButton.svelte';
	import { PALETTES } from '$lib/palettes';
	import { parseColor, rgbToHex, hslToRgb, type RGB } from '$lib/tools/color';
	import { downloadBlob } from '$lib/tools/format';
	import { trackEvent } from '$lib/analytics';

	type GradType = 'linear' | 'radial' | 'conic';
	const gradTypes: readonly GradType[] = ['linear', 'radial', 'conic'];
	type Stop = { id: string; color: string; position: number; opacity: number };

	let gradType = $state<GradType>('linear');
	let angle = $state(135);
	let stops = $state<Stop[]>([
		{ id: 'a', color: '#875cff', position: 0, opacity: 1 },
		{ id: 'b', color: '#e94e9b', position: 50, opacity: 1 },
		{ id: 'c', color: '#ff8958', position: 100, opacity: 1 }
	]);
	let selectedId = $state('b');
	let draggingId = $state<string | null>(null);
	let fullscreen = $state(false);
	let stageEl = $state<HTMLElement | null>(null);
	let trackEl = $state<HTMLElement | null>(null);

	const presets = [
		{ name: 'Afterglow', colors: ['#875cff', '#e94e9b', '#ff8958'] },
		{ name: 'Glacier', colors: ['#164bff', '#22d3ee', '#a5f3fc'] },
		{ name: 'Ember', colors: ['#d4145a', '#ff512f', '#ffc371'] },
		{ name: 'Verdant', colors: ['#006b54', '#00c896', '#c6ff68'] },
		{ name: 'Nebula', colors: ['#4338ca', '#9333ea', '#f472b6'] },
		{ name: 'Solar', colors: ['#ff6b00', '#ffca28', '#fff3b0'] },
		{ name: 'Dreamscape', colors: ['#6478e8', '#b8a4e8', '#f5b8d0'] },
		...Object.values(PALETTES).map((p) => ({ name: `${p.weekday} art`, colors: [...p.art] })),
		{ name: 'Monochrome', colors: ['#f5f5f5', '#737373', '#090909'] },
		{ name: 'Deep sea', colors: ['#0f172a', '#0f766e', '#a7f3d0'] }
	];

	function rgba(color: string, opacity: number): string {
		const rgb = parseColor(color);
		if (!rgb) return color;
		if (opacity >= 0.999) return rgbToHex(rgb);
		return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${Number(opacity.toFixed(2))})`;
	}

	const sortedStops = $derived([...stops].sort((a, b) => a.position - b.position));
	const stopList = $derived(
		sortedStops
			.map((stop) => `${rgba(stop.color, stop.opacity)} ${Number(stop.position.toFixed(1))}%`)
			.join(', ')
	);

	const cssValue = $derived.by(() => {
		if (gradType === 'linear') return `linear-gradient(${angle}deg, ${stopList})`;
		if (gradType === 'radial') return `radial-gradient(circle at 50% 50%, ${stopList})`;
		return `conic-gradient(from ${angle}deg at 50% 50%, ${stopList})`;
	});

	const cssSnippet = $derived(`background: ${cssValue};`);
	const selected = $derived(stops.find((stop) => stop.id === selectedId) ?? stops[0]);

	function newId() {
		return Math.random().toString(36).slice(2, 9);
	}

	function applyPreset(colors: readonly string[]) {
		stops = colors.map((color, index) => ({
			id: newId(),
			color,
			position: colors.length === 1 ? 0 : Math.round((index / (colors.length - 1)) * 100),
			opacity: 1
		}));
		selectedId = stops[Math.floor(stops.length / 2)]?.id ?? '';
	}

	function randomGradient() {
		const count = 3 + Math.floor(Math.random() * 2);
		const baseHue = Math.random() * 360;
		const next: Stop[] = [];
		for (let i = 0; i < count; i++) {
			const hue = (baseHue + i * (40 + Math.random() * 70)) % 360;
			const sat = 62 + Math.random() * 30;
			const light = 44 + Math.random() * 28;
			next.push({
				id: newId(),
				color: rgbToHex(hslToRgb({ h: hue, s: sat, l: light })),
				position: Math.round((i / (count - 1)) * 100),
				opacity: 1
			});
		}
		stops = next;
		selectedId = next[Math.floor(next.length / 2)].id;
		angle = Math.round(Math.random() * 360);
		trackEvent('tool_action', { tool: 'gradient-generator', action: 'random' });
	}

	function updateStop(id: string, patch: Partial<Stop>) {
		stops = stops.map((stop) => (stop.id === id ? { ...stop, ...patch } : stop));
	}

	function addStop() {
		const last = sortedStops[sortedStops.length - 1];
		const prev = sortedStops[sortedStops.length - 2];
		const position = prev && last ? Math.round((prev.position + last.position) / 2) : 50;
		const id = newId();
		stops = [...stops, { id, color: '#ffffff', position, opacity: 1 }];
		selectedId = id;
	}

	function removeStop(id: string) {
		if (stops.length <= 2) return;
		stops = stops.filter((stop) => stop.id !== id);
		if (selectedId === id) selectedId = stops[0].id;
	}

	function reset() {
		gradType = 'linear';
		angle = 135;
		applyPreset(['#875cff', '#e94e9b', '#ff8958']);
	}

	function setStopFromPointer(event: PointerEvent, id?: string) {
		if (!trackEl) return;
		const rect = trackEl.getBoundingClientRect();
		const pos = Math.min(100, Math.max(0, ((event.clientX - rect.left) / rect.width) * 100));
		if (id) updateStop(id, { position: Math.round(pos) });
	}

	function startDrag(event: PointerEvent, id: string) {
		event.preventDefault();
		selectedId = id;
		draggingId = id;
		(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
		setStopFromPointer(event, id);
	}

	function moveDrag(event: PointerEvent, id: string) {
		if (draggingId !== id) return;
		setStopFromPointer(event, id);
	}

	function endDrag(event: PointerEvent) {
		if (draggingId) {
			(event.currentTarget as HTMLElement).releasePointerCapture?.(event.pointerId);
			draggingId = null;
		}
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

	onMount(() => {
		const onChange = () => (fullscreen = document.fullscreenElement === stageEl);
		document.addEventListener('fullscreenchange', onChange);
		return () => document.removeEventListener('fullscreenchange', onChange);
	});

	function exportPng() {
		const canvas = document.createElement('canvas');
		canvas.width = 1200;
		canvas.height = 630;
		const ctx = canvas.getContext('2d');
		if (!ctx) return;
		let gradient: CanvasGradient;
		if (gradType === 'linear') {
			const rad = ((angle - 90) * Math.PI) / 180;
			const dx = Math.cos(rad);
			const dy = Math.sin(rad);
			const length = Math.abs(canvas.width * dx) + Math.abs(canvas.height * dy);
			gradient = ctx.createLinearGradient(
				canvas.width / 2 - (dx * length) / 2,
				canvas.height / 2 - (dy * length) / 2,
				canvas.width / 2 + (dx * length) / 2,
				canvas.height / 2 + (dy * length) / 2
			);
		} else if (gradType === 'radial') {
			gradient = ctx.createRadialGradient(
				canvas.width / 2,
				canvas.height / 2,
				0,
				canvas.width / 2,
				canvas.height / 2,
				Math.max(canvas.width, canvas.height) * 0.6
			);
		} else {
			gradient = ctx.createConicGradient(
				((angle - 90) * Math.PI) / 180,
				canvas.width / 2,
				canvas.height / 2
			);
		}
		for (const stop of sortedStops) {
			const rgb: RGB | null = parseColor(stop.color);
			if (!rgb) continue;
			gradient.addColorStop(
				Math.min(1, Math.max(0, stop.position / 100)),
				`rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${stop.opacity})`
			);
		}
		ctx.fillStyle = gradient;
		ctx.fillRect(0, 0, canvas.width, canvas.height);
		canvas.toBlob((blob) => {
			if (!blob) return;
			downloadBlob(blob, 'gradient.png');
			trackEvent('tool_download', { tool: 'gradient-generator', action: 'png' });
		}, 'image/png');
	}

	const hexOfSelected = $derived(
		selected ? rgbToHex(parseColor(selected.color) ?? { r: 0, g: 0, b: 0 }) : '#000000'
	);
</script>

<div class="tool-workspace">
	<div class="tool-workspace--split">
		<div class="tool-panel tool-panel--plain">
			<div
				bind:this={stageEl}
				class="gradient-stage"
				class:is-fullscreen={fullscreen}
				role="img"
				aria-label={`${gradType} gradient preview with ${stops.length} colour stops`}
				style={`background: ${cssValue};`}
			>
				<div class="gradient-stage__top">
					<span class="tool-panel__label" style="color: rgba(255,255,255,0.85);">Live preview</span>
					<button
						type="button"
						class="tool-btn tool-btn--sm gradient-fs-btn"
						onclick={toggleFullscreen}
					>
						{fullscreen ? 'Exit fullscreen' : 'Fullscreen'}
					</button>
				</div>
				<!-- svelte-ignore a11y_no_static_element_interactions -->
				<div
					bind:this={trackEl}
					class="gradient-track"
					onpointerdown={(event) => {
						if (event.target === trackEl) setStopFromPointer(event, selectedId);
					}}
				>
					{#each sortedStops as stop (stop.id)}
						<button
							type="button"
							class="gradient-handle"
							class:is-selected={selectedId === stop.id}
							style={`left:${stop.position}%; background:${stop.color};`}
							aria-label={`Drag stop at ${Math.round(stop.position)} percent`}
							onpointerdown={(event) => startDrag(event, stop.id)}
							onpointermove={(event) => moveDrag(event, stop.id)}
							onpointerup={endDrag}
							onpointercancel={endDrag}
							onfocus={() => (selectedId = stop.id)}
						></button>
					{/each}
				</div>
			</div>

			<div class="tool-row" style="margin-top:14px; justify-content:space-between;">
				<div class="tool-segmented" role="group" aria-label="Gradient type">
					{#each gradTypes as type (type)}
						<button
							type="button"
							class:is-active={gradType === type}
							aria-pressed={gradType === type}
							onclick={() => (gradType = type)}>{type}</button
						>
					{/each}
				</div>
				<div class="tool-row">
					<button type="button" class="tool-btn tool-btn--sm" onclick={randomGradient}
						>Random</button
					>
					<button type="button" class="tool-btn tool-btn--sm tool-btn--ghost" onclick={reset}
						>Reset</button
					>
					<button type="button" class="tool-btn tool-btn--sm tool-btn--ghost" onclick={exportPng}
						>Export PNG</button
					>
				</div>
			</div>

			<div class="tool-panel" style="margin-top:14px;">
				<div class="tool-panel__head">
					<span class="tool-panel__label">Generated CSS</span>
					<CopyButton text={cssSnippet} label="Copy CSS" resourceId="gradient-generator" />
				</div>
				<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
				<code class="tool-code" tabindex="0">{cssSnippet}</code>
			</div>
		</div>

		<div class="tool-panel">
			<div class="tool-stack">
				{#if gradType !== 'radial'}
					<div class="tool-field">
						<label for="grad-angle">Angle · {angle}°</label>
						<input
							id="grad-angle"
							class="tool-range"
							type="range"
							min="0"
							max="360"
							bind:value={angle}
						/>
					</div>
				{/if}

				<div class="tool-field">
					<span class="tool-label">Presets</span>
					<div class="gradient-presets">
						{#each presets as preset (preset.name)}
							<button
								type="button"
								class="gradient-preset"
								onclick={() => applyPreset(preset.colors)}
								aria-label={`Apply ${preset.name} gradient preset`}
							>
								<span
									class="gradient-preset__swatch"
									style={`background: linear-gradient(90deg, ${preset.colors.join(', ')});`}
								></span>
								<span>{preset.name}</span>
							</button>
						{/each}
					</div>
				</div>

				<div class="tool-panel__head" style="margin:4px 0 0;">
					<span class="tool-panel__label">Colour stops · {stops.length}</span>
					<button type="button" class="tool-btn tool-btn--sm" onclick={addStop}>Add stop</button>
				</div>

				<div class="gradient-stops">
					{#each stops as stop (stop.id)}
						<div
							class="gradient-stop"
							class:is-selected={selectedId === stop.id}
							onfocusin={() => (selectedId = stop.id)}
						>
							<div class="tool-row" style="justify-content:space-between;">
								<div class="tool-row">
									<input
										type="color"
										class="tool-input tool-input--color"
										style="width:42px; min-height:34px; padding:2px;"
										value={rgbToHex(parseColor(stop.color) ?? { r: 0, g: 0, b: 0 })}
										oninput={(event) => updateStop(stop.id, { color: event.currentTarget.value })}
										aria-label="Pick stop colour"
									/>
									<input
										type="text"
										class="tool-input tool-input--sm"
										style="width:92px;"
										value={stop.color}
										oninput={(event) => {
											const value = event.currentTarget.value;
											if (parseColor(value) || value.startsWith('#'))
												updateStop(stop.id, { color: value });
										}}
										aria-label="Hex colour value"
										spellcheck="false"
									/>
								</div>
								<button
									type="button"
									class="tool-btn tool-btn--sm tool-btn--ghost tool-btn--danger"
									onclick={() => removeStop(stop.id)}
									disabled={stops.length <= 2}
									aria-label={`Remove stop ${Math.round(stop.position)}%`}>Remove</button
								>
							</div>
							<div class="tool-grid tool-grid--two" style="gap:10px;">
								<div class="tool-field">
									<label for={`grad-pos-${stop.id}`}>Position · {Math.round(stop.position)}%</label>
									<input
										id={`grad-pos-${stop.id}`}
										class="tool-range"
										type="range"
										min="0"
										max="100"
										value={stop.position}
										oninput={(event) =>
											updateStop(stop.id, { position: Number(event.currentTarget.value) })}
									/>
								</div>
								<div class="tool-field">
									<label for={`grad-op-${stop.id}`}
										>Opacity · {Math.round(stop.opacity * 100)}%</label
									>
									<input
										id={`grad-op-${stop.id}`}
										class="tool-range"
										type="range"
										min="0"
										max="1"
										step="0.01"
										value={stop.opacity}
										oninput={(event) =>
											updateStop(stop.id, { opacity: Number(event.currentTarget.value) })}
									/>
								</div>
							</div>
						</div>
					{/each}
				</div>
				<p class="tool-muted">
					Drag the circular handles on the preview or use the sliders. Selected stop: {selected?.color}
					({hexOfSelected}).
				</p>
			</div>
		</div>
	</div>
</div>

<style>
	.gradient-stage {
		position: relative;
		width: 100%;
		min-width: 0;
		aspect-ratio: 16 / 10;
		border: 1px solid var(--border);
		border-radius: 14px;
		overflow: hidden;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}
	.gradient-stage.is-fullscreen {
		position: fixed;
		inset: 0;
		z-index: 250;
		aspect-ratio: auto;
		border-radius: 0;
		width: 100vw;
		height: 100vh;
	}
	.gradient-stage__top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		padding: 12px;
		background: linear-gradient(to bottom, rgba(0, 0, 0, 0.22), transparent);
	}
	.gradient-fs-btn {
		border-color: rgba(255, 255, 255, 0.55);
		color: #fff;
		background: rgba(0, 0, 0, 0.22);
	}
	.gradient-fs-btn:hover,
	.gradient-fs-btn:focus-visible {
		background: #fff;
		color: #111;
	}
	.gradient-track {
		position: relative;
		height: 44px;
		margin: 0 20px 18px;
		border-radius: 999px;
		background: rgba(255, 255, 255, 0.18);
		border: 1px solid rgba(255, 255, 255, 0.45);
		backdrop-filter: blur(6px);
		touch-action: none;
	}
	.gradient-handle {
		position: absolute;
		top: 50%;
		width: 26px;
		height: 26px;
		margin-left: -13px;
		border: 2px solid #fff;
		border-radius: 50%;
		box-shadow: 0 2px 10px rgba(0, 0, 0, 0.35);
		transform: translateY(-50%);
		cursor: grab;
		touch-action: none;
	}
	.gradient-handle.is-selected {
		box-shadow:
			0 0 0 3px rgba(255, 255, 255, 0.45),
			0 2px 10px rgba(0, 0, 0, 0.4);
	}
	.gradient-handle:focus-visible {
		outline: 2px solid #fff;
		outline-offset: 3px;
	}
	.gradient-presets {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}
	.gradient-preset {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		min-height: 30px;
		padding: 3px 8px 3px 4px;
		border: 1px solid var(--border);
		border-radius: 999px;
		background: transparent;
		color: var(--text-secondary);
		font-family: var(--font-mono);
		font-size: 10px;
		cursor: pointer;
	}
	.gradient-preset:hover,
	.gradient-preset:focus-visible {
		border-color: var(--border-interactive);
		color: var(--text);
	}
	.gradient-preset__swatch {
		width: 24px;
		height: 24px;
		border-radius: 50%;
		border: 1px solid rgba(127, 127, 127, 0.3);
	}
	.gradient-stops {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	.gradient-stop {
		padding: 10px;
		border: 1px solid var(--border);
		border-radius: 10px;
		background: var(--canvas);
	}
	.gradient-stop.is-selected {
		border-color: var(--border-interactive);
	}
</style>
