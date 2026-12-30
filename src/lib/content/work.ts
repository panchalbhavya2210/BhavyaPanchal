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
	featuredLabel: 'Featured',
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
			media: {
				alt: 'Illustrative mockup of the Wallnut offline personal finance app showing a phone with a balance overview and spending chart.',
				width: 1600,
				height: 1000,
				avif: {
					small: '/images/work/wallnut-800.avif',
					large: '/images/work/wallnut-1600.avif'
				},
				webp: {
					small: '/images/work/wallnut-800.webp',
					large: '/images/work/wallnut-1600.webp'
				}
			}
		},
		{
			slug: 'ats-platform',
			title: 'ATS Platform',
			caption: 'Recruitment management',
			href: '/work/ats-platform',
			category: 'Web',
			media: {
				alt: 'Illustrative mockup of the ATS Platform recruitment dashboard showing a three-column hiring pipeline.',
				width: 1600,
				height: 1000,
				avif: {
					small: '/images/work/ats-800.avif',
					large: '/images/work/ats-1600.avif'
				},
				webp: {
					small: '/images/work/ats-800.webp',
					large: '/images/work/ats-1600.webp'
				}
			}
		},
		{
			slug: 'kreonow',
			title: 'KreoNow',
			caption: 'Content publishing',
			href: '/work/kreonow',
			category: 'Web',
			media: {
				alt: 'Illustrative mockup of the KreoNow content publishing editor showing a draft article with scheduling and tags.',
				width: 1600,
				height: 1000,
				avif: {
					small: '/images/work/kreonow-800.avif',
					large: '/images/work/kreonow-1600.avif'
				},
				webp: {
					small: '/images/work/kreonow-800.webp',
					large: '/images/work/kreonow-1600.webp'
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
					small: '/images/work/delivery-planner-800.avif',
					large: '/images/work/delivery-planner-1600.avif'
				},
				webp: {
					small: '/images/work/delivery-planner-800.webp',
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
					small: '/images/work/sourcein-800.avif',
					large: '/images/work/sourcein-1600.avif'
				},
				webp: {
					small: '/images/work/sourcein-800.webp',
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
					small: '/images/work/fii-fpi-800.avif',
					large: '/images/work/fii-fpi-1600.avif'
				},
				webp: {
					small: '/images/work/fii-fpi-800.webp',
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
					small: '/images/work/authentic-ent-800.avif',
					large: '/images/work/authentic-ent-1600.avif'
				},
				webp: {
					small: '/images/work/authentic-ent-800.webp',
					large: '/images/work/authentic-ent-1600.webp'
				}
			}
		}
	]
};
