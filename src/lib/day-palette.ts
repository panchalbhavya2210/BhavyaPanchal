import {
	getLocalDateKey,
	getPaletteForDate,
	msUntilNextLocalMidnight,
	type PaletteId
} from './palettes.ts';

export function applyDayPalette(id: PaletteId): void {
	if (typeof document === 'undefined') return;
	if (document.documentElement.dataset.palette !== id) {
		document.documentElement.dataset.palette = id;
	}
}

/**
 * Keeps the automatic weekday palette in sync for the lifetime of the app:
 * updates at local midnight (DST-aware), after timezone/tab returns and via a
 * light once-per-minute check while visible. No visible selector or storage.
 * SSR markup and the pre-paint bootstrap handle the initial value.
 */
export function startDayPaletteSync(): () => void {
	if (typeof window === 'undefined' || typeof document === 'undefined') {
		return () => {};
	}

	let midnightTimer: ReturnType<typeof setTimeout> | null = null;
	let checkInterval: ReturnType<typeof setInterval> | null = null;
	let lastDateKey = '';

	function sync(reschedule = false): void {
		const now = new Date();
		const palette = getPaletteForDate(now);
		const nextKey = getLocalDateKey(now);
		lastDateKey = nextKey;
		applyDayPalette(palette.id);
		if (reschedule) scheduleMidnight(now);
	}

	function scheduleMidnight(now = new Date()): void {
		if (midnightTimer !== null) clearTimeout(midnightTimer);
		const delay = msUntilNextLocalMidnight(now) + 250;
		midnightTimer = setTimeout(() => {
			midnightTimer = null;
			if (document.hidden) return;
			sync(false);
			scheduleMidnight();
		}, delay);
	}

	const onVisibilityChange = () => {
		if (!document.hidden) sync(true);
	};
	const onFocus = () => sync(true);
	const onPageShow = () => sync(true);

	sync(false);
	scheduleMidnight();

	// Catches throttled timers, DST changes and timezone travel while visible.
	checkInterval = setInterval(() => {
		if (document.hidden) return;
		const now = new Date();
		if (getLocalDateKey(now) !== lastDateKey) {
			sync(false);
			scheduleMidnight(now);
		}
	}, 60_000);

	document.addEventListener('visibilitychange', onVisibilityChange);
	window.addEventListener('focus', onFocus);
	window.addEventListener('pageshow', onPageShow);

	return () => {
		if (midnightTimer !== null) clearTimeout(midnightTimer);
		if (checkInterval !== null) clearInterval(checkInterval);
		document.removeEventListener('visibilitychange', onVisibilityChange);
		window.removeEventListener('focus', onFocus);
		window.removeEventListener('pageshow', onPageShow);
	};
}
