import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
	parseColor,
	rgbToHex,
	rgbToHsl,
	hslToRgb,
	contrastRatio,
	accessibleTextOn,
	rgbToOklch,
	oklchToRgb,
	buildTailwindScale
} from '../src/lib/tools/color.ts';
import { parseJson, formatJson } from '../src/lib/tools/json.ts';
import { lineDiff, diffStats } from '../src/lib/tools/diff.ts';
import { jsonToTypeScript, parseJsonInput } from '../src/lib/tools/typescript.ts';
import { renderMarkdown } from '../src/lib/tools/markdown.ts';
import { highlightCode } from '../src/lib/tools/highlight.ts';
import { parseCron, describeCron, nextCronRuns } from '../src/lib/tools/cron.ts';

test('colour parsing and conversions round-trip basic values', () => {
	assert.deepEqual(parseColor('#ff0000'), { r: 255, g: 0, b: 0 });
	assert.deepEqual(parseColor('rgb(0, 128, 255)'), { r: 0, g: 128, b: 255 });
	assert.equal(parseColor('not-a-colour'), null);
	assert.equal(rgbToHex({ r: 135, g: 92, b: 255 }), '#875cff');
	assert.deepEqual(hslToRgb(rgbToHsl({ r: 255, g: 0, b: 0 })), { r: 255, g: 0, b: 0 });
});

test('contrast and accessibility helpers calculate WCAG ratios', () => {
	const white = { r: 255, g: 255, b: 255 };
	const black = { r: 0, g: 0, b: 0 };
	assert.ok(Math.abs(contrastRatio(white, black) - 21) < 0.001);
	assert.equal(accessibleTextOn(white), '#000000');
	assert.equal(accessibleTextOn(black), '#ffffff');
});

test('OKLCH conversion round-trips a colour within rounding tolerance', () => {
	const original = { r: 135, g: 92, b: 255 };
	const roundTrip = oklchToRgb(rgbToOklch(original));
	assert.ok(Math.abs(roundTrip.r - original.r) <= 1);
	assert.ok(Math.abs(roundTrip.g - original.g) <= 1);
	assert.ok(Math.abs(roundTrip.b - original.b) <= 1);
});

test('Tailwind scale produces all expected shades centred on the base colour', () => {
	const scale = buildTailwindScale({ r: 255, g: 0, b: 0 });
	assert.equal(Object.keys(scale).length, 11);
	assert.deepEqual(scale[500], { r: 255, g: 0, b: 0 });
});

test('JSON parsing reports validation errors and flags unsafe integers', () => {
	const valid = parseJson('{"name":"Bhavya","count":2}');
	assert.equal(valid.ok, true);
	assert.equal(formatJson({ a: 1 }, 2), '{\n  "a": 1\n}');

	const invalid = parseJson('{"a": 1,,}');
	assert.equal(invalid.ok, false);
	if (!invalid.ok) {
		assert.equal(invalid.error.line, 1);
		assert.equal(invalid.error.column, 9);
	}
	const unsafe = parseJson('{"big": 123456789012345678901234567890}');
	assert.equal(unsafe.ok, true);
	if (unsafe.ok) assert.equal(unsafe.unsafeNumber, true);
});

test('line diff reports added, removed and unchanged lines', () => {
	const diff = lineDiff('alpha\nbeta\ngamma', 'alpha\nBETA\ngamma\ndelta');
	const stats = diffStats(diff);
	assert.equal(stats.removed, 1);
	assert.equal(stats.added, 2);
	assert.equal(stats.unchanged, 2);
});

test('TypeScript generator emits interfaces and handles invalid JSON input', () => {
	const output = jsonToTypeScript(
		{ id: 1, name: 'Bhavya', roles: ['dev'], profile: { avatar: 'x' } },
		{ rootName: 'Root', exportKeyword: true, useTypeAliases: false, optionalNullish: false }
	);
	assert.match(output, /export interface Root/);
	assert.match(output, /profile: RootProfile/);
	assert.match(output, /roles: Array<string>/);
	assert.equal(parseJsonInput('{oops}').ok, false);
});

test('Markdown renderer escapes HTML and blocks unsafe link schemes', () => {
	const html = renderMarkdown(
		'# Hello\n\n**bold** and ~~old~~\n\n[bad](javascript:alert(1))\n\n```ts\nconst x = 1;\n```'
	);
	assert.match(html, /<h1>Hello<\/h1>/);
	assert.match(html, /<strong>bold<\/strong>/);
	assert.match(html, /<del>old<\/del>/);
	assert.doesNotMatch(html, /javascript:/i);
	assert.match(html, /const x = 1;/);
	assert.doesNotMatch(html, /[\uE000\uE001]/);
});

test('syntax highlighter escapes source HTML without leaving tokens behind', () => {
	const highlighted = highlightCode('const tag = "<script>";', 'ts');
	assert.match(highlighted, /code-token-keyword/);
	assert.doesNotMatch(highlighted, /<script>/);
	assert.match(highlighted, /&lt;script&gt;/);
	assert.doesNotMatch(highlighted, /[\uE000\uE001]/);
});

test('cron parser validates expressions and generates runs', () => {
	assert.equal(parseCron('* * * * *').valid, true);
	assert.equal(parseCron('not a cron').valid, false);
	assert.match(describeCron('*/15 * * * *'), /15/);
	const result = nextCronRuns('0 * * * *', new Date('2027-01-01T00:30:00Z'), 'UTC', 3);
	assert.equal(result.runs.length, 3);
	assert.equal(result.truncated, false);
	assert.ok(result.runs.every((run) => run instanceof Date));
});
