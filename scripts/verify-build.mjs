/**
 * Static verification for the prerendered production build.
 * Run after `yarn build`: node scripts/verify-build.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const outputDir = path.join(root, '.svelte-kit', 'output', 'prerendered', 'pages');
const staticDir = path.join(root, 'static');
const origin = 'https://www.bhavyapanchal.in';
const removedRoutes = [
	'/uses',
	'/now',
	'/journey',
	'/changelog',
	'/open-source',
	'/colophon',
	'/card'
];
const legacyRoutes = [
	'/about-me',
	'/projects',
	'/services/nextjs-development',
	'/work/ats-platform',
	'/work/kreonow',
	'/blog/building-accessible-web-applications',
	'/blog/react-performance-optimization-techniques',
	'/blog/sveltekit-vs-nextjs-2026'
];

const errors = [];
const fail = (message) => errors.push(message);

function htmlFileForRoute(route) {
	if (route === '/') return path.join(outputDir, 'index.html');
	return path.join(outputDir, `${route.replace(/^\/+|\/+$/g, '')}.html`);
}

for (const legacy of legacyRoutes) {
	const legacyFile = htmlFileForRoute(legacy);
	if (fs.existsSync(legacyFile)) {
		// SvelteKit emits a minimal meta-refresh HTML fallback for 301 redirects.
		const legacyHtml = fs.readFileSync(legacyFile, 'utf8');
		if (!/<meta http-equiv="refresh"/i.test(legacyHtml)) {
			fail(`Legacy route ${legacy} exists but is not a redirect page.`);
		}
	}
}

const sitemapFile = path.join(outputDir, 'sitemap.xml');
if (!fs.existsSync(sitemapFile)) {
	console.error('Missing prerendered sitemap.xml. Run `yarn build` first.');
	process.exit(1);
}
const sitemap = fs.readFileSync(sitemapFile, 'utf8');
const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
	.map((match) => new URL(match[1]).pathname)
	.filter(Boolean);

if (new Set(routes).size !== routes.length) fail('Sitemap contains duplicate URLs.');
for (const removed of removedRoutes) {
	if (routes.includes(removed)) fail(`Removed route still appears in sitemap: ${removed}`);
}
for (const legacy of legacyRoutes) {
	if (routes.includes(legacy)) fail(`Legacy redirect must not appear in sitemap: ${legacy}`);
}
if (!routes.includes('/services')) fail('Live /services page missing from sitemap.');

const titles = new Map();
const descriptions = new Map();
const ogFiles = new Set();
let checked = 0;

for (const route of routes) {
	const file = htmlFileForRoute(route);
	if (!fs.existsSync(file)) {
		fail(`Sitemap route has no prerendered HTML: ${route}`);
		continue;
	}
	const html = fs.readFileSync(file, 'utf8');
	const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim() ?? '';
	const description =
		html.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/i)?.[1]?.trim() ?? '';
	const canonical = html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]*)"/i)?.[1] ?? '';
	const h1Count = (html.match(/<h1[\s>]/gi) ?? []).length;

	if (!title) fail(`Missing <title>: ${route}`);
	if (!description) fail(`Missing meta description: ${route}`);
	const expectedCanonical = `${origin}${route === '/' ? '/' : route.replace(/\/$/, '')}`;
	if (canonical !== expectedCanonical) {
		fail(
			`Canonical mismatch on ${route}: expected ${expectedCanonical}, got ${canonical || 'none'}`
		);
	}
	if (h1Count !== 1) fail(`Expected exactly one <h1> on ${route}, found ${h1Count}`);

	if (title) {
		if (titles.has(title)) fail(`Duplicate title "${title}" on ${route} and ${titles.get(title)}`);
		titles.set(title, route);
	}
	if (description) {
		if (descriptions.has(description)) {
			fail(`Duplicate description on ${route} and ${descriptions.get(description)}`);
		}
		descriptions.set(description, route);
	}

	const ogImage =
		html.match(/<meta[^>]*property="og:image"[^>]*content="([^"]*)"/i)?.[1] ??
		html.match(/<meta[^>]*content="([^"]*)"[^>]*property="og:image"/i)?.[1] ??
		'';
	if (ogImage) {
		const pathname = new URL(ogImage, origin).pathname;
		const asset = path.join(staticDir, pathname.replace(/^\/+/, ''));
		ogFiles.add(pathname);
		if (!fs.existsSync(asset)) fail(`Social image missing on ${route}: ${pathname}`);
	} else {
		fail(`Missing og:image on ${route}`);
	}
	checked += 1;
}

const rssFile = path.join(outputDir, 'rss.xml');
if (!fs.existsSync(rssFile)) {
	fail('Missing prerendered rss.xml.');
} else {
	const rss = fs.readFileSync(rssFile, 'utf8');
	const items = (rss.match(/<item>/g) ?? []).length;
	if (!rss.includes('<rss') || items === 0) fail('RSS feed is malformed or empty.');
	if (items !== 2) fail(`Expected 2 published RSS items, found ${items}.`);
}

if (errors.length) {
	console.error(`Build verification failed with ${errors.length} issue(s):`);
	for (const error of errors) console.error(`- ${error}`);
	process.exit(1);
}

console.log(
	`Verified ${checked} sitemap URLs: prerendered HTML, unique metadata, canonical URLs, single H1 and ${ogFiles.size} existing social images. RSS contains 2 items.`
);
