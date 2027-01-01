<script lang="ts">
	let containerEl = $state<HTMLDivElement | null>(null);
	let progress = $state(0);

	$effect(() => {
		if (!containerEl) return;
		let frame = 0;
		function update() {
			frame = 0;
			if (!containerEl) return;
			const rect = containerEl.getBoundingClientRect();
			const total = rect.height - window.innerHeight;
			progress = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
		}
		function onScroll() {
			if (!frame) frame = requestAnimationFrame(update);
		}
		update();
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onScroll, { passive: true });
		return () => {
			if (frame) cancelAnimationFrame(frame);
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onScroll);
		};
	});

	function reset() {
		containerEl?.scrollIntoView({
			behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
			block: 'start'
		});
	}

	const eased = $derived(progress * progress * (3 - 2 * progress));
	const scale = $derived(0.84 + eased * 0.32);
	const tracking = $derived(-0.08 + eased * 0.06);
	const word = ['TYPE', 'IN', 'MOTION'];
</script>

<div class="lab-toolbar">
	<div class="lab-toolbar__controls">
		<span class="lab-control">Scroll progress · {(progress * 100).toFixed(0)}%</span>
	</div>
	<div class="tool-row">
		<button type="button" class="tool-btn tool-btn--sm tool-btn--ghost" onclick={reset}
			>Reset scroll</button
		>
	</div>
</div>
<div class="scroll-stage" bind:this={containerEl}>
	<div class="scroll-sticky lab-stage">
		<div
			class="scroll-type"
			style={`transform:scale(${scale.toFixed(3)}); letter-spacing:${tracking.toFixed(3)}em;`}
		>
			{#each word as line, index (line)}
				<span
					class="scroll-line"
					style={`opacity:${Math.min(1, 0.35 + eased * (0.65 + index * 0.15)).toFixed(2)}; transform:translateY(${((1 - eased) * (index * 14)).toFixed(1)}px);`}
					>{line}</span
				>
			{/each}
		</div>
		<div class="scroll-readout">
			<span>Start</span>
			<span class="scroll-bar"><span style={`transform:scaleX(${progress});`}></span></span>
			<span>End</span>
		</div>
	</div>
</div>

<style>
	.scroll-stage {
		height: 190vh;
		position: relative;
	}
	.scroll-sticky {
		position: sticky;
		top: calc(var(--header-height) + 16px);
		height: min(72vh, 520px);
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		background:
			radial-gradient(
				circle at 50% 50%,
				color-mix(in srgb, var(--p2) 16%, transparent),
				transparent 68%
			),
			var(--canvas);
	}
	.scroll-type {
		display: flex;
		flex-direction: column;
		align-items: center;
		color: var(--text);
		font-family: var(--font-display);
		font-size: clamp(2.8rem, 10vw, 7rem);
		font-weight: 600;
		line-height: 0.9;
		transition:
			transform 100ms linear,
			letter-spacing 100ms linear;
		transform-origin: center;
	}
	.scroll-line {
		display: block;
		transition:
			opacity 100ms linear,
			transform 100ms linear;
	}
	.scroll-readout {
		position: absolute;
		bottom: 18px;
		left: 20px;
		right: 20px;
		display: flex;
		align-items: center;
		gap: 10px;
		color: var(--text-muted);
		font-family: var(--font-mono);
		font-size: 10px;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}
	.scroll-bar {
		flex: 1;
		height: 2px;
		background: var(--border);
		overflow: hidden;
	}
	.scroll-bar span {
		display: block;
		height: 100%;
		background: var(--gradient-art);
		transform-origin: left center;
	}
	@media (prefers-reduced-motion: reduce) {
		.scroll-type,
		.scroll-line {
			transition: none;
		}
	}
</style>
