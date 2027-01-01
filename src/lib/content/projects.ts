/**
 * Project records — content separated from presentation.
 *
 * Case-study fields (role, technologies, problem, approach, architecture,
 * outcome, lessons) are intentionally optional and only filled in when
 * verified content is ready. Homepage previews use the assets in
 * /static/images/work — real Wallnut screens for the flagship project and
 * illustrative mockups for the other projects.
 */
export type ProjectMedia = {
	alt: string;
	width: number;
	height: number;
	/** small = 480w, medium = 800w, large = 1600w */
	avif: { small: string; medium: string; large: string };
	webp: { small: string; medium: string; large: string };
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
	title: string;
	projects: readonly Project[];
};

export const selectedWorkSection: SelectedWorkSection = {
	id: 'work',
	title: 'Selected Work',
	projects: [
		{
			slug: 'wallnut',
			title: 'Wallnut',
			caption: 'Offline personal finance',
			href: '/work/wallnut',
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
		}
	]
};
