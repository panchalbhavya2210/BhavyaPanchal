import { absoluteUrl } from '$lib/seo';
import { blogPosts } from '$lib/content/blog';
import { workPage } from '$lib/content/work';
import { publishedTools } from '$lib/content/tools';
import { publishedSnippets } from '$lib/content/snippets';
import { publishedGuides } from '$lib/content/guides';
import { publishedExperiments } from '$lib/content/experiments';
import { services } from '$lib/content/services';

export const prerender = true;

type SitemapEntry = { path: string; lastmod: string };

const SITE_UPDATE = '2027-01-01';
const PREVIOUS_UPDATE = '2026-12-31';

const staticEntries: SitemapEntry[] = [
	{ path: '/', lastmod: SITE_UPDATE },
	{ path: '/work', lastmod: SITE_UPDATE },
	{ path: '/blog', lastmod: PREVIOUS_UPDATE },
	{ path: '/about', lastmod: SITE_UPDATE },
	{ path: '/experience', lastmod: SITE_UPDATE },
	{ path: '/contact', lastmod: SITE_UPDATE },
	{ path: '/resources', lastmod: SITE_UPDATE },
	{ path: '/tools', lastmod: SITE_UPDATE },
	{ path: '/snippets', lastmod: SITE_UPDATE },
	{ path: '/guides', lastmod: SITE_UPDATE },
	{ path: '/lab', lastmod: SITE_UPDATE },
	{ path: '/bookmarks', lastmod: SITE_UPDATE },
	{ path: '/services', lastmod: SITE_UPDATE },
	{ path: '/resume', lastmod: SITE_UPDATE },
	{ path: '/privacy-policy', lastmod: SITE_UPDATE },
	{ path: '/terms', lastmod: SITE_UPDATE },
	{ path: '/sitemap', lastmod: SITE_UPDATE }
];

export async function GET() {
	const resourceEntries: SitemapEntry[] = [
		...publishedTools.map((item) => ({ path: `/tools/${item.slug}`, lastmod: item.updatedAt })),
		...publishedSnippets.map((item) => ({
			path: `/snippets/${item.slug}`,
			lastmod: item.updatedAt
		})),
		...publishedGuides.map((item) => ({ path: `/guides/${item.slug}`, lastmod: item.updatedAt })),
		...publishedExperiments.map((item) => ({ path: `/lab/${item.slug}`, lastmod: item.updatedAt })),
		...services.map((item) => ({ path: `/services/${item.slug}`, lastmod: SITE_UPDATE })),
		...workPage.projects.map((project) => ({
			path: project.href,
			lastmod:
				project.slug === 'recruitment-platform' || project.slug === 'content-publishing-platform'
					? SITE_UPDATE
					: PREVIOUS_UPDATE
		})),
		...blogPosts.map((post) => ({ path: `/blog/${post.slug}`, lastmod: post.date }))
	];

	const seen = new Set<string>();
	const entries = [...staticEntries, ...resourceEntries].filter((entry) => {
		if (seen.has(entry.path)) return false;
		seen.add(entry.path);
		return true;
	});

	const urls = entries
		.map(
			(entry) => `	<url>
		<loc>${absoluteUrl(entry.path)}</loc>
		<lastmod>${entry.lastmod}</lastmod>
	</url>`
		)
		.join('\n');

	const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

	return new Response(sitemap, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
			'X-Content-Type-Options': 'nosniff',
			'Cache-Control': 'public, max-age=0, must-revalidate'
		}
	});
}
