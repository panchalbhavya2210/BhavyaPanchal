/**
 * Daily palettes — typed single source of truth for the hero's weekday colour.
 *
 * JavaScript's Date.getDay() order is used (Sunday = 0 … Saturday = 6).
 * Artwork stops and text-safe stops are kept separate; light and dark text
 * stops have been contrast-checked across interpolated gradient values.
 * The visitor's local weekday is resolved in the browser before first paint.
 */
export type PaletteId =
	| 'dreamscape'
	| 'glacier'
	| 'ember'
	| 'verdant'
	| 'nebula'
	| 'afterglow'
	| 'solar';

export type Palette = {
	id: PaletteId;
	weekday: string;
	art: readonly [string, string, string];
	lightText: readonly [string, string, string];
	darkText: readonly [string, string, string];
};

/** Sunday → Saturday indexing matching Date.getDay(). */
export const PALETTE_BY_DAY = [
	'dreamscape',
	'glacier',
	'ember',
	'verdant',
	'nebula',
	'afterglow',
	'solar'
] as const satisfies readonly PaletteId[];

export const DEFAULT_PALETTE_ID: PaletteId = 'afterglow';

export const PALETTES: Record<PaletteId, Palette> = {
	dreamscape: {
		id: 'dreamscape',
		weekday: 'Sunday',
		art: ['#6478e8', '#b8a4e8', '#f5b8d0'],
		lightText: ['#3949a8', '#68539c', '#9b456e'],
		darkText: ['#6478e8', '#b8a4e8', '#f5b8d0']
	},
	glacier: {
		id: 'glacier',
		weekday: 'Monday',
		art: ['#164bff', '#22d3ee', '#a5f3fc'],
		lightText: ['#164bbd', '#006c85', '#176a78'],
		darkText: ['#5e7bff', '#22d3ee', '#a5f3fc']
	},
	ember: {
		id: 'ember',
		weekday: 'Tuesday',
		art: ['#d4145a', '#ff512f', '#ffc371'],
		lightText: ['#a31245', '#b52d16', '#925015'],
		darkText: ['#ff5c8a', '#ff6a4d', '#ffc371']
	},
	verdant: {
		id: 'verdant',
		weekday: 'Wednesday',
		art: ['#006b54', '#00c896', '#c6ff68'],
		lightText: ['#006b54', '#007b60', '#4d6810'],
		darkText: ['#19b48f', '#00c896', '#c6ff68']
	},
	nebula: {
		id: 'nebula',
		weekday: 'Thursday',
		art: ['#4338ca', '#9333ea', '#f472b6'],
		lightText: ['#4338ca', '#7920ad', '#a52169'],
		darkText: ['#7c74ff', '#b36bff', '#f472b6']
	},
	afterglow: {
		id: 'afterglow',
		weekday: 'Friday',
		art: ['#875cff', '#e94e9b', '#ff8958'],
		lightText: ['#5930b8', '#b52268', '#a83d16'],
		darkText: ['#875cff', '#e94e9b', '#ff8958']
	},
	solar: {
		id: 'solar',
		weekday: 'Saturday',
		art: ['#ff6b00', '#ffca28', '#fff3b0'],
		lightText: ['#a63c00', '#8a5900', '#786000'],
		darkText: ['#ff6b00', '#ffca28', '#fff3b0']
	}
};

export function getPaletteForDay(day: number): Palette {
	const index = ((Math.trunc(day) % 7) + 7) % 7;
	return PALETTES[PALETTE_BY_DAY[index]];
}

/** Uses local Date methods intentionally — never UTC weekday or server time. */
export function getPaletteForDate(date: Date): Palette {
	return getPaletteForDay(date.getDay());
}

export function getLocalDateKey(date: Date): string {
	const year = date.getFullYear();
	const month = String(date.getMonth() + 1).padStart(2, '0');
	const day = String(date.getDate()).padStart(2, '0');
	return `${year}-${month}-${day}`;
}

export function getNextLocalMidnight(now: Date): Date {
	return new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0, 0);
}

export function msUntilNextLocalMidnight(now: Date): number {
	return Math.max(1000, getNextLocalMidnight(now).getTime() - now.getTime());
}
