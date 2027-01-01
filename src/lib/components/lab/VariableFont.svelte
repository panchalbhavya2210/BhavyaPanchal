<script lang="ts">
	let text = $state('Variable fonts, live type');
	let family = $state<'Space Grotesk' | 'Inter'>('Space Grotesk');
	let weight = $state(560);
	let size = $state(58);
	let tracking = $state(-0.04);
	let leading = $state(1.05);

	function reset() {
		text = 'Variable fonts, live type';
		family = 'Space Grotesk';
		weight = 560;
		size = 58;
		tracking = -0.04;
		leading = 1.05;
	}
</script>

<div class="lab-toolbar">
	<div class="lab-toolbar__controls">
		<label class="lab-control">
			Family
			<select bind:value={family}>
				<option value="Space Grotesk">Space Grotesk</option>
				<option value="Inter">Inter</option>
			</select>
		</label>
		<label class="lab-control"
			>Weight · {weight}
			<input type="range" min="300" max="700" step="10" bind:value={weight} /></label
		>
		<label class="lab-control"
			>Size · {size}px <input type="range" min="24" max="120" step="1" bind:value={size} /></label
		>
		<label class="lab-control"
			>Tracking · {tracking.toFixed(2)}em
			<input type="range" min="-0.08" max="0.16" step="0.005" bind:value={tracking} /></label
		>
		<label class="lab-control"
			>Leading · {leading.toFixed(2)}
			<input type="range" min="0.9" max="1.6" step="0.01" bind:value={leading} /></label
		>
	</div>
	<div class="tool-row">
		<button type="button" class="tool-btn tool-btn--sm tool-btn--ghost" onclick={reset}
			>Reset</button
		>
	</div>
</div>
<div class="lab-stage vf-stage">
	<p class="vf-caption">Live preview · {family} {weight}</p>
	<input class="vf-input" bind:value={text} aria-label="Preview text" />
	<p
		class="vf-preview"
		style={`font-family:'${family}', sans-serif; font-weight:${weight}; font-size:clamp(28px, ${size / 10}vw + 18px, ${size}px); letter-spacing:${tracking}em; line-height:${leading};`}
	>
		{text}
	</p>
</div>

<style>
	.vf-stage {
		min-height: min(56vh, 450px);
		padding: clamp(20px, 4vw, 44px);
		display: flex;
		flex-direction: column;
		gap: 16px;
		justify-content: center;
		background: var(--canvas);
	}
	.vf-caption {
		color: var(--text-muted);
		font-family: var(--font-mono);
		font-size: 10.5px;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}
	.vf-input {
		width: min(100%, 520px);
		min-height: 38px;
		padding: 6px 10px;
		border: 1px solid var(--border);
		border-radius: 8px;
		background: var(--surface);
		color: var(--text);
		font-family: var(--font-mono);
		font-size: 12px;
	}
	.vf-input:focus {
		outline: 2px solid var(--focus);
		outline-offset: 2px;
	}
	.vf-preview {
		color: var(--text);
		text-wrap: balance;
		overflow-wrap: anywhere;
	}
</style>
