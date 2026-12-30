import { absoluteUrl } from '$lib/seo';
import { workPage } from '$lib/content/work';

export const prerender = true;

export async function GET() {
	const lastmod = new Date().toISOString().split('T')[0];

	const staticEntries = [
		{ path: '/', priority: '1.0', changefreq: 'weekly' },
		{ path: '/work', priority: '0.9', changefreq: 'weekly' },
		{ path: '/about', priority: '0.7', changefreq: 'monthly' },
		{ path: '/experience', priority: '0.7', changefreq: 'monthly' },
		{ path: '/contact', priority: '0.6', changefreq: 'monthly' }
	];
	const projectEntries = workPage.projects.map((project) => ({
		path: project.href,
		priority: '0.8',
		changefreq: 'monthly'
	}));
	const entries = [...staticEntries, ...projectEntries];

	const urls = entries
		.map(
			(entry) => `	<url>
		<loc>${absoluteUrl(entry.path)}</loc>
		<lastmod>${lastmod}</lastmod>
		<changefreq>${entry.changefreq}</changefreq>
		<priority>${entry.priority}</priority>
	</url>`
		)
		.join('\n');

	const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

	return new Response(sitemap, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
			'X-Content-Type-Options': 'nosniff',
			'Cache-Control': 'public, max-age=3600'
		}
	});
}
