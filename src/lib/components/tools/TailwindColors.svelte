<script lang="ts">
	import CopyButton from '$lib/components/resource/CopyButton.svelte';
	import {
		parseColor,
		rgbToHex,
		rgbToHsl,
		rgbToOklch,
		formatRgb,
		formatHsl,
		formatOklch,
		buildTailwindScale,
		contrastRatio,
		accessibleTextOn,
		TAILWIND_SHADES,
		type TailwindShade,
		type RGB
	} from '$lib/tools/color';

	type Format = 'hex' | 'rgb' | 'hsl' | 'oklch';
	type ExportMode = 'css' | 'tailwind' | 'json';

	let base = $state('#875cff');
	let format = $state<Format>('hex');
	let exportMode = $state<ExportMode>('css');
	let overrides = $state<Partial<Record<TailwindShade, string>>>({});

	const baseRgb = $derived(parseColor(base) ?? { r: 135, g: 92, b: 255 });
	const generated = $derived(buildTailwindScale(baseRgb));

	const scale = $derived.by(() => {
		const out = {} as Record<TailwindShade, RGB>;
		for (const shade of TAILWIND_SHADES) {
			const override = overrides[shade];
			out[shade] = (override && parseColor(override)) || generated[shade];
		}
		return out;
	});

	function colorValue(rgb: RGB | null, target: Format): string {
		if (!rgb) return '—';
		if (target === 'hex') return rgbToHex(rgb);
		if (target === 'rgb') return formatRgb(rgb);
		if (target === 'hsl') return formatHsl(rgbToHsl(rgb));
		return formatOklch(rgbToOklch(rgb));
	}

	function setBase(value: string) {
		base = value;
		overrides = {};
	}

	function onBaseText(event: Event) {
		const value = (event.currentTarget as HTMLInputElement).value;
		base = value;
		if (parseColor(value)) overrides = {};
	}

	function setOverride(shade: TailwindShade, value: string) {
		overrides = { ...overrides, [shade]: value };
	}

	const cssVars = $derived(
		`:root {\n${TAILWIND_SHADES.map((shade) => `\t--color-brand-${shade}: ${rgbToHex(scale[shade])};`).join('\n')}\n}`
	);
	const tailwindTheme = $derived(
		`@import 'tailwindcss';\n\n@theme {\n${TAILWIND_SHADES.map((shade) => `\t--color-brand-${shade}: ${rgbToHex(scale[shade])};`).join('\n')}\n}`
	);
	const jsonExport = $derived(
		JSON.stringify(
			Object.fromEntries(TAILWIND_SHADES.map((shade) => [shade, rgbToHex(scale[shade])])),
			null,
			2
		)
	);
	const exportText = $derived(
		exportMode === 'css' ? cssVars : exportMode === 'tailwind' ? tailwindTheme : jsonExport
	);
	const baseWhiteContrast = $derived(contrastRatio(baseRgb, { r: 255, g: 255, b: 255 }));
	const baseBlackContrast = $derived(contrastRatio(baseRgb, { r: 0, g: 0, b: 0 }));
	const baseText = $derived(accessibleTextOn(baseRgb));
</script>

<div class="tool-workspace">
	<div class="tool-panel">
		<div class="tool-grid tool-grid--two" style="align-items:end;">
			<div class="tool-field">
				<label for="tw-base-color">Base colour (anchored as shade 500)</label>
				<div class="tool-row">
					<input
						id="tw-base-color"
						type="color"
						class="tool-input tool-input--color"
						style="width:58px; flex:none;"
						value={rgbToHex(baseRgb)}
						oninput={(event) => setBase(event.currentTarget.value)}
					/>
					<input
						type="text"
						class="tool-input"
						value={base}
						oninput={onBaseText}
						spellcheck="false"
						aria-label="Base hex colour"
					/>
				</div>
			</div>
			<div class="tool-field">
				<label for="tw-format">Copy format</label>
				<select id="tw-format" class="tool-select" bind:value={format}>
					<option value="hex">HEX</option>
					<option value="rgb">RGB</option>
					<option value="hsl">HSL</option>
					<option value="oklch">OKLCH</option>
				</select>
			</div>
		</div>

		<div class="tool-notice" style="margin-top:14px;">
			Base colour {rgbToHex(baseRgb)} — contrast vs white:
			<strong>{baseWhiteContrast.toFixed(2)}:1</strong>, vs black:
			<strong>{baseBlackContrast.toFixed(2)}:1</strong>. Suggested text colour:
			<strong>{baseText}</strong>.
		</div>

		<div class="tool-swatch-grid" style="margin-top:16px;">
			{#each TAILWIND_SHADES as shade (shade)}
				{@const rgb = scale[shade]}
				{@const hex = rgbToHex(rgb)}
				{@const text = accessibleTextOn(rgb)}
				{@const ratio = contrastRatio(
					rgb,
					text === '#000000' ? { r: 0, g: 0, b: 0 } : { r: 255, g: 255, b: 255 }
				)}
				<div class="tool-swatch">
					<div
						class="tool-swatch__preview"
						style={`background:${hex}; color:${text}; display:flex; align-items:center; justify-content:center; font-family:var(--font-mono); font-size:11px;`}
					>
						Aa · {ratio.toFixed(2)}:1
					</div>
					<div class="tool-swatch__label">
						<span>{shade}</span>
						<CopyButton
							text={() => colorValue(scale[shade], format)}
							label="Copy"
							resourceId="tailwind-colors"
						/>
					</div>
					<input
						type="color"
						class="tool-input tool-input--color"
						style="min-height:32px; padding:2px;"
						value={hex}
						aria-label={`Edit shade ${shade} colour picker`}
						oninput={(event) => setOverride(shade, event.currentTarget.value)}
					/>
					<input
						type="text"
						class="tool-input tool-input--sm"
						value={hex}
						aria-label={`Shade ${shade} hex value`}
						spellcheck="false"
						oninput={(event) => {
							const value = event.currentTarget.value;
							if (parseColor(value)) setOverride(shade, value);
						}}
					/>
					<code
						class="tool-muted"
						style="font-family:var(--font-mono); font-size:10.5px; overflow-wrap:anywhere;"
						>{colorValue(scale[shade], format)}</code
					>
				</div>
			{/each}
		</div>

		<div class="tool-panel__head" style="margin-top:22px;">
			<div class="tool-segmented" role="group" aria-label="Export format">
				<button
					type="button"
					class:is-active={exportMode === 'css'}
					onclick={() => (exportMode = 'css')}>CSS variables</button
				>
				<button
					type="button"
					class:is-active={exportMode === 'tailwind'}
					onclick={() => (exportMode = 'tailwind')}>Tailwind v4</button
				>
				<button
					type="button"
					class:is-active={exportMode === 'json'}
					onclick={() => (exportMode = 'json')}>JSON</button
				>
			</div>
			<CopyButton text={exportText} label="Copy export" resourceId="tailwind-colors" />
		</div>
		<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
		<pre class="tool-output" tabindex="0">{exportText}</pre>
		<div class="tool-row" style="margin-top:10px;">
			<button
				type="button"
				class="tool-btn tool-btn--sm tool-btn--ghost"
				onclick={() => (overrides = {})}
				disabled={Object.keys(overrides).length === 0}>Reset manual shade edits</button
			>
		</div>
	</div>
</div>
