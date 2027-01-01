/**
 * Small localStorage helpers for favourites and recently used tools.
 * Only resource identifiers are stored — never tool inputs, outputs, tokens or files.
 */
const FAVORITES_KEY = 'bp-favorites-v1';
const RECENT_KEY = 'bp-recent-tools-v1';
const MAX_RECENT = 8;

function readStorage<T>(key: string, fallback: T): T {
	if (typeof window === 'undefined') return fallback;
	try {
		const raw = window.localStorage.getItem(key);
		if (!raw) return fallback;
		return JSON.parse(raw) as T;
	} catch {
		return fallback;
	}
}

function writeStorage(key: string, value: unknown): boolean {
	if (typeof window === 'undefined') return false;
	try {
		window.localStorage.setItem(key, JSON.stringify(value));
		window.dispatchEvent(new CustomEvent('bp:storage'));
		return true;
	} catch {
		return false;
	}
}

export type FavoriteKind = 'tool' | 'snippet' | 'guide';
export type FavoriteEntry = { kind: FavoriteKind; slug: string };

function isFavoriteEntry(value: unknown): value is FavoriteEntry {
	if (!value || typeof value !== 'object') return false;
	const item = value as Partial<FavoriteEntry>;
	return (
		(item.kind === 'tool' || item.kind === 'snippet' || item.kind === 'guide') &&
		typeof item.slug === 'string' &&
		item.slug.length > 0
	);
}

export function getFavorites(): FavoriteEntry[] {
	const raw = readStorage<unknown>(FAVORITES_KEY, []);
	if (!Array.isArray(raw)) return [];
	return raw.filter(isFavoriteEntry).slice(0, 200);
}

export function isFavorite(kind: FavoriteKind, slug: string): boolean {
	return getFavorites().some((entry) => entry.kind === kind && entry.slug === slug);
}

export function toggleFavorite(kind: FavoriteKind, slug: string): boolean {
	const favorites = getFavorites();
	const index = favorites.findIndex((entry) => entry.kind === kind && entry.slug === slug);
	let next: boolean;
	if (index >= 0) {
		favorites.splice(index, 1);
		next = false;
	} else {
		favorites.unshift({ kind, slug });
		next = true;
	}
	writeStorage(FAVORITES_KEY, favorites.slice(0, 200));
	return next;
}

export function clearFavorites(): void {
	writeStorage(FAVORITES_KEY, []);
}

export function getRecentTools(): string[] {
	const raw = readStorage<unknown>(RECENT_KEY, []);
	if (!Array.isArray(raw)) return [];
	return raw
		.filter((value): value is string => typeof value === 'string' && value.length > 0)
		.slice(0, MAX_RECENT);
}

export function addRecentTool(slug: string): void {
	if (!slug) return;
	const existing = getRecentTools().filter((item) => item !== slug);
	existing.unshift(slug);
	writeStorage(RECENT_KEY, existing.slice(0, MAX_RECENT));
}

export function clearRecentTools(): void {
	writeStorage(RECENT_KEY, []);
}

export function subscribeStorage(callback: () => void): () => void {
	if (typeof window === 'undefined') return () => {};
	window.addEventListener('bp:storage', callback);
	window.addEventListener('storage', callback);
	return () => {
		window.removeEventListener('bp:storage', callback);
		window.removeEventListener('storage', callback);
	};
}
