import type { BookmarkDefinition } from './resources';

const checkedAt = '2027-01-01';

function bookmark(
	slug: string,
	title: string,
	href: string,
	category: string,
	description: string,
	tags: string[],
	featured = false
): BookmarkDefinition {
	const domain = new URL(href).hostname.replace(/^www\./, '');
	return {
		slug,
		title,
		href,
		domain,
		shortDescription: description,
		description,
		category,
		tags,
		publishedAt: checkedAt,
		updatedAt: checkedAt,
		status: 'published',
		featured,
		kind: 'bookmark',
		seoTitle: `${title} — Developer Bookmark`,
		seoDescription: description
	};
}

export const bookmarks: readonly BookmarkDefinition[] = [
	bookmark(
		'mdn-web-docs',
		'MDN Web Docs',
		'https://developer.mozilla.org/',
		'Documentation',
		'Reference documentation for HTML, CSS, JavaScript, Web APIs and browser compatibility.',
		['Documentation', 'Web Platform'],
		true
	),
	bookmark(
		'web-dev',
		'web.dev',
		'https://web.dev/',
		'Performance',
		'Google’s guidance and articles on web performance, Core Web Vitals, accessibility and modern web capabilities.',
		['Performance', 'Core Web Vitals', 'SEO'],
		true
	),
	bookmark(
		'google-search-central',
		'Google Search Central',
		'https://developers.google.com/search',
		'SEO',
		'Official Google documentation for crawling, indexing, structured data and search appearance.',
		['SEO', 'Documentation']
	),
	bookmark(
		'schema-org',
		'Schema.org',
		'https://schema.org/',
		'SEO',
		'Shared vocabulary for structured data across search engines and web applications.',
		['SEO', 'Structured Data']
	),
	bookmark(
		'css-tricks',
		'CSS-Tricks',
		'https://css-tricks.com/',
		'Frontend',
		'Articles and references on CSS layout, selectors, animation and frontend practice.',
		['CSS', 'Frontend']
	),
	bookmark(
		'alistapart',
		'A List Apart',
		'https://alistapart.com/',
		'Design inspiration',
		'Long-form articles on web design, standards, content strategy and frontend craft.',
		['Design', 'Writing']
	),
	bookmark(
		'smashing-magazine',
		'Smashing Magazine',
		'https://www.smashingmagazine.com/',
		'Design inspiration',
		'Design and frontend articles with a strong focus on typography, layout and UX.',
		['Design', 'Frontend']
	),
	bookmark(
		'modern-css-solutions',
		'Modern CSS Solutions',
		'https://moderncss.dev/',
		'Frontend',
		'Practical modern CSS solutions for common layout and component problems.',
		['CSS', 'Frontend'],
		true
	),
	bookmark(
		'every-layout',
		'Every Layout',
		'https://every-layout.dev/',
		'Frontend',
		'Composable layout primitives based on intrinsic CSS design.',
		['CSS', 'Layout']
	),
	bookmark(
		'josh-comeau',
		'Josh W. Comeau',
		'https://www.joshwcomeau.com/',
		'Frontend',
		'Deep interactive articles about CSS, animation, React and design engineering.',
		['CSS', 'React', 'Animation']
	),
	bookmark(
		'type-scale',
		'Type Scale',
		'https://typescale.com/',
		'Typography',
		'Visual type-scale calculator for building readable typographic hierarchies.',
		['Typography', 'Tools']
	),
	bookmark(
		'fonts-in-use',
		'Fonts In Use',
		'https://fontsinuse.com/',
		'Typography',
		'An archive of typography in real-world design, packaging and editorial work.',
		['Typography', 'Inspiration']
	),
	bookmark(
		'google-fonts',
		'Google Fonts',
		'https://fonts.google.com/',
		'Typography',
		'Open-source font library with specimen previews and variable font options.',
		['Typography', 'Fonts']
	),
	bookmark(
		'oklch-color-picker',
		'OKLCH Color Picker',
		'https://oklch.com/',
		'Colors',
		'An interactive OKLCH colour picker for perceptual colour exploration and conversion.',
		['Color', 'OKLCH', 'Tools'],
		true
	),
	bookmark(
		'radix-colors',
		'Radix Colors',
		'https://www.radix-ui.com/colors',
		'Colors',
		'Accessible colour scales designed for light/dark themes and semantic UI states.',
		['Color', 'Design System', 'Accessibility']
	),
	bookmark(
		'tabler-icons',
		'Tabler Icons',
		'https://tabler.io/icons',
		'Icons',
		'A large open-source icon set with consistent stroke geometry and framework packages.',
		['Icons', 'SVG']
	),
	bookmark(
		'lucide',
		'Lucide',
		'https://lucide.dev/',
		'Icons',
		'Open-source icon toolkit with consistent SVG icons and framework integrations.',
		['Icons', 'SVG'],
		true
	),
	bookmark(
		'heroicons',
		'Heroicons',
		'https://heroicons.com/',
		'Icons',
		'Hand-drawn MIT-licensed SVG icons from the creators of Tailwind CSS.',
		['Icons', 'Tailwind CSS']
	),
	bookmark(
		'motion',
		'Motion',
		'https://motion.dev/',
		'Animation',
		'A modern animation library for JavaScript and CSS with a focus on performance.',
		['Animation', 'JavaScript']
	),
	bookmark(
		'gsap',
		'GSAP',
		'https://gsap.com/',
		'Animation',
		'A mature JavaScript animation platform for timelines, SVG and scroll-driven motion.',
		['Animation', 'JavaScript']
	),
	bookmark(
		'animejs',
		'Anime.js',
		'https://animejs.com/',
		'Animation',
		'Lightweight JavaScript animation library for DOM, SVG and CSS properties.',
		['Animation', 'JavaScript']
	),
	bookmark(
		'react',
		'React',
		'https://react.dev/',
		'Frontend',
		'Official React documentation and learning resources for modern React and hooks.',
		['React', 'Frontend'],
		true
	),
	bookmark(
		'svelte-docs',
		'Svelte Docs',
		'https://svelte.dev/docs/',
		'Frontend',
		'Official documentation for Svelte and SvelteKit, including runes and routing.',
		['Svelte', 'SvelteKit', 'Frontend']
	),
	bookmark(
		'nextjs-docs',
		'Next.js Docs',
		'https://nextjs.org/docs',
		'Frontend',
		'Official Next.js documentation covering App Router, rendering and data fetching.',
		['Next.js', 'React']
	),
	bookmark(
		'react-router',
		'React Router',
		'https://reactrouter.com/',
		'Frontend',
		'Documentation for React Router, including framework mode, loaders, actions and metadata.',
		['React Router', 'React']
	),
	bookmark(
		'typescript-handbook',
		'TypeScript Handbook',
		'https://www.typescriptlang.org/docs/handbook/intro.html',
		'Documentation',
		'Official TypeScript language handbook covering types, generics, narrowing and modules.',
		['TypeScript', 'Documentation'],
		true
	),
	bookmark(
		'nodejs-docs',
		'Node.js Docs',
		'https://nodejs.org/docs/latest/api/',
		'Backend',
		'Official Node.js API documentation for the runtime and built-in modules.',
		['Node.js', 'Backend']
	),
	bookmark(
		'prisma-docs',
		'Prisma Docs',
		'https://www.prisma.io/docs',
		'Backend',
		'Documentation for Prisma ORM, schema modeling, queries and migrations.',
		['Prisma', 'PostgreSQL', 'Backend']
	),
	bookmark(
		'postgresql-docs',
		'PostgreSQL Docs',
		'https://www.postgresql.org/docs/',
		'Documentation',
		'Official PostgreSQL documentation covering SQL, indexing, performance and administration.',
		['PostgreSQL', 'Database'],
		true
	),
	bookmark(
		'express',
		'Express',
		'https://expressjs.com/',
		'Backend',
		'Official Express web framework documentation and routing guide.',
		['Express', 'Node.js']
	),
	bookmark(
		'tailwind-docs',
		'Tailwind CSS Docs',
		'https://tailwindcss.com/docs/',
		'Frontend',
		'Official Tailwind CSS documentation, including v4 theme and utility references.',
		['Tailwind CSS', 'CSS']
	),
	bookmark(
		'shadcn-svelte',
		'shadcn-svelte',
		'https://www.shadcn-svelte.com/',
		'Frontend',
		'Accessible Svelte component recipes built on Bits UI and Tailwind CSS.',
		['Svelte', 'UI', 'Accessibility']
	),
	bookmark(
		'web-platform-dx',
		'Web Platform Dashboard',
		'https://web-platform-dx.github.io/web-features/',
		'Frontend',
		'Baseline status and browser support data for web platform features.',
		['Web Platform', 'Compatibility']
	),
	bookmark(
		'caniuse',
		'Can I use',
		'https://caniuse.com/',
		'Frontend',
		'Browser support tables for HTML, CSS and JavaScript features.',
		['Compatibility', 'Reference']
	),
	bookmark(
		'vite',
		'Vite',
		'https://vite.dev/',
		'Developer utilities',
		'Fast frontend build tool and dev server documentation.',
		['Vite', 'Build Tools']
	),
	bookmark(
		'webaim',
		'WebAIM',
		'https://webaim.org/',
		'Accessibility',
		'Accessibility guidance, contrast tools and practical articles.',
		['Accessibility', 'WCAG'],
		true
	),
	bookmark(
		'wcag',
		'WCAG 2.2',
		'https://www.w3.org/WAI/standards-guidelines/wcag/',
		'Accessibility',
		'The Web Content Accessibility Guidelines from the W3C WAI.',
		['Accessibility', 'Standards']
	),
	bookmark(
		'lighthouse',
		'Lighthouse Overview',
		'https://developer.chrome.com/docs/lighthouse/overview',
		'Performance',
		'Documentation for Lighthouse audits covering performance, accessibility, SEO and best practices.',
		['Performance', 'Lighthouse', 'Testing']
	),
	bookmark(
		'core-web-vitals',
		'Core Web Vitals',
		'https://web.dev/articles/vitals',
		'Performance',
		'Explanation of Core Web Vitals metrics and how to measure and improve them.',
		['Performance', 'Core Web Vitals']
	)
];

export const bookmarkCategories = [
	'All',
	'Design inspiration',
	'Typography',
	'Colors',
	'Icons',
	'Animation',
	'Frontend',
	'Backend',
	'Documentation',
	'Developer utilities',
	'Open-source software',
	'Performance',
	'Accessibility',
	'SEO'
] as const;

export const bookmarkCheckedAt = checkedAt;
