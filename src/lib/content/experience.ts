/**
 * Experience content — shared between the homepage preview and the full
 * /experience timeline. Employment details are provisional until verified.
 */
export type ExperienceEntry = {
	period: string;
	role: string;
	context: string;
	description: string;
};

export type ExperiencePreviewSection = {
	id: string;
	title: string;
	entries: readonly ExperienceEntry[];
	cta: {
		label: string;
		href: string;
	};
};

export const experiencePreview: ExperiencePreviewSection = {
	id: 'experience',
	title: 'Experience',
	entries: [
		{
			period: '2026',
			role: 'Full-stack development',
			context: 'Recruitment software',
			description: 'Built a hiring platform for recruiters, candidates and consultants.'
		},
		{
			period: 'Sep 2024 – Nov 2025',
			role: 'Frontend Developer',
			context: 'eQuest Solutions',
			description: 'Built responsive web interfaces with React and TypeScript.'
		}
	],
	cta: {
		label: 'View full experience',
		href: '/experience'
	}
};

export type ExperienceRole = {
	id: string;
	period: string;
	role: string;
	company?: string;
	summary: string;
	contributions: readonly string[];
	stack: readonly string[];
};

export type EducationEntry = {
	degree: string;
	institution: string;
	location?: string;
	note?: string;
};

export const experiencePage = {
	title: 'Experience',
	roles: [
		{
			id: 'full-stack-2026',
			period: '2026',
			role: 'Full-stack development',
			summary:
				'I built a recruitment platform with separate portals for recruiters, candidates and consultants.',
			contributions: [
				'Designed hiring pipelines that track each application separately.',
				'Implemented role-based access and interview feedback.'
			],
			stack: ['React', 'TypeScript', 'Express', 'PostgreSQL']
		},
		{
			id: 'frontend-equest',
			period: 'Sep 2024 – Nov 2025',
			role: 'Frontend Developer',
			company: 'eQuest Solutions',
			summary:
				'Built responsive web interfaces with React and TypeScript, working closely with designers and backend developers.',
			contributions: [
				'Built responsive, reusable React components with TypeScript.',
				'Translated design mockups into accessible, production-ready interfaces.',
				'Collaborated with cross-functional teams to ship and refine features.'
			],
			stack: ['React', 'TypeScript', 'JavaScript', 'CSS']
		}
	] satisfies readonly ExperienceRole[],
	provisionalNote: 'Employment details are provisional until verified.',
	education: {
		eyebrow: 'Education',
		title: 'Education',
		entries: [
			{
				degree: 'B.Tech, Computer Engineering',
				institution: 'Gujarat Technological University',
				location: 'Gujarat, India',
				note: 'Details to be verified.'
			}
		] satisfies readonly EducationEntry[]
	},
	resume: {
		eyebrow: 'Résumé',
		title: 'Résumé',
		copy: 'A one-page overview of experience, selected projects, technical skills and education.',
		href: '/resume/bhavya-panchal-resume.pdf',
		filename: 'Bhavya-Panchal-Resume.pdf',
		label: 'Download résumé',
		meta: 'PDF · one page'
	}
} as const;
