<script lang="ts">
	import CopyButton from '$lib/components/resource/CopyButton.svelte';

	type Unit = 'px' | 'rem' | 'em' | '%';
	const units: readonly Unit[] = ['px', 'rem', 'em', '%'];

	let value = $state(24);
	let from = $state<Unit>('px');
	let to = $state<Unit>('rem');
	let rootSize = $state(16);
	let parentSize = $state(16);

	const result = $derived.by(() => {
		if (!Number.isFinite(value) || rootSize <= 0 || parentSize <= 0) return null;
		// Convert input to px using the relevant context.
		let px: number;
		if (from === 'px') px = value;
		else if (from === 'rem') px = value * rootSize;
		else if (from === 'em') px = value * parentSize;
		else px = (value / 100) * parentSize;
		if (to === 'px') return px;
		if (to === 'rem') return px / rootSize;
		if (to === 'em') return px / parentSize;
		return (px / parentSize) * 100;
	});

	const formatted = $derived(result === null ? '' : `${Number(result.toFixed(4))}${to}`);
	const declaration = $derived(result === null ? '' : `${formatted};`);
</script>

<div class="tool-workspace">
	<div class="tool-grid tool-grid--two">
		<div class="tool-panel">
			<div class="tool-panel__head"><span class="tool-panel__label">Conversion</span></div>
			<div class="tool-stack">
				<div class="tool-field">
					<label for="unit-value">Value</label>
					<input id="unit-value" class="tool-input" type="number" step="any" bind:value />
				</div>
				<div class="tool-grid tool-grid--two" style="gap:10px;">
					<div class="tool-field">
						<label for="unit-from">From</label>
						<select id="unit-from" class="tool-select" bind:value={from}>
							{#each units as unit (unit)}<option value={unit}>{unit}</option>{/each}
						</select>
					</div>
					<div class="tool-field">
						<label for="unit-to">To</label>
						<select id="unit-to" class="tool-select" bind:value={to}>
							{#each units as unit (unit)}<option value={unit}>{unit}</option>{/each}
						</select>
					</div>
				</div>
				<div class="tool-grid tool-grid--two" style="gap:10px;">
					<div class="tool-field">
						<label for="unit-root">Root font size (px)</label>
						<input id="unit-root" class="tool-input" type="number" min="1" bind:value={rootSize} />
					</div>
					<div class="tool-field">
						<label for="unit-parent">Parent font size (px)</label>
						<input
							id="unit-parent"
							class="tool-input"
							type="number"
							min="1"
							bind:value={parentSize}
						/>
					</div>
				</div>
			</div>
		</div>
		<div class="tool-panel">
			<div class="tool-panel__head">
				<span class="tool-panel__label">Result</span>
				{#if formatted}<CopyButton
						text={formatted}
						label="Copy value"
						resourceId="css-unit-converter"
					/>{/if}
			</div>
			{#if result !== null}
				<p
					style="font-family:var(--font-display); font-size:clamp(2.4rem,7vw,4rem); line-height:1; letter-spacing:-0.05em; color:var(--text);"
				>
					{formatted}
				</p>
				<p class="tool-muted" style="margin-top:10px;">{value}{from} = {formatted}</p>
				<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
				<pre class="tool-output" style="margin-top:14px;" tabindex="0">{declaration}</pre>
				<div class="tool-notice" style="margin-top:12px;">
					<code>rem</code> is relative to the root font size; <code>em</code> and <code>%</code> are
					relative to the parent context ({parentSize}px here). Keep the parent size accurate for
					em/percent conversions.
				</div>
			{:else}
				<p class="tool-status tool-status--error">
					Enter numeric values greater than zero for sizes.
				</p>
			{/if}
		</div>
	</div>
</div>
