export type SearchKind =
	| 'Tool'
	| 'Project'
	| 'Snippet'
	| 'Guide'
	| 'Experiment'
	| 'Blog'
	| 'Service'
	| 'Bookmark'
	| 'Page';

export type SearchItem = {
	title: string;
	description: string;
	url: string;
	kind: SearchKind;
	tags: string[];
};

const STATIC_PAGES: SearchItem[] = [
	{
		title: 'Home',
		description: 'Bhavya Panchal — Full-Stack Developer in Ahmedabad',
		url: '/',
		kind: 'Page',
		tags: ['home', 'portfolio', 'bhavya panchal']
	},
	{
		title: 'Work',
		description: 'Selected projects and case studies',
		url: '/work',
		kind: 'Page',
		tags: ['projects', 'case studies', 'portfolio']
	},
	{
		title: 'About',
		description: 'About Bhavya Panchal, approach and expertise',
		url: '/about',
		kind: 'Page',
		tags: ['bio', 'skills', 'about']
	},
	{
		title: 'Experience',
		description: 'Professional experience and education timeline',
		url: '/experience',
		kind: 'Page',
		tags: ['resume', 'work history', 'education']
	},
	{
		title: 'Blog',
		description: 'Engineering notes and technical write-ups',
		url: '/blog',
		kind: 'Page',
		tags: ['articles', 'writing', 'notes']
	},
	{
		title: 'Contact',
		description: 'Get in touch about projects or roles',
		url: '/contact',
		kind: 'Page',
		tags: ['email', 'hire', 'freelance']
	},
	{
		title: 'Resources',
		description: 'Tools, snippets, guides, lab and bookmarks hub',
		url: '/resources',
		kind: 'Page',
		tags: ['resources', 'library']
	},
	{
		title: 'Developer Tools',
		description: 'Browser-based developer utilities',
		url: '/tools',
		kind: 'Page',
		tags: ['tools', 'utilities']
	},
	{
		title: 'Code Snippets',
		description: 'Reusable code recipes',
		url: '/snippets',
		kind: 'Page',
		tags: ['snippets', 'code']
	},
	{
		title: 'Technical Guides',
		description: 'Structured implementation guides',
		url: '/guides',
		kind: 'Page',
		tags: ['guides', 'tutorials']
	},
	{
		title: 'The Lab',
		description: 'Interactive creative coding experiments',
		url: '/lab',
		kind: 'Page',
		tags: ['lab', 'experiments', 'creative coding']
	},
	{
		title: 'Bookmarks',
		description: 'Curated developer resources',
		url: '/bookmarks',
		kind: 'Page',
		tags: ['bookmarks', 'links', 'resources']
	},
	{
		title: 'Services',
		description: 'Freelance React, full-stack and performance work',
		url: '/services',
		kind: 'Page',
		tags: ['freelance', 'services', 'hire']
	},
	{
		title: 'Résumé',
		description: 'Accessible HTML résumé and PDF download',
		url: '/resume',
		kind: 'Page',
		tags: ['resume', 'cv', 'experience']
	},
	{
		title: 'Privacy Policy',
		description: 'How this site handles data',
		url: '/privacy-policy',
		kind: 'Page',
		tags: ['privacy', 'legal']
	},
	{
		title: 'Terms of Use',
		description: 'Terms for using this site and its tools',
		url: '/terms',
		kind: 'Page',
		tags: ['terms', 'legal']
	},
	{
		title: 'HTML Sitemap',
		description: 'Directory of all public pages',
		url: '/sitemap',
		kind: 'Page',
		tags: ['sitemap', 'all pages']
	}
];

export async function loadSearchIndex(): Promise<SearchItem[]> {
	const [
		toolsMod,
		snippetsMod,
		guidesMod,
		experimentsMod,
		blogMod,
		workMod,
		servicesMod,
		bookmarksMod
	] = await Promise.all([
		import('$lib/content/tools'),
		import('$lib/content/snippets'),
		import('$lib/content/guides'),
		import('$lib/content/experiments'),
		import('$lib/content/blog'),
		import('$lib/content/work'),
		import('$lib/content/services'),
		import('$lib/content/bookmarks')
	]);

	const items: SearchItem[] = [...STATIC_PAGES];
	for (const tool of toolsMod.publishedTools) {
		items.push({
			title: tool.title,
			description: tool.shortDescription,
			url: `/tools/${tool.slug}`,
			kind: 'Tool',
			tags: [tool.category, ...tool.tags, tool.slug]
		});
	}
	for (const project of workMod.workPage.projects) {
		items.push({
			title: project.title,
			description: `${project.caption} project case study`,
			url: project.href,
			kind: 'Project',
			tags: [project.caption, project.category, 'case study', project.slug]
		});
	}
	for (const snippet of snippetsMod.publishedSnippets) {
		items.push({
			title: snippet.title,
			description: snippet.shortDescription,
			url: `/snippets/${snippet.slug}`,
			kind: 'Snippet',
			tags: [snippet.category, snippet.language, ...snippet.tags, snippet.slug]
		});
	}
	for (const guide of guidesMod.publishedGuides) {
		items.push({
			title: guide.title,
			description: guide.shortDescription,
			url: `/guides/${guide.slug}`,
			kind: 'Guide',
			tags: [guide.category, ...guide.tags, guide.slug]
		});
	}
	for (const exp of experimentsMod.publishedExperiments) {
		items.push({
			title: exp.title,
			description: exp.shortDescription,
			url: `/lab/${exp.slug}`,
			kind: 'Experiment',
			tags: [exp.category, ...exp.tags, 'lab', exp.slug]
		});
	}
	for (const post of blogMod.blogPosts) {
		items.push({
			title: post.title,
			description: post.description,
			url: `/blog/${post.slug}`,
			kind: 'Blog',
			tags: [post.category, ...post.tags, post.slug]
		});
	}
	for (const service of servicesMod.services) {
		if (service.status !== 'published') continue;
		items.push({
			title: service.title,
			description: service.shortDescription,
			url: `/services/${service.slug}`,
			kind: 'Service',
			tags: [service.shortTitle, ...service.technologies, 'service']
		});
	}
	for (const bookmark of bookmarksMod.bookmarks) {
		if (bookmark.status !== 'published') continue;
		items.push({
			title: bookmark.title,
			description: bookmark.shortDescription,
			url: bookmark.href,
			kind: 'Bookmark',
			tags: [bookmark.category, ...bookmark.tags, bookmark.domain]
		});
	}
	return items;
}
