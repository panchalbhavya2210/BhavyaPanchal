<script lang="ts">
	import { SIGNATURE_PATHS, SIGNATURE_VIEWBOX } from '$lib/artwork/signature';

	let {
		className = '',
		paths = SIGNATURE_PATHS
	}: { className?: string; paths?: readonly string[] } = $props();
</script>

<svg
	class="signature-logo {className}"
	viewBox={SIGNATURE_VIEWBOX}
	fill="none"
	aria-hidden="true"
	focusable="false"
>
	{#each paths as d, index (index)}
		<path {d} />
	{/each}
</svg>

<style>
	.signature-logo {
		display: block;
		width: 100%;
		height: auto;
		overflow: visible;
	}

	.signature-logo path {
		fill: none;
		stroke: currentColor;
		stroke-width: var(--signature-stroke, 1.8px);
		stroke-linecap: round;
		stroke-linejoin: round;
		vector-effect: non-scaling-stroke;
	}
</style>
