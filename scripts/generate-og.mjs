/**
 * Build-time social preview generator.
 *
 * Uses the locally installed Chrome/Edge headless browser to render branded
 * 1200x630 PNG cards for tools, snippets, guides, blog posts, case studies,
 * lab experiments and static pages. No paid APIs or runtime services required.
 *
 * Usage: node scripts/generate-og.mjs
 * Optional: CHROME_PATH=/path/to/chrome node scripts/generate-og.mjs
 */
import { createServer } from 'vite';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';

const execFileAsync = promisify(execFile);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outputRoot = path.join(root, 'static', 'og');

function findChrome() {
	const candidates = [
		process.env.CHROME_PATH,
		'C:/Program Files/Google/Chrome/Application/chrome.exe',
		'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
		'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
		'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
		'/usr/bin/google-chrome',
		'/usr/bin/chromium',
		'/usr/bin/chromium-browser',
		'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
	].filter(Boolean);
	for (const candidate of candidates) if (fs.existsSync(candidate)) return candidate;
	return null;
}

function escapeHtml(value) {
	return String(value)
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;');
}

function fontScale(title) {
	if (title.length > 54) return 46;
	if (title.length > 38) return 54;
	if (title.length > 24) return 64;
	return 76;
}

function renderCard(entry) {
	const fontSize = fontScale(entry.title);
	return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
@font-face { font-family: 'Space Grotesk'; src: url('/fonts/space-grotesk-latin.woff2') format('woff2'); font-weight: 300 700; font-display: block; }
@font-face { font-family: 'Inter'; src: url('/fonts/inter-latin.woff2') format('woff2'); font-weight: 400 700; font-display: block; }
@font-face { font-family: 'Geist Mono'; src: url('/fonts/geist-mono-latin.woff2') format('woff2'); font-weight: 400 500; font-display: block; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { width: 1200px; height: 630px; overflow: hidden; background: #070707; color: #f5f5f5; }
body { font-family: 'Inter', sans-serif; position: relative; }
.card { position: absolute; inset: 0; padding: 66px 72px 58px; display: flex; flex-direction: column; justify-content: space-between; }
.glow { position: absolute; border-radius: 50%; filter: blur(2px); opacity: 0.92; }
.glow--a { width: 480px; height: 480px; right: -120px; top: -190px; background: radial-gradient(circle, #875cff 0%, rgba(135,92,255,0) 68%); }
.glow--b { width: 460px; height: 460px; right: 120px; bottom: -260px; background: radial-gradient(circle, #e94e9b 0%, rgba(233,78,155,0) 68%); }
.glow--c { width: 360px; height: 360px; left: -170px; bottom: -200px; background: radial-gradient(circle, #ff8958 0%, rgba(255,137,88,0) 68%); }
.grid { position: absolute; inset: 0; background-image: linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px); background-size: 72px 72px; mask-image: linear-gradient(to bottom, rgba(0,0,0,0.8), transparent 85%); }
.top { position: relative; z-index: 2; display: flex; justify-content: space-between; align-items: center; }
.brand { font-family: 'Space Grotesk', sans-serif; font-size: 24px; font-weight: 600; letter-spacing: -0.04em; }
.brand span { color: #ff8958; }
.category { display: inline-flex; align-items: center; gap: 10px; padding: 8px 14px; border: 1px solid rgba(255,255,255,0.25); border-radius: 999px; font-family: 'Geist Mono', monospace; font-size: 13px; letter-spacing: 0.08em; text-transform: uppercase; color: #d4d4d4; background: rgba(0,0,0,0.25); }
.category::before { content: ''; width: 7px; height: 7px; border-radius: 50%; background: linear-gradient(135deg, #875cff, #e94e9b, #ff8958); }
.main { position: relative; z-index: 2; max-width: 940px; padding-top: 16px; }
.title { font-family: 'Space Grotesk', sans-serif; font-size: ${fontSize}px; line-height: 1.02; font-weight: 500; letter-spacing: -0.055em; text-wrap: balance; color: #f7f7f5; }
.period { color: #ff8958; }
.description { margin-top: 18px; max-width: 760px; color: #b3b3b3; font-size: 20px; line-height: 1.45; letter-spacing: -0.01em; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.bottom { position: relative; z-index: 2; display: flex; justify-content: space-between; align-items: center; padding-top: 22px; border-top: 1px solid rgba(255,255,255,0.16); font-family: 'Geist Mono', monospace; font-size: 13px; letter-spacing: 0.05em; text-transform: uppercase; color: #a3a3a3; }
.bottom strong { color: #f5f5f5; font-weight: 500; }
.gradient-rule { position: absolute; left: 0; bottom: 0; height: 7px; width: 100%; background: linear-gradient(105deg, #875cff 0%, #e94e9b 50%, #ff8958 100%); z-index: 3; }
</style>
</head>
<body>
	<div class="glow glow--a"></div><div class="glow glow--b"></div><div class="glow glow--c"></div>
	<div class="grid"></div>
	<div class="card">
		<div class="top">
			<div class="brand">bhavyapanchal<span>.</span>in</div>
			<div class="category">${escapeHtml(entry.category)}</div>
		</div>
		<div class="main">
			<h1 class="title">${escapeHtml(entry.title)}<span class="period">.</span></h1>
			<p class="description">${escapeHtml(entry.description ?? '')}</p>
		</div>
		<div class="bottom">
			<span><strong>Bhavya Panchal</strong> · Full-Stack Developer</span>
			<span>www.bhavyapanchal.in</span>
		</div>
		<div class="gradient-rule"></div>
	</div>
</body>
</html>`;
}

async function collectEntries() {
	const vite = await createServer({
		root,
		server: { middlewareMode: true },
		appType: 'custom',
		logLevel: 'error'
	});
	try {
		const [toolsMod, snippetsMod, guidesMod, expMod, blogMod, workMod, servicesMod] =
			await Promise.all([
				vite.ssrLoadModule('/src/lib/content/tools.ts'),
				vite.ssrLoadModule('/src/lib/content/snippets.ts'),
				vite.ssrLoadModule('/src/lib/content/guides.ts'),
				vite.ssrLoadModule('/src/lib/content/experiments.ts'),
				vite.ssrLoadModule('/src/lib/content/blog.ts'),
				vite.ssrLoadModule('/src/lib/content/work.ts'),
				vite.ssrLoadModule('/src/lib/content/services.ts')
			]);
		const entries = [];
		for (const item of toolsMod.publishedTools)
			entries.push({
				out: `tools/${item.slug}.png`,
				title: item.title,
				category: `Tool · ${item.category}`,
				description: item.shortDescription
			});
		for (const item of snippetsMod.publishedSnippets)
			entries.push({
				out: `snippets/${item.slug}.png`,
				title: item.title,
				category: `Snippet · ${item.category}`,
				description: item.shortDescription
			});
		for (const item of guidesMod.publishedGuides)
			entries.push({
				out: `guides/${item.slug}.png`,
				title: item.title,
				category: `Guide · ${item.category}`,
				description: item.shortDescription
			});
		for (const item of expMod.publishedExperiments)
			entries.push({
				out: `lab/${item.slug}.png`,
				title: item.title,
				category: `Lab · ${item.category}`,
				description: item.shortDescription
			});
		for (const item of blogMod.blogPosts)
			entries.push({
				out: `blog/${item.slug}.png`,
				title: item.title,
				category: `Engineering note · ${item.category}`,
				description: item.description
			});
		for (const item of workMod.workPage.projects)
			entries.push({
				out: `work/${item.slug}.png`,
				title: item.title,
				category: 'Case study',
				description: item.caption
			});
		for (const item of servicesMod.services)
			entries.push({
				out: `service/${item.slug}.png`,
				title: item.title,
				category: 'Service',
				description: item.shortDescription
			});

		const pages = [
			[
				'tools',
				'Developer Tools',
				'Free browser-based utilities for design, CSS, data and debugging.'
			],
			['resources', 'Resources', 'Tools, snippets, guides, lab experiments and bookmarks.'],
			[
				'snippets',
				'Code Snippets',
				'Practical, copy-ready code recipes for modern web development.'
			],
			[
				'guides',
				'Technical Guides',
				'Structured implementation guides with versions and examples.'
			],
			['lab', 'The Lab', 'Interactive creative coding experiments.'],
			['bookmarks', 'Bookmarks', 'Curated developer resources and references.'],
			['services', 'Services', 'Freelance React, full-stack and performance work.'],
			['resume', 'Résumé', 'Experience, skills, education and selected projects.'],
			['privacy-policy', 'Privacy Policy', 'How this website handles data.'],
			['terms', 'Terms of Use', 'Terms for using this website and its tools.'],
			['sitemap', 'Sitemap', 'A directory of every public page.']
		];
		for (const [slug, title, description] of pages)
			entries.push({ out: `pages/${slug}.png`, title, category: 'Portfolio', description });
		return entries;
	} finally {
		await vite.close();
	}
}

async function main() {
	const chrome = findChrome();
	if (!chrome) {
		console.error('No Chrome/Edge executable found. Set CHROME_PATH and retry.');
		process.exit(1);
	}
	const entries = await collectEntries();
	console.log(`Generating ${entries.length} social cards with ${chrome}`);

	// Local HTTP server for HTML + font files.
	let currentHtml = '';
	const server = http.createServer((req, res) => {
		if (req.url === '/') {
			res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
			res.end(currentHtml);
			return;
		}
		if (req.url?.startsWith('/fonts/')) {
			const file = path.join(root, 'static', 'fonts', path.basename(req.url));
			if (!file.startsWith(path.join(root, 'static', 'fonts')) || !fs.existsSync(file)) {
				res.writeHead(404);
				res.end();
				return;
			}
			res.writeHead(200, { 'Content-Type': 'font/woff2' });
			fs.createReadStream(file).pipe(res);
			return;
		}
		res.writeHead(404);
		res.end();
	});
	await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
	const port = server.address().port;

	const argsFor = (outPath, userDataDir) => [
		'--headless=new',
		'--no-sandbox',
		'--disable-gpu',
		'--hide-scrollbars',
		'--force-device-scale-factor=1',
		'--window-size=1200,630',
		'--virtual-time-budget=1500',
		`--user-data-dir=${userDataDir}`,
		`--screenshot=${outPath}`,
		`http://127.0.0.1:${port}/`
	];

	let completed = 0;
	const concurrency = 4;
	let index = 0;
	async function worker() {
		while (index < entries.length) {
			const entry = entries[index++];
			const outPath = path.join(outputRoot, entry.out);
			fs.mkdirSync(path.dirname(outPath), { recursive: true });
			const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'bp-og-'));
			// Render one at a time per worker using a per-worker HTML query? The server only
			// supports one currentHtml, so serialize render page requests with a mutex.
			// Simpler: start a dedicated tiny server per card to allow safe parallelism.
			const localServer = http.createServer((req, res) => {
				if (req.url === '/') {
					res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
					res.end(renderCard(entry));
					return;
				}
				if (req.url?.startsWith('/fonts/')) {
					const file = path.join(root, 'static', 'fonts', path.basename(req.url));
					if (!fs.existsSync(file)) {
						res.writeHead(404);
						res.end();
						return;
					}
					res.writeHead(200, { 'Content-Type': 'font/woff2' });
					fs.createReadStream(file).pipe(res);
					return;
				}
				res.writeHead(404);
				res.end();
			});
			await new Promise((resolve) => localServer.listen(0, '127.0.0.1', resolve));
			const localPort = localServer.address().port;
			const args = argsFor(outPath, userDataDir).map((arg) =>
				arg === `http://127.0.0.1:${port}/` ? `http://127.0.0.1:${localPort}/` : arg
			);
			try {
				await execFileAsync(chrome, args, { timeout: 45000 });
				completed++;
				if (completed % 10 === 0 || completed === entries.length)
					console.log(`  ${completed}/${entries.length}`);
			} catch (error) {
				console.error('Failed:', entry.out, error.message);
			} finally {
				localServer.close();
				fs.rmSync(userDataDir, { recursive: true, force: true });
			}
		}
	}
	try {
		await Promise.all(Array.from({ length: concurrency }, () => worker()));
	} finally {
		server.close();
	}
	console.log('Done.');
}

main().catch((error) => {
	console.error(error);
	process.exit(1);
});
