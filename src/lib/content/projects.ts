/**
 * Project records — content separated from presentation.
 *
 * Case-study fields (role, technologies, problem, approach, architecture,
 * outcome, lessons) are intentionally optional and only filled in when
 * verified content is ready. Homepage previews currently use the approved
 * anonymized/illustrative mockups in /static/images/work.
 */
export type ProjectMedia = {
	alt: string;
	width: number;
	height: number;
	avif: { small: string; large: string };
	webp: { small: string; large: string };
};

export type Project = {
	slug: string;
	title: string;
	caption: string;
	href: string;
	media: ProjectMedia;
	summary?: string;
	role?: string;
	technologies?: readonly string[];
	problem?: string;
	approach?: string;
	architecture?: string;
	outcome?: string;
};

export type SelectedWorkSection = {
	id: string;
	eyebrow: string;
	title: string;
	projects: readonly Project[];
};

export const selectedWorkSection: SelectedWorkSection = {
	id: 'work',
	eyebrow: 'Selected Work',
	title: 'Selected Work',
	projects: [
		{
			slug: 'wallnut',
			title: 'Wallnut',
			caption: 'Offline personal finance',
			href: '/work/wallnut',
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
		}
	]
};
