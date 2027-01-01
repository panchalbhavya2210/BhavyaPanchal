<script lang="ts">
	import { onMount } from 'svelte';
	let letters = $state<string[]>([]);
	let letterEls: HTMLElement[] = [];
	let strength = $state(1);
	let reduced = $state(false);
	let pointer = $state({ x: 0, y: 0, active: false });

	onMount(() => {
		letters = ['M', 'A', 'G', 'N', 'E', 'T', 'I', 'C'];
		reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	});

	function updateTransforms() {
		if (reduced || !pointer.active) {
			letterEls.forEach((el) => (el.style.transform = ''));
			return;
		}
		letterEls.forEach((el) => {
			if (!el) return;
			const rect = el.getBoundingClientRect();
			const cx = rect.left + rect.width / 2;
			const cy = rect.top + rect.height / 2;
			const dx = pointer.x - cx;
			const dy = pointer.y - cy;
			const distance = Math.hypot(dx, dy);
			const radius = 190;
			const pull = Math.max(0, 1 - distance / radius);
			const x = Math.max(-40, Math.min(40, dx * 0.12 * pull * strength));
			const y = Math.max(-40, Math.min(40, dy * 0.12 * pull * strength));
			el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
		});
	}

	function onPointerMove(event: PointerEvent) {
		pointer = { x: event.clientX, y: event.clientY, active: true };
		updateTransforms();
	}

	function onPointerLeave() {
		pointer = { ...pointer, active: false };
		updateTransforms();
	}

	function reset() {
		strength = 1;
		pointer = { x: 0, y: 0, active: false };
		updateTransforms();
	}
</script>

<div class="lab-toolbar">
	<div class="lab-toolbar__controls">
		<label class="lab-control"
			>Pull strength <input
				type="range"
				min="0"
				max="2"
				step="0.1"
				bind:value={strength}
				oninput={updateTransforms}
			/></label
		>
	</div>
	<div class="tool-row">
		<button type="button" class="tool-btn tool-btn--sm tool-btn--ghost" onclick={reset}
			>Reset</button
		>
	</div>
</div>
<div
	class="lab-stage magnetic-stage"
	role="presentation"
	onpointermove={onPointerMove}
	onpointerleave={onPointerLeave}
	style={`--strength:${strength};`}
>
	<p class="magnetic-kicker">Move your pointer through the word</p>
	<div class="magnetic-word" aria-label="Magnetic">
		{#each letters as letter, index (index)}
			<span class="magnetic-letter" bind:this={letterEls[index]} aria-hidden="true">{letter}</span>
		{/each}
	</div>
	<p class="magnetic-note">
		{reduced
			? 'Reduced motion is active — letters stay still.'
			: 'Each letter is pulled toward the pointer and springs back.'}
	</p>
</div>

<style>
	.magnetic-stage {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		min-height: min(58vh, 460px);
		padding: 30px 16px;
		text-align: center;
		touch-action: pan-y;
	}
	.magnetic-kicker {
		margin-bottom: 18px;
		color: var(--text-muted);
		font-family: var(--font-mono);
		font-size: 10.5px;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}
	.magnetic-word {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 0 0.02em;
		color: var(--text);
		font-family: var(--font-display);
		font-size: clamp(2.3rem, 9vw, 6.8rem);
		font-weight: 500;
		line-height: 1;
		letter-spacing: -0.06em;
	}
	.magnetic-letter {
		display: inline-block;
		transition: transform 360ms cubic-bezier(0.16, 1, 0.3, 1);
		will-change: transform;
	}
	.magnetic-note {
		margin-top: 22px;
		color: var(--text-secondary);
		font-family: var(--font-mono);
		font-size: 11px;
	}
	@media (prefers-reduced-motion: reduce) {
		.magnetic-letter {
			transition: none;
		}
	}
</style>
