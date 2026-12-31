export type BlogRelatedLink = {
	label: string;
	href: string;
};

export type BlogPost = {
	slug: string;
	title: string;
	/** Keyword-led title fragment used as `${seoTitle} | ${site.name}`. */
	seoTitle: string;
	description: string;
	/** ISO date (`YYYY-MM-DD`). */
	date: string;
	dateLabel: string;
	readingTime: string;
	category: string;
	tags: readonly string[];
	related?: readonly BlogRelatedLink[];
};

export const blogPosts: readonly BlogPost[] = [
	{
		slug: 'offline-first-finance-app-react-native-sqlite',
		title: 'Building an offline-first finance app with React Native and SQLite',
		seoTitle: 'Offline-First Finance App with React Native and SQLite',
		description:
			'Lessons from building Wallnut: one local SQLite ledger, transfer-safe accounting, a pure Safe to Spend engine, and what changed when the ledger reached 100,000 rows.',
		date: '2026-12-31',
		dateLabel: '31 December 2026',
		readingTime: '10 min read',
		category: 'Mobile · Local-first',
		tags: ['React Native', 'Expo', 'SQLite', 'TypeScript'],
		related: [
			{ label: 'Wallnut case study', href: '/work/wallnut' },
			{ label: 'More projects', href: '/work' }
		]
	},
	{
		slug: 'faster-sveltekit-portfolio',
		title: 'Building a faster SvelteKit portfolio',
		seoTitle: 'SvelteKit Performance: Faster Static Portfolio with Core Web Vitals',
		description:
			'How this SvelteKit portfolio improved its lab scores: a static first-paint hero, inlined CSS, responsive images and a single GA4 integration loaded off the critical path.',
		date: '2026-12-31',
		dateLabel: '31 December 2026',
		readingTime: '8 min read',
		category: 'Web · Performance',
		tags: ['SvelteKit', 'TypeScript', 'Core Web Vitals', 'Performance'],
		related: [
			{ label: 'Wallnut case study', href: '/work/wallnut' },
			{ label: 'About my approach', href: '/about' }
		]
	}
];

export function getBlogPost(slug: string): BlogPost | undefined {
	return blogPosts.find((post) => post.slug === slug);
}
