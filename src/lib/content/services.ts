import { socialImageFor, type FaqItem } from './resources';

export type ServiceDefinition = {
	slug: string;
	title: string;
	shortTitle: string;
	shortDescription: string;
	description: string;
	problems: readonly string[];
	deliverables: readonly string[];
	technologies: readonly string[];
	approach: readonly string[];
	relatedWork: readonly { title: string; href: string; note: string }[];
	faq: readonly FaqItem[];
	seoTitle: string;
	seoDescription: string;
	socialImage: string;
	status: 'published' | 'draft';
};

export const servicesOverview = {
	eyebrow: 'Services',
	title: 'Freelance development',
	description:
		'Focused frontend and full-stack development for websites, dashboards and web applications. I work from Ahmedabad with teams locally and remotely.',
	note: 'Availability is based on the current portfolio contact page: open to freelance projects and full-time roles. Scope, timeline and rates are discussed per project.',
	ctaLabel: 'Start a conversation',
	ctaHref: '/contact'
} as const;

export const services: readonly ServiceDefinition[] = [
	{
		slug: 'react-development',
		title: 'React development',
		shortTitle: 'React development',
		shortDescription:
			'Accessible, maintainable React interfaces and component systems for real products.',
		description:
			'Frontend development for React applications and interfaces: component architecture, state flows, design-system implementation and API integration, built with TypeScript and modern CSS.',
		problems: [
			'Interfaces that are hard to extend because components and state have grown tangled.',
			'Inconsistent UI details, accessibility gaps or layouts that break on smaller screens.',
			'Static designs that need careful translation into reusable, responsive components.'
		],
		deliverables: [
			'Reusable React components and clear prop APIs in TypeScript',
			'Responsive layouts tested across mobile, tablet and desktop widths',
			'API integration with loading, empty and error states handled deliberately',
			'Accessible keyboard and focus behavior for interactive controls'
		],
		technologies: ['React', 'TypeScript', 'React Router', 'Tailwind CSS', 'CSS'],
		approach: [
			'Start with the user flow and content structure before choosing component boundaries.',
			'Keep state local where possible and make data flow explicit between modules.',
			'Verify behavior with keyboard navigation, reduced-motion preferences and real viewport sizes.'
		],
		relatedWork: [
			{
				title: 'Recruitment Platform',
				href: '/work/recruitment-platform',
				note: 'Multi-step hiring interface and pipeline views'
			},
			{
				title: 'Delivery Planner',
				href: '/work/delivery-planner',
				note: 'Dashboard and map-based route planning interface'
			},
			{
				title: 'Wallnut',
				href: '/work/wallnut',
				note: 'Offline-first React Native app with SQLite'
			}
		],
		faq: [
			{
				question: 'Can you work with an existing React codebase?',
				answer:
					'Yes. I can start from an existing repository, understand the current patterns and make focused improvements without forcing an unnecessary rewrite.'
			},
			{
				question: 'Do you work with Next.js and React Router?',
				answer:
					'Yes. I have production experience with React, Next.js and React Router, as well as SvelteKit and Vue/Nuxt from other projects.'
			}
		],
		seoTitle: 'React Developer in Ahmedabad — Bhavya Panchal',
		seoDescription:
			'Freelance React development in Ahmedabad and remotely: accessible React interfaces, TypeScript components, responsive layouts and API integration.',
		socialImage: socialImageFor('service', 'react-development'),
		status: 'published'
	},
	{
		slug: 'full-stack-development',
		title: 'Full-stack development',
		shortTitle: 'Full-stack development',
		shortDescription: 'Web applications from interface to API, database schema and deployment.',
		description:
			'End-to-end web application development with React or SvelteKit on the frontend and Node.js, PostgreSQL and Prisma behind it. I own features across architecture, APIs, data modelling and deployment.',
		problems: [
			'A product idea needs a working end-to-end implementation rather than isolated screens.',
			'Frontend and backend changes need one owner who can keep the data model and UI coherent.',
			'An existing app needs new features across APIs, database tables and interface flows.'
		],
		deliverables: [
			'Typed application architecture across frontend, backend and shared contracts',
			'Relational data models and migrations with sensible constraints and indexes',
			'REST APIs with validation, authentication-aware flows and clear error states',
			'Deployment-ready builds with environment configuration and basic operational checks'
		],
		technologies: [
			'React',
			'SvelteKit',
			'TypeScript',
			'Node.js',
			'Express',
			'PostgreSQL',
			'Prisma',
			'SQLite'
		],
		approach: [
			'Map the smallest complete workflow first, then build out supporting features.',
			'Validate input at system boundaries and keep types aligned with runtime checks.',
			'Prefer straightforward schemas and APIs that are easy to maintain and debug.'
		],
		relatedWork: [
			{
				title: 'Recruitment Platform',
				href: '/work/recruitment-platform',
				note: 'Hiring workflows, RBAC and multi-portal architecture'
			},
			{
				title: 'Content Publishing Platform',
				href: '/work/content-publishing-platform',
				note: 'Editor, publishing workflow and content layer'
			},
			{
				title: 'Wallnut',
				href: '/work/wallnut',
				note: 'Local-first architecture with a SQLite ledger'
			}
		],
		faq: [
			{
				question: 'What backend stack do you use?',
				answer:
					'Primarily Node.js with TypeScript, Express or SvelteKit endpoints, PostgreSQL and Prisma. I also use SQLite for local-first and small-footprint apps.'
			},
			{
				question: 'Can you maintain or extend an existing project?',
				answer:
					'Yes. I first read the existing architecture and conventions, then make incremental changes that fit the codebase.'
			}
		],
		seoTitle: 'Full-Stack Developer in Ahmedabad — Bhavya Panchal',
		seoDescription:
			'Freelance full-stack development in Ahmedabad: React and SvelteKit interfaces with Node.js, PostgreSQL and Prisma APIs, modelled and deployed carefully.',
		socialImage: socialImageFor('service', 'full-stack-development'),
		status: 'published'
	},
	{
		slug: 'performance-optimization',
		title: 'Website performance optimization',
		shortTitle: 'Performance optimization',
		shortDescription:
			'Practical Core Web Vitals, image, font and rendering improvements without a redesign.',
		description:
			'Audit-led performance work for websites and web apps: understand what is slowing key templates down, make targeted improvements and verify them with lab measurements.',
		problems: [
			'Good-looking pages that feel slow on mobile or score poorly in Lighthouse.',
			'Large images, fonts or JavaScript bundles blocking the first view.',
			'Layout shifts or delayed interactions that hurt Core Web Vitals.'
		],
		deliverables: [
			'Before-and-after measurements on representative templates',
			'Image format, responsive sizing and loading-priority improvements',
			'Font loading and preload review, plus CSS and JavaScript cleanup where justified',
			'Clear notes on what was changed and what still needs field monitoring'
		],
		technologies: [
			'Lighthouse',
			'WebPageTest',
			'Core Web Vitals',
			'AVIF/WebP',
			'CSS',
			'JavaScript'
		],
		approach: [
			'Measure real templates first and separate lab findings from field data.',
			'Fix the biggest byte or main-thread costs before micro-optimising details.',
			'Preserve the existing visual design and verify layout and accessibility after changes.'
		],
		relatedWork: [
			{
				title: 'Bhavyapanchal.in',
				href: '/',
				note: 'Static rendering, inlined CSS, responsive images and a single deferred analytics script'
			},
			{
				title: 'Wallnut',
				href: '/work/wallnut',
				note: 'SQLite performance work measured on synthetic data'
			}
		],
		faq: [
			{
				question: 'Will performance work change my design?',
				answer:
					'Not intentionally. The goal is to keep the visual presentation while reducing unnecessary bytes, main-thread work and layout shifts. Any visible change is agreed first.'
			},
			{
				question: 'Do lab scores guarantee Core Web Vitals pass?',
				answer:
					'No. Lighthouse is a lab estimate. Field data depends on real devices, networks and user behaviour, so I report both honestly and avoid ranking or score guarantees.'
			}
		],
		seoTitle: 'Website Performance Optimization — Bhavya Panchal',
		seoDescription:
			'Freelance website performance optimization: Core Web Vitals audits, image and font delivery improvements, rendering and JavaScript cleanup, measured before and after.',
		socialImage: socialImageFor('service', 'performance-optimization'),
		status: 'published'
	}
];

export function getService(slug: string): ServiceDefinition | undefined {
	return services.find((item) => item.slug === slug && item.status === 'published');
}
