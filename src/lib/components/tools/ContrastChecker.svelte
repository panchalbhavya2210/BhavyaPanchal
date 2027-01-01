<script lang="ts">
	import CopyButton from '$lib/components/resource/CopyButton.svelte';
	import {
		parseColor,
		rgbToHex,
		rgbToHsl,
		hslToRgb,
		contrastRatio,
		type RGB
	} from '$lib/tools/color';

	let background = $state('#ffffff');
	let foreground = $state('#525252');

	const bgRgb = $derived(parseColor(background));
	const fgRgb = $derived(parseColor(foreground));
	const ratio = $derived(bgRgb && fgRgb ? contrastRatio(bgRgb, fgRgb) : null);

	const checks = $derived.by(() => {
		if (ratio === null) return [];
		return [
			{ label: 'AA · normal text (≥ 4.5:1)', pass: ratio >= 4.5 },
			{ label: 'AA · large text (≥ 3:1)', pass: ratio >= 3 },
			{ label: 'AAA · normal text (≥ 7:1)', pass: ratio >= 7 },
			{ label: 'AAA · large text (≥ 4.5:1)', pass: ratio >= 4.5 }
		];
	});

	function suggestion(mode: 'lighter' | 'darker'): string | null {
		if (!bgRgb || !fgRgb) return null;
		const hsl = rgbToHsl(fgRgb);
		const steps = [...Array(101).keys()];
		const ordered = mode === 'lighter' ? steps.reverse() : steps;
		let best: RGB | null = null;
		let bestDistance = Infinity;
		for (const l of ordered) {
			const candidate = hslToRgb({ h: hsl.h, s: hsl.s, l });
			if (contrastRatio(bgRgb, candidate) >= 4.5) {
				const candidateHsl = rgbToHsl(candidate);
				const dist = Math.abs(candidateHsl.l - hsl.l);
				if (dist < bestDistance) {
					best = candidate;
					bestDistance = dist;
				}
			}
		}
		if (!best) {
			const fallback = mode === 'lighter' ? { r: 255, g: 255, b: 255 } : { r: 0, g: 0, b: 0 };
			return contrastRatio(bgRgb, fallback) >= 4.5 ? rgbToHex(fallback) : null;
		}
		return rgbToHex(best);
	}

	const lighter = $derived(suggestion('lighter'));
	const darker = $derived(suggestion('darker'));

	function updateColor(target: 'bg' | 'fg', value: string) {
		if (target === 'bg') {
			background = value;
			if (!parseColor(value)) return;
		} else {
			foreground = value;
			if (!parseColor(value)) return;
		}
	}

	function swap() {
		const old = background;
		background = foreground;
		foreground = old;
	}
</script>

<div class="tool-workspace">
	<div class="tool-grid tool-grid--two">
		<div class="tool-panel">
			<div class="tool-panel__head"><span class="tool-panel__label">Colours</span></div>
			<div class="tool-stack">
				<div class="tool-field">
					<label for="cc-bg">Background colour</label>
					<div class="tool-row">
						<input
							id="cc-bg"
							type="color"
							class="tool-input tool-input--color"
							style="width:52px; flex:none;"
							value={bgRgb ? rgbToHex(bgRgb) : '#ffffff'}
							oninput={(event) => updateColor('bg', event.currentTarget.value)}
						/>
						<input
							class="tool-input"
							value={background}
							oninput={(event) => updateColor('bg', event.currentTarget.value)}
							spellcheck="false"
							aria-label="Background hex colour"
						/>
					</div>
				</div>
				<div class="tool-field">
					<label for="cc-fg">Foreground / text colour</label>
					<div class="tool-row">
						<input
							id="cc-fg"
							type="color"
							class="tool-input tool-input--color"
							style="width:52px; flex:none;"
							value={fgRgb ? rgbToHex(fgRgb) : '#000000'}
							oninput={(event) => updateColor('fg', event.currentTarget.value)}
						/>
						<input
							class="tool-input"
							value={foreground}
							oninput={(event) => updateColor('fg', event.currentTarget.value)}
							spellcheck="false"
							aria-label="Foreground hex colour"
						/>
					</div>
				</div>
				<div class="tool-row">
					<button type="button" class="tool-btn tool-btn--sm tool-btn--ghost" onclick={swap}
						>Swap colours</button
					>
				</div>
			</div>
		</div>

		<div class="tool-panel">
			<div class="tool-panel__head">
				<span class="tool-panel__label">Contrast result</span>
				{#if ratio !== null}<CopyButton
						text={`${ratio.toFixed(2)}:1`}
						label="Copy ratio"
						resourceId="contrast-checker"
					/>{/if}
			</div>
			{#if ratio !== null && bgRgb && fgRgb}
				<p
					style="font-family:var(--font-display); font-size:clamp(2.4rem,7vw,4rem); line-height:1; letter-spacing:-0.05em; color:var(--text);"
				>
					{ratio.toFixed(2)}<span style="font-size:0.45em; letter-spacing:0;">:1</span>
				</p>
				<div class="cc-preview" style={`background:${rgbToHex(bgRgb)}; color:${rgbToHex(fgRgb)};`}>
					<strong>Sample heading</strong>
					<p>Body text contrast preview for normal and large text.</p>
				</div>
				<table class="cc-table">
					<tbody>
						{#each checks as check (check.label)}
							<tr>
								<td>{check.label}</td>
								<td
									><strong style={`color:${check.pass ? 'var(--success)' : 'var(--error)'}`}
										>{check.pass ? 'Pass' : 'Fail'}</strong
									></td
								>
							</tr>
						{/each}
					</tbody>
				</table>
				<div class="tool-notice" style="margin-top:12px;">
					<p><strong>Accessible suggestions:</strong></p>
					<div class="tool-row" style="margin-top:8px;">
						{#if lighter}
							<button
								type="button"
								class="tool-btn tool-btn--sm"
								onclick={() => (foreground = lighter)}>Try {lighter} (lighter)</button
							>
						{/if}
						{#if darker}
							<button
								type="button"
								class="tool-btn tool-btn--sm"
								onclick={() => (foreground = darker)}>Try {darker} (darker)</button
							>
						{/if}
					</div>
				</div>
			{:else}
				<p class="tool-status tool-status--error" role="alert">
					Enter valid colours as hex, rgb() or hsl().
				</p>
			{/if}
		</div>
	</div>
</div>

<style>
	.cc-preview {
		margin-top: 16px;
		padding: 18px;
		border: 1px solid var(--border);
		border-radius: 10px;
	}
	.cc-preview strong {
		display: block;
		font-family: var(--font-display);
		font-size: 24px;
		line-height: 1.1;
		font-weight: 500;
	}
	.cc-preview p {
		margin-top: 6px;
		font-size: 14.5px;
		line-height: 1.55;
	}
	.cc-table {
		width: 100%;
		margin-top: 14px;
		border-collapse: collapse;
		font-size: 13px;
	}
	.cc-table td {
		padding: 8px 0;
		border-bottom: 1px solid var(--border);
	}
	.cc-table td:last-child {
		text-align: right;
		font-family: var(--font-mono);
		font-size: 11px;
		text-transform: uppercase;
	}
</style>
