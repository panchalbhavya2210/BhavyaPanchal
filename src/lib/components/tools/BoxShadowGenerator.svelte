<script lang="ts">
	import CopyButton from '$lib/components/resource/CopyButton.svelte';
	import { parseColor, rgbToHex } from '$lib/tools/color';

	type Layer = {
		id: string;
		x: number;
		y: number;
		blur: number;
		spread: number;
		color: string;
		opacity: number;
		inset: boolean;
	};

	let layers = $state<Layer[]>([
		{ id: 'a', x: 0, y: 1, blur: 2, spread: 0, color: '#101010', opacity: 0.06, inset: false },
		{ id: 'b', x: 0, y: 24, blur: 48, spread: -30, color: '#101010', opacity: 0.32, inset: false }
	]);
	let surface = $state<'light' | 'dark'>('light');
	let radius = $state(18);

	function newId() {
		return Math.random().toString(36).slice(2, 8);
	}

	function rgba(color: string, opacity: number): string {
		const rgb = parseColor(color);
		if (!rgb) return color;
		return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${Number(opacity.toFixed(2))})`;
	}

	const cssValue = $derived(
		layers
			.map(
				(layer) =>
					`${layer.inset ? 'inset ' : ''}${layer.x}px ${layer.y}px ${layer.blur}px ${layer.spread}px ${rgba(layer.color, layer.opacity)}`
			)
			.join(', ')
	);

	function update(id: string, patch: Partial<Layer>) {
		layers = layers.map((layer) => (layer.id === id ? { ...layer, ...patch } : layer));
	}

	function addLayer() {
		layers = [
			...layers,
			{
				id: newId(),
				x: 0,
				y: 8,
				blur: 16,
				spread: -4,
				color: '#101010',
				opacity: 0.16,
				inset: false
			}
		];
	}

	function removeLayer(id: string) {
		if (layers.length <= 1) return;
		layers = layers.filter((layer) => layer.id !== id);
	}

	function reset() {
		layers = [
			{
				id: newId(),
				x: 0,
				y: 1,
				blur: 2,
				spread: 0,
				color: '#101010',
				opacity: 0.06,
				inset: false
			},
			{
				id: newId(),
				x: 0,
				y: 24,
				blur: 48,
				spread: -30,
				color: '#101010',
				opacity: 0.32,
				inset: false
			}
		];
		radius = 18;
	}
</script>

<div class="tool-workspace">
	<div class="tool-grid tool-grid--two">
		<div class="tool-panel">
			<div class="tool-panel__head">
				<span class="tool-panel__label">Shadow layers · {layers.length}</span>
				<button type="button" class="tool-btn tool-btn--sm" onclick={addLayer}>Add layer</button>
			</div>
			<div class="tool-stack">
				{#each layers as layer, index (layer.id)}
					<div class="tool-panel" style="padding:12px;">
						<div class="tool-panel__head">
							<span class="tool-panel__label">Layer {index + 1}</span>
							<div class="tool-row">
								<label class="tool-muted"
									><input
										type="checkbox"
										checked={layer.inset}
										onchange={(event) => update(layer.id, { inset: event.currentTarget.checked })}
									/> inset</label
								>
								<button
									type="button"
									class="tool-btn tool-btn--sm tool-btn--ghost tool-btn--danger"
									onclick={() => removeLayer(layer.id)}
									disabled={layers.length <= 1}>Remove</button
								>
							</div>
						</div>
						<div class="tool-grid tool-grid--two" style="gap:10px;">
							<div class="tool-field">
								<label for={`bs-x-${layer.id}`}>X · {layer.x}px</label>
								<input
									id={`bs-x-${layer.id}`}
									class="tool-range"
									type="range"
									min="-80"
									max="80"
									value={layer.x}
									oninput={(event) => update(layer.id, { x: Number(event.currentTarget.value) })}
								/>
							</div>
							<div class="tool-field">
								<label for={`bs-y-${layer.id}`}>Y · {layer.y}px</label>
								<input
									id={`bs-y-${layer.id}`}
									class="tool-range"
									type="range"
									min="-80"
									max="80"
									value={layer.y}
									oninput={(event) => update(layer.id, { y: Number(event.currentTarget.value) })}
								/>
							</div>
							<div class="tool-field">
								<label for={`bs-b-${layer.id}`}>Blur · {layer.blur}px</label>
								<input
									id={`bs-b-${layer.id}`}
									class="tool-range"
									type="range"
									min="0"
									max="120"
									value={layer.blur}
									oninput={(event) => update(layer.id, { blur: Number(event.currentTarget.value) })}
								/>
							</div>
							<div class="tool-field">
								<label for={`bs-s-${layer.id}`}>Spread · {layer.spread}px</label>
								<input
									id={`bs-s-${layer.id}`}
									class="tool-range"
									type="range"
									min="-60"
									max="60"
									value={layer.spread}
									oninput={(event) =>
										update(layer.id, { spread: Number(event.currentTarget.value) })}
								/>
							</div>
						</div>
						<div class="tool-grid tool-grid--two" style="gap:10px; margin-top:8px;">
							<div class="tool-field">
								<label for={`bs-c-${layer.id}`}>Colour</label>
								<div class="tool-row">
									<input
										id={`bs-c-${layer.id}`}
										type="color"
										class="tool-input tool-input--color"
										style="width:48px; flex:none;"
										value={rgbToHex(parseColor(layer.color) ?? { r: 0, g: 0, b: 0 })}
										oninput={(event) => update(layer.id, { color: event.currentTarget.value })}
									/>
									<input
										class="tool-input"
										value={layer.color}
										oninput={(event) => update(layer.id, { color: event.currentTarget.value })}
										spellcheck="false"
										aria-label="Shadow colour hex"
									/>
								</div>
							</div>
							<div class="tool-field">
								<label for={`bs-o-${layer.id}`}>Opacity · {Math.round(layer.opacity * 100)}%</label>
								<input
									id={`bs-o-${layer.id}`}
									class="tool-range"
									type="range"
									min="0"
									max="1"
									step="0.01"
									value={layer.opacity}
									oninput={(event) =>
										update(layer.id, { opacity: Number(event.currentTarget.value) })}
								/>
							</div>
						</div>
					</div>
				{/each}
			</div>
		</div>

		<div class="tool-stack">
			<div class="tool-panel">
				<div class="tool-panel__head">
					<span class="tool-panel__label">Preview</span>
					<div class="tool-segmented" role="group" aria-label="Preview surface">
						<button
							type="button"
							class:is-active={surface === 'light'}
							onclick={() => (surface = 'light')}>Light</button
						>
						<button
							type="button"
							class:is-active={surface === 'dark'}
							onclick={() => (surface = 'dark')}>Dark</button
						>
						<button type="button" class="tool-btn tool-btn--sm tool-btn--ghost" onclick={reset}
							>Reset</button
						>
					</div>
				</div>
				<div class="bs-stage" class:bs-stage--dark={surface === 'dark'}>
					<div
						style={`width:180px; height:120px; border-radius:${radius}px; background:${surface === 'light' ? '#ffffff' : '#f5f5f5'}; box-shadow:${cssValue};`}
					></div>
				</div>
				<div class="tool-field" style="margin-top:12px;">
					<label for="bs-radius">Sample radius · {radius}px</label>
					<input
						id="bs-radius"
						class="tool-range"
						type="range"
						min="0"
						max="48"
						bind:value={radius}
					/>
				</div>
			</div>
			<div class="tool-panel">
				<div class="tool-panel__head">
					<span class="tool-panel__label">CSS output</span>
					<CopyButton
						text={`box-shadow: ${cssValue};`}
						label="Copy CSS"
						resourceId="box-shadow-generator"
					/>
				</div>
				<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
				<pre class="tool-output" tabindex="0">box-shadow: {cssValue};</pre>
			</div>
		</div>
	</div>
</div>

<style>
	.bs-stage {
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 220px;
		padding: 20px;
		border: 1px solid var(--border);
		border-radius: 10px;
		background: #f0f0f0;
	}
	.bs-stage--dark {
		background: #121212;
	}
</style>
