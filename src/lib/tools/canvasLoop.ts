export type CanvasPointer = { x: number; y: number; active: boolean; down: boolean };

export type CanvasFrame = {
	ctx: CanvasRenderingContext2D;
	width: number;
	height: number;
	time: number;
	dt: number;
	pointer: CanvasPointer;
	reduced: boolean;
};

export type CanvasDraw = (frame: CanvasFrame) => void;

/**
 * Mount a canvas animation loop with DPR sizing, pointer tracking,
 * visibility/offscreen pausing and a static prefers-reduced-motion fallback.
 */
export function mountCanvasLoop(canvas: HTMLCanvasElement, draw: CanvasDraw): () => void {
	const maybeCtx = canvas.getContext('2d');
	if (!maybeCtx) return () => {};
	const ctx: CanvasRenderingContext2D = maybeCtx;

	const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
	let reduced = motion.matches;
	let raf = 0;
	let last = 0;
	let width = 0;
	let height = 0;
	let visible = true;
	const pointer: CanvasPointer = { x: 0, y: 0, active: false, down: false };

	function paint(now: number, dt: number) {
		if (width <= 0 || height <= 0) return;
		draw({
			ctx,
			width,
			height,
			time: now / 1000,
			dt,
			pointer,
			reduced
		});
	}

	function resize() {
		const rect = canvas.getBoundingClientRect();
		if (rect.width <= 0 || rect.height <= 0) return;
		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		width = rect.width;
		height = rect.height;
		canvas.width = Math.round(width * dpr);
		canvas.height = Math.round(height * dpr);
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		if (!pointer.active) {
			pointer.x = width / 2;
			pointer.y = height / 2;
		}
		paint(performance.now(), 0);
	}

	function tick(now: number) {
		raf = requestAnimationFrame(tick);
		if (!visible || document.hidden || reduced) return;
		const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
		last = now;
		paint(now, dt);
	}

	function updatePointer(event: PointerEvent) {
		const rect = canvas.getBoundingClientRect();
		pointer.x = event.clientX - rect.left;
		pointer.y = event.clientY - rect.top;
		pointer.active = true;
		pointer.down = event.buttons > 0 || event.pointerType === 'touch';
		if (reduced) paint(performance.now(), 0);
	}

	function onPointerLeave() {
		pointer.active = false;
		pointer.down = false;
		if (reduced) paint(performance.now(), 0);
	}

	function onPointerDown(event: PointerEvent) {
		pointer.down = true;
		updatePointer(event);
	}

	function onPointerUp() {
		pointer.down = false;
	}

	function onMotionChange() {
		reduced = motion.matches;
		if (reduced) paint(performance.now(), 0);
	}

	const resizeObserver = new ResizeObserver(resize);
	resizeObserver.observe(canvas);
	const intersectionObserver =
		typeof IntersectionObserver !== 'undefined'
			? new IntersectionObserver((entries) => {
					visible = entries.some((entry) => entry.isIntersecting);
					if (visible && !reduced) last = 0;
				})
			: null;
	intersectionObserver?.observe(canvas);

	canvas.addEventListener('pointermove', updatePointer, { passive: true });
	canvas.addEventListener('pointerleave', onPointerLeave);
	canvas.addEventListener('pointercancel', onPointerLeave);
	canvas.addEventListener('pointerdown', onPointerDown, { passive: true });
	window.addEventListener('pointerup', onPointerUp);
	document.addEventListener('visibilitychange', () => {
		if (!document.hidden && !reduced) last = 0;
	});
	motion.addEventListener('change', onMotionChange);

	resize();
	if (!reduced) raf = requestAnimationFrame(tick);

	return () => {
		cancelAnimationFrame(raf);
		resizeObserver.disconnect();
		intersectionObserver?.disconnect();
		canvas.removeEventListener('pointermove', updatePointer);
		canvas.removeEventListener('pointerleave', onPointerLeave);
		canvas.removeEventListener('pointercancel', onPointerLeave);
		canvas.removeEventListener('pointerdown', onPointerDown);
		window.removeEventListener('pointerup', onPointerUp);
		motion.removeEventListener('change', onMotionChange);
	};
}

export const paletteColors = ['#875cff', '#e94e9b', '#ff8958', '#22d3ee', '#c6ff68'];
