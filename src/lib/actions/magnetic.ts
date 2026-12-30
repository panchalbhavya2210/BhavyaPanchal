/**
 * Pointer-reactive magnetic pull + spotlight position for premium controls.
 * Writes CSS custom properties consumed by ActionLink; disabled for touch
 * pointers and reduced-motion users.
 */
export function magnetic(node: HTMLElement) {
	if (typeof window === 'undefined') return {};

	const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
	const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
	let frame = 0;
	let pending: { x: number; y: number } | null = null;

	function canRun(): boolean {
		return !motionQuery.matches && pointerQuery.matches;
	}

	function paint() {
		frame = 0;
		if (!pending) return;
		const rect = node.getBoundingClientRect();
		if (rect.width <= 0 || rect.height <= 0) return;
		const relX = pending.x - rect.left;
		const relY = pending.y - rect.top;
		const nx = relX / rect.width - 0.5;
		const ny = relY / rect.height - 0.5;
		const maxPull = 5;
		node.style.setProperty('--pull-x', `${(nx * maxPull * 2).toFixed(2)}px`);
		node.style.setProperty('--pull-y', `${(ny * maxPull * 2).toFixed(2)}px`);
		node.style.setProperty('--glow-x', `${((relX / rect.width) * 100).toFixed(1)}%`);
		node.style.setProperty('--glow-y', `${((relY / rect.height) * 100).toFixed(1)}%`);
		pending = null;
	}

	function onPointerMove(event: PointerEvent) {
		if (!canRun() || event.pointerType !== 'mouse') return;
		pending = { x: event.clientX, y: event.clientY };
		if (!frame) frame = requestAnimationFrame(paint);
	}

	function reset() {
		if (frame) {
			cancelAnimationFrame(frame);
			frame = 0;
		}
		pending = null;
		node.style.removeProperty('--pull-x');
		node.style.removeProperty('--pull-y');
		node.style.removeProperty('--glow-x');
		node.style.removeProperty('--glow-y');
	}

	node.addEventListener('pointermove', onPointerMove, { passive: true });
	node.addEventListener('pointerleave', reset);
	node.addEventListener('pointercancel', reset);
	node.addEventListener('blur', reset);

	return {
		destroy() {
			reset();
			node.removeEventListener('pointermove', onPointerMove);
			node.removeEventListener('pointerleave', reset);
			node.removeEventListener('pointercancel', reset);
			node.removeEventListener('blur', reset);
		}
	};
}
