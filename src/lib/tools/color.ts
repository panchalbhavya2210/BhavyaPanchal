export type RGB = { r: number; g: number; b: number };
export type HSL = { h: number; s: number; l: number };
export type OKLCH = { l: number; c: number; h: number };

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const wrapHue = (h: number) => ((h % 360) + 360) % 360;

export function parseColor(input: string): RGB | null {
	const value = input.trim().toLowerCase();
	if (!value) return null;
	if (value.startsWith('#')) {
		const hex = value.slice(1);
		if (/^[0-9a-f]{3}$/.test(hex)) {
			return {
				r: parseInt(hex[0] + hex[0], 16),
				g: parseInt(hex[1] + hex[1], 16),
				b: parseInt(hex[2] + hex[2], 16)
			};
		}
		if (/^[0-9a-f]{6}$/.test(hex)) {
			return {
				r: parseInt(hex.slice(0, 2), 16),
				g: parseInt(hex.slice(2, 4), 16),
				b: parseInt(hex.slice(4, 6), 16)
			};
		}
		return null;
	}
	if (/^rgba?\(/.test(value)) {
		const match = value.match(/rgba?\(\s*([^)]+)\)/);
		if (!match) return null;
		const parts = match[1]
			.split(/[\s,/]+/)
			.filter(Boolean)
			.slice(0, 3);
		if (parts.length !== 3) return null;
		const nums = parts.map((part) =>
			part.endsWith('%') ? (parseFloat(part) / 100) * 255 : parseFloat(part)
		);
		if (nums.some((n) => Number.isNaN(n))) return null;
		return {
			r: Math.round(clamp(nums[0], 0, 255)),
			g: Math.round(clamp(nums[1], 0, 255)),
			b: Math.round(clamp(nums[2], 0, 255))
		};
	}
	if (/^hsla?\(/.test(value)) {
		const match = value.match(/hsla?\(\s*([^)]+)\)/);
		if (!match) return null;
		const parts = match[1]
			.split(/[\s,/]+/)
			.filter(Boolean)
			.slice(0, 3);
		if (parts.length !== 3) return null;
		const h = parseFloat(parts[0]);
		const s = parseFloat(parts[1]);
		const l = parseFloat(parts[2]);
		if ([h, s, l].some((n) => Number.isNaN(n))) return null;
		return hslToRgb({ h: wrapHue(h), s: clamp(s, 0, 100), l: clamp(l, 0, 100) });
	}
	return null;
}

export function rgbToHex({ r, g, b }: RGB): string {
	const toHex = (n: number) =>
		Math.round(clamp(n, 0, 255))
			.toString(16)
			.padStart(2, '0');
	return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

export function rgbToHsl({ r, g, b }: RGB): HSL {
	const rn = r / 255;
	const gn = g / 255;
	const bn = b / 255;
	const max = Math.max(rn, gn, bn);
	const min = Math.min(rn, gn, bn);
	const delta = max - min;
	const l = (max + min) / 2;
	if (delta === 0) return { h: 0, s: 0, l: l * 100 };
	const s = delta / (1 - Math.abs(2 * l - 1));
	let h: number;
	if (max === rn) h = 60 * (((gn - bn) / delta) % 6);
	else if (max === gn) h = 60 * ((bn - rn) / delta + 2);
	else h = 60 * ((rn - gn) / delta + 4);
	return { h: wrapHue(h), s: s * 100, l: l * 100 };
}

export function hslToRgb({ h, s, l }: HSL): RGB {
	const sn = clamp(s, 0, 100) / 100;
	const ln = clamp(l, 0, 100) / 100;
	const c = (1 - Math.abs(2 * ln - 1)) * sn;
	const x = c * (1 - Math.abs(((wrapHue(h) / 60) % 2) - 1));
	const m = ln - c / 2;
	let rp: number;
	let gp: number;
	let bp: number;
	if (h < 60) [rp, gp, bp] = [c, x, 0];
	else if (h < 120) [rp, gp, bp] = [x, c, 0];
	else if (h < 180) [rp, gp, bp] = [0, c, x];
	else if (h < 240) [rp, gp, bp] = [0, x, c];
	else if (h < 300) [rp, gp, bp] = [x, 0, c];
	else [rp, gp, bp] = [c, 0, x];
	return {
		r: Math.round(clamp((rp + m) * 255, 0, 255)),
		g: Math.round(clamp((gp + m) * 255, 0, 255)),
		b: Math.round(clamp((bp + m) * 255, 0, 255))
	};
}

function srgbToLinear(value: number): number {
	const n = value / 255;
	return n <= 0.04045 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4);
}

function linearToSrgb(value: number): number {
	const clipped = clamp(value, 0, 1);
	const srgb = clipped <= 0.0031308 ? clipped * 12.92 : 1.055 * Math.pow(clipped, 1 / 2.4) - 0.055;
	return Math.round(clamp(srgb * 255, 0, 255));
}

export function rgbToOklch({ r, g, b }: RGB): OKLCH {
	const lr = srgbToLinear(r);
	const lg = srgbToLinear(g);
	const lb = srgbToLinear(b);
	const l = 0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb;
	const m = 0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb;
	const s = 0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb;
	const l_ = Math.cbrt(l);
	const m_ = Math.cbrt(m);
	const s_ = Math.cbrt(s);
	const L = 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_;
	const a = 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_;
	const bb = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_;
	const c = Math.sqrt(a * a + bb * bb);
	const h = wrapHue((Math.atan2(bb, a) * 180) / Math.PI);
	return { l: L, c, h };
}

export function oklchToRgb({ l, c, h }: OKLCH): RGB {
	const hr = (wrapHue(h) * Math.PI) / 180;
	const a = c * Math.cos(hr);
	const bb = c * Math.sin(hr);
	const l_ = l + 0.3963377774 * a + 0.2158037573 * bb;
	const m_ = l - 0.1055613458 * a - 0.0638541728 * bb;
	const s_ = l - 0.0894841775 * a - 1.291485548 * bb;
	const ll = l_ ** 3;
	const mm = m_ ** 3;
	const ss = s_ ** 3;
	const r = 4.0767416621 * ll - 3.3077115913 * mm + 0.2309699292 * ss;
	const g = -1.2684380046 * ll + 2.6097574011 * mm - 0.3413193965 * ss;
	const b = -0.0041960863 * ll - 0.7034186147 * mm + 1.707614701 * ss;
	return { r: linearToSrgb(r), g: linearToSrgb(g), b: linearToSrgb(b) };
}

export function formatRgb(rgb: RGB): string {
	return `rgb(${Math.round(rgb.r)}, ${Math.round(rgb.g)}, ${Math.round(rgb.b)})`;
}

export function formatHsl(hsl: HSL): string {
	return `hsl(${Math.round(hsl.h)} ${hsl.s.toFixed(1)}% ${hsl.l.toFixed(1)}%)`;
}

export function formatOklch({ l, c, h }: OKLCH): string {
	return `oklch(${(l * 100).toFixed(1)}% ${c.toFixed(3)} ${Math.round(wrapHue(h))})`;
}

export function relativeLuminance({ r, g, b }: RGB): number {
	return 0.2126 * srgbToLinear(r) + 0.7152 * srgbToLinear(g) + 0.0722 * srgbToLinear(b);
}

export function contrastRatio(a: RGB, b: RGB): number {
	const la = relativeLuminance(a);
	const lb = relativeLuminance(b);
	const lighter = Math.max(la, lb);
	const darker = Math.min(la, lb);
	return (lighter + 0.05) / (darker + 0.05);
}

export function accessibleTextOn(background: RGB): '#000000' | '#ffffff' {
	return contrastRatio(background, { r: 0, g: 0, b: 0 }) >=
		contrastRatio(background, { r: 255, g: 255, b: 255 })
		? '#000000'
		: '#ffffff';
}

export const TAILWIND_SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const;
export type TailwindShade = (typeof TAILWIND_SHADES)[number];

/**
 * Build a perceptual 50–950 scale from a base colour using OKLCH.
 * The base colour is anchored as shade 500; hue is preserved and chroma is
 * tapered toward the light and dark ends.
 */
export function buildTailwindScale(base: RGB): Record<TailwindShade, RGB> {
	const baseOklch = rgbToOklch(base);
	const baseL = clamp(baseOklch.l, 0.28, 0.78);
	const targets: Record<TailwindShade, { l: number; c: number }> = {
		50: { l: 0.975, c: baseOklch.c * 0.16 },
		100: { l: 0.94, c: baseOklch.c * 0.28 },
		200: { l: 0.885, c: baseOklch.c * 0.45 },
		300: { l: 0.81, c: baseOklch.c * 0.65 },
		400: { l: 0.72, c: baseOklch.c * 0.85 },
		500: { l: baseL, c: baseOklch.c },
		600: { l: Math.max(0.22, baseL - 0.09), c: baseOklch.c * 0.98 },
		700: { l: Math.max(0.18, baseL - 0.18), c: baseOklch.c * 0.9 },
		800: { l: Math.max(0.15, baseL - 0.27), c: baseOklch.c * 0.78 },
		900: { l: Math.max(0.12, baseL - 0.35), c: baseOklch.c * 0.64 },
		950: { l: Math.max(0.09, baseL - 0.43), c: baseOklch.c * 0.5 }
	};
	const out = {} as Record<TailwindShade, RGB>;
	for (const shade of TAILWIND_SHADES) {
		const target = targets[shade];
		out[shade] = oklchToRgb({ l: clamp(target.l), c: Math.max(0, target.c), h: baseOklch.h });
	}
	return out;
}

export function hexColor(value: string): string {
	const rgb = parseColor(value);
	return rgb ? rgbToHex(rgb) : value;
}
