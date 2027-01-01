import { blogPosts } from '$lib/content/blog';
import { profile } from '$lib/content/profile';

const SITE = profile.url;

function escapeXml(value: string): string {
	return value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;');
}

export const prerender = true;

export async function GET() {
	const sorted = [...blogPosts].sort((a, b) => (a.date < b.date ? 1 : -1));
	const latestDate = sorted[0]?.date
		? new Date(`${sorted[0].date}T00:00:00Z`).toUTCString()
		: new Date().toUTCString();

	const items = sorted
		.map((post) => {
			const url = `${SITE}/blog/${post.slug}`;
			const pubDate = new Date(`${post.date}T00:00:00Z`).toUTCString();
			return `		<item>
			<title>${escapeXml(post.title)}</title>
			<link>${escapeXml(url)}</link>
			<guid isPermaLink="true">${escapeXml(url)}</guid>
			<pubDate>${pubDate}</pubDate>
			<description>${escapeXml(post.description)}</description>
			<category>${escapeXml(post.category)}</category>
		</item>`;
		})
		.join('\n');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
	<channel>
		<title>${escapeXml(profile.name)} — Engineering notes</title>
		<link>${escapeXml(`${SITE}/blog`)}</link>
		<atom:link href="${escapeXml(`${SITE}/rss.xml`)}" rel="self" type="application/rss+xml" />
		<description>${escapeXml('Engineering notes and practical write-ups by Bhavya Panchal.')}</description>
		<language>en-IN</language>
		<lastBuildDate>${latestDate}</lastBuildDate>
		<generator>${escapeXml(profile.url)}</generator>
${items}
	</channel>
</rss>
`;
	return new Response(xml, {
		headers: {
			'Content-Type': 'application/rss+xml; charset=utf-8',
			'X-Content-Type-Options': 'nosniff',
			'Cache-Control': 'public, max-age=0, must-revalidate'
		}
	});
}
