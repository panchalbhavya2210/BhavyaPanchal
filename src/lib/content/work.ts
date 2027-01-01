import type { ProjectMedia } from './projects';

export type WorkCategory = 'Web' | 'Mobile' | 'Tools';
export type WorkFilter = 'All' | WorkCategory;

export const workFilters = [
	'All',
	'Web',
	'Mobile',
	'Tools'
] as const satisfies readonly WorkFilter[];

export type WorkProject = {
	slug: string;
	title: string;
	caption: string;
	href: string;
	category: WorkCategory;
	featured?: boolean;
	/** Short introduction shown only in the featured showcase on /work. */
	intro?: string;
	/** Tools shown as chips in the featured showcase. */
	stack?: readonly string[];
	media: ProjectMedia;
};

export type WorkPageContent = {
	title: string;
	featuredLabel: string;
	othersTitle: string;
	caseStudyLabel: string;
	projects: readonly WorkProject[];
};

export const workPage: WorkPageContent = {
	title: 'Project Index',
	featuredLabel: 'Featured project',
	othersTitle: 'Other projects',
	caseStudyLabel: 'View case study',
	projects: [
		{
			slug: 'wallnut',
			title: 'Wallnut',
			caption: 'Offline personal finance',
			href: '/work/wallnut',
			category: 'Mobile',
			featured: true,
			intro:
				'An offline-first Android finance app built on one SQLite ledger. Wallnut works out your net worth, keeps transfers out of your spending, and turns bills, budgets and paydays into a single daily Safe to Spend number.',
			stack: ['React Native', 'Expo', 'SQLite', 'TypeScript'],
			media: {
				alt: 'Wallnut Android app screens showing the Accounts net worth breakdown, the Home Safe to Spend card and the Cash flow statement.',
				width: 1600,
				height: 1000,
				avif: {
					small: '/images/work/wallnut-480.avif',
					medium: '/images/work/wallnut-800.avif',
					large: '/images/work/wallnut-1600.avif'
				},
				webp: {
					small: '/images/work/wallnut-480.webp',
					medium: '/images/work/wallnut-800.webp',
					large: '/images/work/wallnut-1600.webp'
				}
			}
		},
		{
			slug: 'recruitment-platform',
			title: 'Recruitment Platform',
			caption: 'Recruitment management',
			href: '/work/recruitment-platform',
			category: 'Web',
			media: {
				alt: 'Illustrative mockup of the Recruitment Platform dashboard showing a three-column hiring pipeline.',
				width: 1600,
				height: 1000,
				avif: {
					small: '/images/work/recruitment-platform-480.avif',
					medium: '/images/work/recruitment-platform-800.avif',
					large: '/images/work/recruitment-platform-1600.avif'
				},
				webp: {
					small: '/images/work/recruitment-platform-480.webp',
					medium: '/images/work/recruitment-platform-800.webp',
					large: '/images/work/recruitment-platform-1600.webp'
				}
			}
		},
		{
			slug: 'content-publishing-platform',
			title: 'Content Publishing Platform',
			caption: 'Content publishing',
			href: '/work/content-publishing-platform',
			category: 'Web',
			media: {
				alt: 'Illustrative mockup of the Content Publishing Platform editor showing a draft article with scheduling and tags.',
				width: 1600,
				height: 1000,
				avif: {
					small: '/images/work/content-publishing-platform-480.avif',
					medium: '/images/work/content-publishing-platform-800.avif',
					large: '/images/work/content-publishing-platform-1600.avif'
				},
				webp: {
					small: '/images/work/content-publishing-platform-480.webp',
					medium: '/images/work/content-publishing-platform-800.webp',
					large: '/images/work/content-publishing-platform-1600.webp'
				}
			}
		},
		{
			slug: 'delivery-planner',
			title: 'Delivery Planner',
			caption: 'Route planning dashboard',
			href: '/work/delivery-planner',
			category: 'Tools',
			media: {
				alt: 'Illustrative mockup of the Delivery Planner dashboard showing an optimized delivery route plotted across a city map.',
				width: 1600,
				height: 900,
				avif: {
					small: '/images/work/delivery-planner-480.avif',
					medium: '/images/work/delivery-planner-800.avif',
					large: '/images/work/delivery-planner-1600.avif'
				},
				webp: {
					small: '/images/work/delivery-planner-480.webp',
					medium: '/images/work/delivery-planner-800.webp',
					large: '/images/work/delivery-planner-1600.webp'
				}
			}
		},
		{
			slug: 'sourcein',
			title: 'SourceIN',
			caption: 'Corporate website',
			href: '/work/sourcein',
			category: 'Web',
			media: {
				alt: 'Illustrative mockup of the SourceIN corporate website showing the headline Talent. Technology. Business Growth. over an office building.',
				width: 1600,
				height: 900,
				avif: {
					small: '/images/work/sourcein-480.avif',
					medium: '/images/work/sourcein-800.avif',
					large: '/images/work/sourcein-1600.avif'
				},
				webp: {
					small: '/images/work/sourcein-480.webp',
					medium: '/images/work/sourcein-800.webp',
					large: '/images/work/sourcein-1600.webp'
				}
			}
		},
		{
			slug: 'fii-fpi-tracker',
			title: 'FII/FPI Tracker',
			caption: 'Market analytics',
			href: '/work/fii-fpi-tracker',
			category: 'Tools',
			media: {
				alt: 'Illustrative mockup of the FII/FPI Tracker dashboard showing net investment figures and a green bar chart.',
				width: 1600,
				height: 900,
				avif: {
					small: '/images/work/fii-fpi-480.avif',
					medium: '/images/work/fii-fpi-800.avif',
					large: '/images/work/fii-fpi-1600.avif'
				},
				webp: {
					small: '/images/work/fii-fpi-480.webp',
					medium: '/images/work/fii-fpi-800.webp',
					large: '/images/work/fii-fpi-1600.webp'
				}
			}
		},
		{
			slug: 'authentic-ent',
			title: 'AuthENTiC ENT',
			caption: 'Healthcare website',
			href: '/work/authentic-ent',
			category: 'Web',
			media: {
				alt: 'Illustrative mockup of the AuthENTiC ENT clinic website showing the headline Expert ENT Care for a Healthier You beside a consultation room.',
				width: 1600,
				height: 900,
				avif: {
					small: '/images/work/authentic-ent-480.avif',
					medium: '/images/work/authentic-ent-800.avif',
					large: '/images/work/authentic-ent-1600.avif'
				},
				webp: {
					small: '/images/work/authentic-ent-480.webp',
					medium: '/images/work/authentic-ent-800.webp',
					large: '/images/work/authentic-ent-1600.webp'
				}
			}
		}
	]
};
