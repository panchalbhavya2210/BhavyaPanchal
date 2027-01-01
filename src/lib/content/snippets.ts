import { socialImageFor, type SnippetDefinition } from './resources';

type SnippetInput = Omit<
	SnippetDefinition,
	'kind' | 'publishedAt' | 'updatedAt' | 'status' | 'socialImage' | 'seoTitle' | 'seoDescription'
> & { updatedAt?: string; seoTitle?: string; seoDescription?: string };

function snippet(input: SnippetInput): SnippetDefinition {
	return {
		...input,
		kind: 'snippet',
		seoTitle: input.seoTitle ?? `${input.title} ? ${input.category} snippet`,
		seoDescription: input.seoDescription ?? input.shortDescription,
		publishedAt: '2027-01-01',
		updatedAt: input.updatedAt ?? '2027-01-01',
		status: 'published',
		socialImage: socialImageFor('snippet', input.slug)
	};
}

export const snippets: readonly SnippetDefinition[] = [
	snippet({
		slug: 'react-debounce-hook',
		title: 'React debounce hook',
		shortDescription: 'Debounce a fast-changing value with cleanup and stable timer handling.',
		description:
			'A small React hook that returns a debounced copy of a value. Useful for search inputs, resize handlers and filter fields.',
		category: 'React',
		tags: ['React', 'Hooks', 'Performance', 'TypeScript'],
		language: 'tsx',
		code: `import { useEffect, useState } from 'react';

export function useDebouncedValue<T>(value: T, delay = 300): T {
	const [debounced, setDebounced] = useState(value);

	useEffect(() => {
		const timer = window.setTimeout(() => setDebounced(value), delay);
		return () => window.clearTimeout(timer);
	}, [value, delay]);

	return debounced;
}`,
		usage:
			'Use the debounced value for expensive derived work such as filtering a list or making a request; keep the input bound to the immediate value.',
		dependencies: 'React 18+ (useState, useEffect)',
		compatibility:
			'Works in React 18 and 19, including Strict Mode; timers are cleaned up on every change.',
		relatedSnippets: ['react-media-query-hook', 'react-previous-value-hook'],
		relatedTools: ['word-counter', 'diff-checker']
	}),
	snippet({
		slug: 'react-local-storage-hook',
		title: 'React localStorage state hook',
		shortDescription:
			'Sync a React state value with localStorage safely, including SSR and private-mode failures.',
		description:
			'Persist a small piece of UI state in localStorage with graceful fallbacks when storage is unavailable or contains invalid JSON.',
		category: 'React',
		tags: ['React', 'Hooks', 'localStorage', 'TypeScript'],
		language: 'tsx',
		code: `import { useEffect, useState } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T) {
	const [value, setValue] = useState<T>(() => {
		if (typeof window === 'undefined') return initialValue;
		try {
			const stored = window.localStorage.getItem(key);
			return stored === null ? initialValue : (JSON.parse(stored) as T);
		} catch {
			return initialValue;
		}
	});

	useEffect(() => {
		try {
			window.localStorage.setItem(key, JSON.stringify(value));
		} catch {
			// Storage can be full, blocked or unavailable in private mode.
		}
	}, [key, value]);

	return [value, setValue] as const;
}`,
		usage:
			'Keep stored values small and non-sensitive. For anything security-sensitive use a server session instead of localStorage.',
		dependencies: 'React 18+; browser localStorage',
		compatibility:
			'SSR-safe initial state; handles blocked storage by falling back to in-memory state.',
		relatedSnippets: ['react-debounce-hook', 'react-previous-value-hook']
	}),
	snippet({
		slug: 'react-media-query-hook',
		title: 'React media query hook',
		shortDescription: 'Subscribe to a CSS media query from React with SSR fallback.',
		description:
			'Track a media query using matchMedia and useSyncExternalStore, keeping server rendering and client hydration predictable.',
		category: 'React',
		tags: ['React', 'Hooks', 'Responsive', 'TypeScript'],
		language: 'tsx',
		code: `import { useSyncExternalStore } from 'react';

export function useMediaQuery(query: string, serverFallback = false): boolean {
	return useSyncExternalStore(
		(onChange) => {
			const media = window.matchMedia(query);
			media.addEventListener('change', onChange);
			return () => media.removeEventListener('change', onChange);
		},
		() => window.matchMedia(query).matches,
		() => serverFallback
	);
}`,
		usage:
			'Use the hook for behaviour that genuinely needs JavaScript; prefer CSS media queries for layout and styling whenever possible.',
		dependencies: 'React 18+ (useSyncExternalStore)',
		compatibility: 'SSR/hydration safe with a server fallback; requires matchMedia in the browser.',
		relatedSnippets: ['react-debounce-hook', 'accessible-reduced-motion'],
		relatedTools: ['image-compressor', 'image-converter', 'image-resizer']
	}),
	snippet({
		slug: 'react-click-outside-hook',
		title: 'React click outside hook',
		shortDescription: 'Detect pointer clicks outside a referenced element for menus and dialogs.',
		description:
			'A clean click-outside hook using pointerdown events and a ref callback. Works for dropdowns, popovers and command menus.',
		category: 'React',
		tags: ['React', 'Hooks', 'UI', 'TypeScript'],
		language: 'tsx',
		code: `import { useEffect, useRef, type RefObject } from 'react';

export function useClickOutside<T extends HTMLElement>(
	onOutside: () => void
): RefObject<T | null> {
	const ref = useRef<T | null>(null);
	const callback = useRef(onOutside);
	callback.current = onOutside;

	useEffect(() => {
		function onPointerDown(event: PointerEvent) {
			if (ref.current && !ref.current.contains(event.target as Node)) {
				callback.current();
			}
		}
		document.addEventListener('pointerdown', onPointerDown);
		return () => document.removeEventListener('pointerdown', onPointerDown);
	}, []);

	return ref;
}`,
		usage:
			'Attach the returned ref to the container element. Use Escape and focus management in addition to this hook for accessible overlays.',
		dependencies: 'React 18+',
		compatibility:
			'Pointer events are supported by all modern browsers; use capture phase if other handlers stop propagation.',
		relatedSnippets: ['react-debounce-hook', 'react-clipboard-hook']
	}),
	snippet({
		slug: 'react-previous-value-hook',
		title: 'React previous value hook',
		shortDescription: 'Keep the previous render value for comparisons and transitions.',
		description:
			'Store the previous value of any prop or state across renders without triggering extra renders.',
		category: 'React',
		tags: ['React', 'Hooks', 'State'],
		language: 'tsx',
		code: `import { useEffect, useRef } from 'react';

export function usePrevious<T>(value: T): T | undefined {
	const ref = useRef<T | undefined>(undefined);

	useEffect(() => {
		ref.current = value;
	}, [value]);

	return ref.current;
}`,
		usage:
			'Compare the current and previous value to animate changes or derive direction; do not use it as a substitute for proper derived state.',
		dependencies: 'React 18+',
		compatibility: 'Works in React 18/19; the returned value updates after render.',
		relatedSnippets: ['react-debounce-hook', 'react-local-storage-hook']
	}),
	snippet({
		slug: 'react-clipboard-hook',
		title: 'React clipboard hook',
		shortDescription: 'Copy text to the clipboard with temporary copied state and error handling.',
		description:
			'A small clipboard hook with a timed feedback flag and graceful failure when the Clipboard API is unavailable.',
		category: 'React',
		tags: ['React', 'Hooks', 'Clipboard', 'TypeScript'],
		language: 'tsx',
		code: `import { useCallback, useEffect, useRef, useState } from 'react';

export function useCopyToClipboard(resetAfter = 1800) {
	const [copied, setCopied] = useState(false);
	const timer = useRef<number | null>(null);

	useEffect(() => {
		return () => {
			if (timer.current !== null) window.clearTimeout(timer.current);
		};
	}, []);

	const copy = useCallback(
		async (text: string) => {
			try {
				await navigator.clipboard.writeText(text);
				setCopied(true);
				if (timer.current !== null) window.clearTimeout(timer.current);
				timer.current = window.setTimeout(() => setCopied(false), resetAfter);
				return true;
			} catch {
				setCopied(false);
				return false;
			}
		},
		[resetAfter]
	);

	return { copied, copy };
}`,
		usage:
			'Call copy with plain text and show an accessible status announcement. Clipboard access usually requires a secure context.',
		dependencies: 'React 18+; Clipboard API',
		compatibility:
			'Clipboard API needs HTTPS/localhost and a user gesture; fallback to a selectable input if unavailable.',
		relatedSnippets: ['react-click-outside-hook', 'react-local-storage-hook']
	}),
	snippet({
		slug: 'react-intersection-observer-hook',
		title: 'React intersection observer hook',
		shortDescription:
			'Observe element visibility with IntersectionObserver and clean up observers.',
		description:
			'Track whether a referenced element is intersecting a root, useful for lazy sections, scroll reveals and analytics visibility.',
		category: 'React',
		tags: ['React', 'Hooks', 'IntersectionObserver', 'Performance'],
		language: 'tsx',
		code: `import { useEffect, useRef, useState } from 'react';

export function useInView<T extends Element>(options?: IntersectionObserverInit) {
	const ref = useRef<T | null>(null);
	const [inView, setInView] = useState(false);

	useEffect(() => {
		const node = ref.current;
		if (!node || typeof IntersectionObserver === 'undefined') return;
		const observer = new IntersectionObserver(([entry]) => {
			setInView(entry.isIntersecting);
		}, options);
		observer.observe(node);
		return () => observer.disconnect();
	}, [options?.root, options?.rootMargin, options?.threshold]);

	return { ref, inView };
}`,
		usage:
			'Use the ref on the element you want to observe. Avoid updating state in every intersection callback; throttle or act only on transitions.',
		dependencies: 'React 18+; IntersectionObserver',
		compatibility:
			'Supported in all current browsers; provide a visible default when IntersectionObserver is unavailable.',
		relatedSnippets: ['react-media-query-hook', 'accessible-reduced-motion'],
		relatedTools: ['svg-optimizer']
	}),
	snippet({
		slug: 'typescript-utility-types',
		title: 'TypeScript utility types',
		shortDescription:
			'A compact set of practical utility types for nullable, deep-partial and immutable shapes.',
		description:
			'Reusable TypeScript utility aliases for common object transformations that are easy to forget.',
		category: 'TypeScript',
		tags: ['TypeScript', 'Types', 'Utilities'],
		language: 'ts',
		code: `export type Nullable<T> = T | null;
export type Maybe<T> = T | null | undefined;

export type DeepPartial<T> = {
	[K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K];
};

export type Mutable<T> = {
	-readonly [K in keyof T]: T[K];
};

export type RequireAtLeastOne<T, Keys extends keyof T = keyof T> = Pick<
	T,
	Exclude<keyof T, Keys>
> &
	{
		[K in Keys]-?: Required<Pick<T, K>> & Partial<Pick<T, Exclude<Keys, K>>>;
	}[Keys];`,
		usage:
			'Keep utility types in a shared types module and prefer built-in Readonly, Partial, Pick and Omit before adding custom helpers.',
		dependencies: 'TypeScript 4.1+',
		compatibility: 'Type-only; no runtime output.',
		relatedSnippets: ['typescript-object-keys'],
		relatedGuides: ['typescript-project-architecture']
	}),
	snippet({
		slug: 'typescript-object-keys',
		title: 'Type-safe object keys',
		shortDescription: 'Type Object.keys and key iteration without unsafe string casts.',
		description:
			'Preserve key types when iterating objects in TypeScript using a typed helper rather than casting keys to string.',
		category: 'TypeScript',
		tags: ['TypeScript', 'Types', 'Objects'],
		language: 'ts',
		code: `export function objectKeys<T extends object>(value: T): Array<keyof T> {
	return Object.keys(value) as Array<keyof T>;
}

export function objectEntries<T extends object>(
	value: T
): Array<{ [K in keyof T]: [K, T[K]] }[keyof T]> {
	return Object.entries(value) as Array<{ [K in keyof T]: [K, T[K]] }[keyof T]>;
}

const widths = { sm: 640, md: 768, lg: 1024 };
for (const key of objectKeys(widths)) {
	const width: number = widths[key];
	console.log(key, width);
}`,
		usage:
			'Use the helper at object boundaries where the runtime already guarantees keys come from the object itself; avoid applying it to arbitrary JSON from untrusted sources without runtime validation.',
		dependencies: 'TypeScript 4.4+',
		compatibility:
			'Type-only helper; emitted runtime is a small wrapper around Object.keys/entries.',
		relatedSnippets: ['typescript-utility-types'],
		relatedGuides: ['typescript-project-architecture']
	}),
	snippet({
		slug: 'array-deduplication',
		title: 'Array deduplication',
		shortDescription:
			'Deduplicate arrays of primitives or objects using Set or a typed key function.',
		description:
			'Simple, dependency-free array deduplication helpers for primitive values and objects with a unique key.',
		category: 'JavaScript',
		tags: ['JavaScript', 'Arrays', 'Utilities'],
		language: 'ts',
		code: `export function unique<T>(values: readonly T[]): T[] {
	return [...new Set(values)];
}

export function uniqueBy<T>(values: readonly T[], getKey: (value: T) => string): T[] {
	const seen = new Set<string>();
	const result: T[] = [];
	for (const value of values) {
		const key = getKey(value);
		if (seen.has(key)) continue;
		seen.add(key);
		result.push(value);
	}
	return result;
}

const tags = unique(['react', 'typescript', 'react']);
const users = uniqueBy(
	[{ id: 1, name: 'A' }, { id: 1, name: 'A duplicate' }],
	(user) => String(user.id)
);`,
		usage:
			'Use unique for primitives and uniqueBy when objects need a stable identity key. Ensure the key really represents uniqueness.',
		dependencies: 'ES2015+',
		compatibility: 'Set preserves insertion order in modern JavaScript engines.',
		relatedSnippets: ['typescript-object-keys'],
		relatedTools: ['json-formatter']
	}),
	snippet({
		slug: 'currency-formatting',
		title: 'Currency formatting',
		shortDescription: 'Format numbers as currency with Intl.NumberFormat for any locale.',
		description:
			'Locale-aware currency formatting using the built-in Intl API, with a reusable formatter for repeated calls.',
		category: 'JavaScript',
		tags: ['JavaScript', 'Intl', 'Formatting'],
		language: 'ts',
		code: `export function formatCurrency(
	amount: number,
	currency = 'INR',
	locale = 'en-IN'
): string {
	return new Intl.NumberFormat(locale, {
		style: 'currency',
		currency,
		maximumFractionDigits: Number.isInteger(amount) ? 0 : 2
	}).format(amount);
}

// Reuse a formatter when formatting many values in a list.
const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
usd.format(19.95);`,
		usage:
			'Keep amounts in minor units or decimal strings for arithmetic and convert to major units only at display time.',
		dependencies: 'Intl.NumberFormat',
		compatibility:
			'Supported in all modern browsers and Node.js; currency display symbols depend on locale.',
		relatedSnippets: ['relative-date-formatting'],
		relatedTools: ['json-formatter', 'word-counter']
	}),
	snippet({
		slug: 'relative-date-formatting',
		title: 'Relative date formatting',
		shortDescription: 'Format relative times such as “3 days ago” with Intl.RelativeTimeFormat.',
		description:
			'Format a date relative to now using the best matching unit and the native Intl.RelativeTimeFormat API.',
		category: 'JavaScript',
		tags: ['JavaScript', 'Intl', 'Dates'],
		language: 'ts',
		code: `const UNITS: Array<[Intl.RelativeTimeFormatUnit, number]> = [
	['year', 365 * 24 * 60 * 60],
	['month', 30 * 24 * 60 * 60],
	['week', 7 * 24 * 60 * 60],
	['day', 24 * 60 * 60],
	['hour', 60 * 60],
	['minute', 60],
	['second', 1]
];

export function formatRelativeDate(
	target: Date,
	base: Date = new Date(),
	locale = 'en'
): string {
	const diffSeconds = (target.getTime() - base.getTime()) / 1000;
	const formatter = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });
	const abs = Math.abs(diffSeconds);
	for (const [unit, seconds] of UNITS) {
		if (abs >= seconds || unit === 'second') {
			return formatter.format(Math.round(diffSeconds / seconds), unit);
		}
	}
	return formatter.format(0, 'second');
}`,
		usage:
			'Use an absolute date alongside relative text for important timestamps, and pass the same time zone context to both when needed.',
		dependencies: 'Intl.RelativeTimeFormat',
		compatibility: 'Modern browsers and Node.js 14+.',
		relatedSnippets: ['currency-formatting'],
		relatedTools: ['timestamp-converter']
	}),
	snippet({
		slug: 'url-query-parameters',
		title: 'URL query parameter handling',
		shortDescription: 'Read, update and encode URL query parameters safely with URLSearchParams.',
		description:
			'Practical patterns for reading single and repeated query parameters and building a clean URL without manual string concatenation.',
		category: 'JavaScript',
		tags: ['JavaScript', 'URL', 'Query', 'Browser'],
		language: 'ts',
		code: `export function getQueryParams(url: string = window.location.href) {
	const params = new URL(url).searchParams;
	return {
		value: (key: string) => params.get(key),
		all: (key: string) => params.getAll(key),
		has: (key: string) => params.has(key)
	};
}

export function setQueryParam(url: string, key: string, value: string | null): string {
	const next = new URL(url, window.location.origin);
	if (value === null) next.searchParams.delete(key);
	else next.searchParams.set(key, value);
	return next.toString();
}

// Read a single value safely.
const search = new URLSearchParams(window.location.search);
const page = Number(search.get('page') ?? '1');`,
		usage:
			'Use URLSearchParams to avoid encoding mistakes. Validate and coerce values before using them in application logic.',
		dependencies: 'URL, URLSearchParams',
		compatibility: 'Modern browsers and Node.js 10+.',
		relatedSnippets: ['react-clipboard-hook'],
		relatedTools: ['query-parser', 'url-encoder']
	}),
	snippet({
		slug: 'css-fluid-typography',
		title: 'CSS fluid typography',
		shortDescription: 'Scale text smoothly between viewport sizes with clamp() and a linear slope.',
		description:
			'Use CSS clamp with a viewport-based preferred value to create fluid headings and body text without breakpoint jumps.',
		category: 'CSS',
		tags: ['CSS', 'Typography', 'Responsive', 'Clamp'],
		language: 'css',
		code: `:root {
	/* 2rem at 320px, 4rem at 1280px */
	--heading-fluid: clamp(2rem, 1.333rem + 3.333vw, 4rem);
	--body-fluid: clamp(1rem, 0.94rem + 0.3vw, 1.125rem);
}

h1 {
	font-size: var(--heading-fluid);
	line-height: 1.05;
}

/* Keep a sensible maximum on very wide screens. */
@media (min-width: 90rem) {
	h1 {
		font-size: 4rem;
	}
}`,
		usage:
			'Calculate the preferred value so the minimum and maximum align at your chosen viewport bounds; use rem for accessibility.',
		dependencies: 'CSS clamp()',
		compatibility: 'Supported in all current browsers.',
		relatedTools: ['clamp-calculator', 'css-unit-converter'],
		relatedGuides: ['fluid-typography-css']
	}),
	snippet({
		slug: 'css-text-truncation',
		title: 'CSS text truncation',
		shortDescription: 'Single-line and multi-line text truncation with accessible markup.',
		description:
			'Clean CSS patterns for ellipsis truncation on single lines and clamped multi-line text.',
		category: 'CSS',
		tags: ['CSS', 'Text', 'Layout'],
		language: 'css',
		code: `.truncate {
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
	min-width: 0;
}

.clamp-2 {
	display: -webkit-box;
	-webkit-box-orient: vertical;
	-webkit-line-clamp: 2;
	line-clamp: 2;
	overflow: hidden;
}

/* In flex/grid children, allow shrinking so truncation can work. */
.flex-child {
	min-width: 0;
}`,
		usage:
			'Truncated text should remain available in the DOM for screen readers; use the full value in a title or aria-label only when necessary.',
		dependencies: 'CSS line-clamp',
		compatibility:
			'Single-line truncation is widely supported; line-clamp is supported in current browsers.',
		relatedSnippets: ['css-responsive-grids'],
		relatedTools: ['word-counter', 'case-converter']
	}),
	snippet({
		slug: 'css-responsive-grids',
		title: 'CSS responsive grids',
		shortDescription: 'Responsive card grids using auto-fit, minmax and CSS custom properties.',
		description:
			'Create responsive grids without media queries using minmax() and auto-fit, with a minimum readable card width.',
		category: 'CSS',
		tags: ['CSS', 'Grid', 'Responsive', 'Layout'],
		language: 'css',
		code: `.grid-auto {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
	gap: clamp(18px, 2.5vw, 32px);
}

.grid-fixed {
	display: grid;
	grid-template-columns: repeat(12, minmax(0, 1fr));
	gap: 24px;
}

.grid-fixed > .span-6 {
	grid-column: span 6;
}

@media (max-width: 48rem) {
	.grid-fixed > .span-6 {
		grid-column: 1 / -1;
	}
}`,
		usage:
			'Use minmax(0, 1fr) to prevent long words or embedded content from stretching a column unexpectedly.',
		dependencies: 'CSS Grid',
		compatibility: 'Supported in all current browsers.',
		relatedTools: ['grid-generator', 'aspect-ratio'],
		relatedGuides: ['fluid-typography-css']
	}),
	snippet({
		slug: 'tailwind-theme-variables',
		title: 'Tailwind reusable theme variables',
		shortDescription: 'Define semantic colours and typography tokens with Tailwind CSS v4 @theme.',
		description:
			'A Tailwind CSS v4 theme token pattern that keeps raw values in one place and exposes semantic utility classes.',
		category: 'Tailwind CSS',
		tags: ['Tailwind CSS', 'CSS Variables', 'Design System'],
		language: 'css',
		code: `@import 'tailwindcss';

@theme {
	--font-display: 'Space Grotesk', sans-serif;
	--font-body: 'Inter', sans-serif;

	--color-canvas: #ffffff;
	--color-ink: #101010;
	--color-brand-500: #875cff;
	--color-brand-600: #7048e8;
}

/* Use tokens through utilities or CSS variables. */
.button-primary {
	background-color: var(--color-brand-500);
	color: var(--color-canvas);
}

.button-primary:hover {
	background-color: var(--color-brand-600);
}`,
		usage:
			'Name tokens by role where possible; reference them through utilities such as bg-brand-500 or CSS variables instead of repeating raw hex values.',
		dependencies: 'Tailwind CSS v4',
		compatibility:
			'The @theme directive is Tailwind CSS v4; v3 projects use tailwind.config and CSS variables instead.',
		relatedTools: ['tailwind-colors', 'gradient-generator', 'contrast-checker'],
		relatedGuides: ['tailwind-v4-theming', 'reusable-design-system']
	}),
	snippet({
		slug: 'express-async-error-handling',
		title: 'Express async error handling',
		shortDescription:
			'Wrap async Express route handlers and forward errors to a single middleware.',
		description:
			'A small async wrapper for Express 4-style handlers plus a central error handler that returns consistent JSON errors.',
		category: 'Express',
		tags: ['Express', 'Node.js', 'Error Handling', 'API'],
		language: 'ts',
		code: `import type { NextFunction, Request, RequestHandler, Response } from 'express';

type AsyncHandler = (req: Request, res: Response, next: NextFunction) => Promise<unknown>;

export function asyncHandler(handler: AsyncHandler): RequestHandler {
	return (req, res, next) => {
		Promise.resolve(handler(req, res, next)).catch(next);
	};
}

export function errorHandler(
	error: unknown,
	_req: Request,
	res: Response,
	_next: NextFunction
) {
	console.error(error);
	res.status(500).json({ error: 'Internal server error' });
}

// app.get('/users/:id', asyncHandler(async (req, res) => { ... }));`,
		usage:
			'Register errorHandler after all routes. Express 5 automatically forwards rejected promises, but the wrapper remains useful for Express 4.',
		dependencies: 'Express 4 or 5; TypeScript types for Express',
		compatibility:
			'Express 4 requires the wrapper for rejected promises; Express 5 forwards them automatically.',
		relatedSnippets: ['url-query-parameters', 'typescript-utility-types'],
		relatedGuides: ['deploying-nodejs-applications']
	}),
	snippet({
		slug: 'react-router-metadata',
		title: 'React Router metadata example',
		shortDescription: 'Export per-route metadata in React Router v7 framework mode.',
		description:
			'Show how a route module returns title, description and Open Graph tags through the meta export in React Router framework mode.',
		category: 'React Router',
		tags: ['React Router', 'SEO', 'Meta', 'TypeScript'],
		language: 'ts',
		code: `import type { Route } from './+types/blog-post';

export function meta({ data }: Route.MetaArgs) {
	const post = data?.post;
	return [
		{ title: post ? post.title + ' | Bhavya Panchal' : 'Blog' },
		{ name: 'description', content: post?.description ?? 'Engineering notes.' },
		{ property: 'og:title', content: post?.title ?? 'Blog' },
		{ property: 'og:description', content: post?.description ?? '' },
		{ property: 'og:type', content: 'article' }
	];
}

export default function BlogPost({ loaderData }: Route.ComponentProps) {
	return <article><h1>{loaderData.post.title}</h1></article>;
}`,
		usage:
			'Return metadata from each route module so direct requests and client navigations both update the document head. Canonical and JSON-LD usually belong in the root layout or a shared component.',
		dependencies: 'React Router v7 framework mode',
		compatibility:
			'The meta export is React Router v7 framework mode; Remix v2 uses the same convention.',
		relatedSnippets: ['accessible-reduced-motion'],
		relatedGuides: ['react-router-seo']
	}),
	snippet({
		slug: 'accessible-reduced-motion',
		title: 'Accessible reduced-motion handling',
		shortDescription:
			'Respect prefers-reduced-motion in CSS and JavaScript without breaking functionality.',
		description:
			'Reduce or disable non-essential motion for visitors who request less motion, while keeping content and interactions usable.',
		category: 'CSS',
		tags: ['Accessibility', 'CSS', 'Animation', 'JavaScript'],
		language: 'ts',
		code: `/* CSS: remove non-essential movement and smooth scrolling. */
@media (prefers-reduced-motion: reduce) {
	*, *::before, *::after {
		animation-duration: 0.01ms !important;
		animation-iteration-count: 1 !important;
		transition-duration: 0.01ms !important;
		scroll-behavior: auto !important;
	}
}

/* JavaScript: check the preference before running an animation loop. */
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reducedMotion) {
	// start requestAnimationFrame loop or pointer-driven effect
}`,
		usage:
			'Make reduced-motion the unanimated state, not an error state. Never rely on animation alone to reveal essential content.',
		dependencies: 'CSS media query; window.matchMedia',
		compatibility: 'Supported in all modern browsers.',
		relatedTools: ['easing-generator'],
		relatedGuides: ['accessible-react-components']
	})
];

export const publishedSnippets = snippets.filter((item) => item.status === 'published');
export const snippetCategories = Array.from(
	new Set(publishedSnippets.map((item) => item.category))
);

export function getSnippet(slug: string): SnippetDefinition | undefined {
	return publishedSnippets.find((item) => item.slug === slug);
}

export function snippetsBySlugs(slugs: readonly string[] | undefined): SnippetDefinition[] {
	if (!slugs) return [];
	return slugs
		.map((slug) => getSnippet(slug))
		.filter((item): item is SnippetDefinition => Boolean(item));
}
