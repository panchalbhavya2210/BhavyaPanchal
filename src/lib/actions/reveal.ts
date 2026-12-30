/**
 * Scroll-triggered reveal action.
 *
 * Marks an element `.reveal` (hidden, offset, softened) and flips it to
 * `.is-revealed` once it enters the viewport. Delay and transform are driven
 * by CSS custom properties so callers can stagger sibling elements frame by
 * frame with a shared easing contract from tokens.css.
 */
export type RevealOptions = {
	/** Delay in ms before the transition starts */
	delay?: number;
	/** Upward travel distance in px (default 28) */
	y?: number;
	/** Horizontal travel distance in px (default 0) */
	x?: number;
	/** Starting scale (default 1) */
	scale?: number;
	/** Starting blur in px (default 8) */
	blur?: number;
	/** IntersectionObserver threshold (default 0.15) */
	threshold?: number;
	/** IntersectionObserver root margin */
	rootMargin?: string;
	/** Keep observing after reveal (default false = play once) */
	repeat?: boolean;
};

function prefersReducedMotion(): boolean {
	return (
		typeof window !== 'undefined' &&
		typeof window.matchMedia === 'function' &&
		window.matchMedia('(prefers-reduced-motion: reduce)').matches
	);
}

export function reveal(node: HTMLElement | SVGElement, options: RevealOptions = {}) {
	if (
		typeof window === 'undefined' ||
		prefersReducedMotion() ||
		!('IntersectionObserver' in window)
	) {
		node.classList.add('is-revealed');
		return {};
	}

	let current: RevealOptions = { ...options };
	let observer: IntersectionObserver | null = null;
	let frame = 0;
	let revealed = false;

	function applyVars(opts: RevealOptions) {
		if (opts.delay !== undefined) node.style.setProperty('--reveal-delay', `${opts.delay}ms`);
		if (opts.y !== undefined) node.style.setProperty('--reveal-y', `${opts.y}px`);
		if (opts.x !== undefined) node.style.setProperty('--reveal-x', `${opts.x}px`);
		if (opts.scale !== undefined) node.style.setProperty('--reveal-scale', `${opts.scale}`);
		if (opts.blur !== undefined) node.style.setProperty('--reveal-blur', `${opts.blur}px`);
	}

	function show() {
		if (revealed) return;
		revealed = true;
		node.classList.add('is-revealed');
	}

	function hide() {
		revealed = false;
		node.classList.remove('is-revealed');
	}

	function connect() {
		observer?.disconnect();
		observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						// Commit the hidden state for one painted frame so the
						// transition genuinely animates from its starting point.
						frame = requestAnimationFrame(() => {
							frame = 0;
							show();
						});
						if (!current.repeat) observer?.disconnect();
					} else if (current.repeat && revealed) {
						hide();
					}
				}
			},
			{
				threshold: current.threshold ?? 0.15,
				rootMargin: current.rootMargin ?? '0px 0px -8% 0px'
			}
		);
		observer.observe(node);
	}

	node.classList.add('reveal');
	applyVars(current);
	connect();

	return {
		update(next: RevealOptions = {}) {
			current = { ...current, ...next };
			applyVars(current);
			connect();
		},
		destroy() {
			observer?.disconnect();
			observer = null;
			if (frame) cancelAnimationFrame(frame);
		}
	};
}
