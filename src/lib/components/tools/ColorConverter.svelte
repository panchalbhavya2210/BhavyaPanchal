<script lang="ts">
	import CopyButton from '$lib/components/resource/CopyButton.svelte';
	import {
		parseColor,
		rgbToHex,
		rgbToHsl,
		rgbToOklch,
		formatRgb,
		formatHsl,
		formatOklch
	} from '$lib/tools/color';

	let input = $state('#875cff');
	const rgb = $derived(parseColor(input));

	function pickColor(value: string) {
		input = value;
	}
</script>

<div class="tool-workspace">
	<div class="tool-grid tool-grid--two">
		<div class="tool-panel">
			<div class="tool-panel__head"><span class="tool-panel__label">Input colour</span></div>
			<div class="tool-stack">
				<div class="tool-field">
					<label for="color-input">HEX, RGB or HSL</label>
					<input
						id="color-input"
						class="tool-input"
						bind:value={input}
						spellcheck="false"
						placeholder="#875cff"
					/>
				</div>
				<div class="tool-field">
					<label for="color-picker">Colour picker</label>
					<input
						id="color-picker"
						type="color"
						class="tool-input tool-input--color"
						value={rgb ? rgbToHex(rgb) : '#000000'}
						oninput={(event) => pickColor(event.currentTarget.value)}
					/>
				</div>
				{#if rgb}
					<div
						style={`height:140px; border-radius:12px; border:1px solid var(--border); background:${rgbToHex(rgb)};`}
						aria-label="Colour preview"
					></div>
				{:else}
					<p class="tool-status tool-status--error" role="alert">
						Could not parse this colour. Try #875cff, rgb(135, 92, 255) or hsl(256 100% 68%).
					</p>
				{/if}
			</div>
		</div>
		<div class="tool-panel">
			<div class="tool-panel__head"><span class="tool-panel__label">Converted formats</span></div>
			{#if rgb}
				<div class="tool-stack">
					{#each [{ label: 'HEX', value: rgbToHex(rgb) }, { label: 'RGB', value: formatRgb(rgb) }, { label: 'HSL', value: formatHsl(rgbToHsl(rgb)) }, { label: 'OKLCH', value: formatOklch(rgbToOklch(rgb)) }] as row (row.label)}
						<div class="tool-field">
							<span class="tool-label">{row.label}</span>
							<div class="tool-row">
								<code class="tool-code" style="flex:1; padding:10px 12px; overflow-wrap:anywhere;"
									>{row.value}</code
								>
								<CopyButton text={row.value} label="Copy" resourceId="color-converter" />
							</div>
						</div>
					{/each}
				</div>
			{:else}
				<p class="tool-muted">Enter a valid colour to see converted formats.</p>
			{/if}
		</div>
	</div>
</div>
