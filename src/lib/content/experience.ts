/**
 * Experience content — shared between the homepage preview and the full
 * /experience timeline. Facts match the current résumé.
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
			period: 'Mar 2026 – Present',
			role: 'Full-Stack Engineer',
			context: 'Sole Point Tech Solutions',
			description:
				'Building SaaS products including a multi-portal recruitment platform, CMS platforms and client applications.'
		},
		{
			period: 'Sep 2024 – Nov 2025',
			role: 'Frontend Developer',
			context: 'eQuest Solutions',
			description: 'Delivered 10+ production websites with React, Next.js and Tailwind CSS.'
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
			id: 'full-stack-solepoint',
			period: 'Mar 2026 – Present',
			role: 'Full-Stack Engineer',
			company: 'Sole Point Tech Solutions',
			summary:
				'Building production SaaS products including a multi-portal recruitment platform, CMS platforms and client applications, owning features across architecture, frontend, backend APIs, database design, integrations, debugging and deployment.',
			contributions: [
				'Built a multi-portal recruitment platform using React, TypeScript, Node.js, PostgreSQL and Prisma — implementing RBAC, dynamic hiring lifecycles, candidate management, assessments and recruiter workflows.',
				'Own features across architecture, frontend, backend APIs, database design, integrations, debugging and deployment.',
				'Work across production SaaS products including CMS platforms and client applications.'
			],
			stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma']
		},
		{
			id: 'frontend-equest',
			period: 'Sep 2024 – Nov 2025',
			role: 'Frontend Developer',
			company: 'eQuest Solutions',
			summary:
				'Delivered 10+ production websites with React.js and Next.js across client projects, improving performance and SEO and integrating payments, CRM and automation tooling.',
			contributions: [
				'Delivered 10+ production websites using React.js and Next.js across multiple client projects.',
				'Built reusable React and Tailwind CSS components, reducing repeated implementation across projects.',
				'Migrated legacy React SPAs to Next.js SSR/SSG, improving performance and SEO.',
				'Integrated Stripe, Monday CRM, Twilio, Zapier, REST APIs and serverless functions for payments, lead capture, booking and automation.'
			],
			stack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Stripe']
		}
	] satisfies readonly ExperienceRole[],
	education: {
		eyebrow: 'Education',
		title: 'Education',
		entries: [
			{
				degree: 'Bachelor of Computer Application',
				institution: 'Hasmukh Goswami College of Engineering',
				note: 'Jul 2021 – May 2024'
			}
		] satisfies readonly EducationEntry[]
	},
	resume: {
		eyebrow: 'Résumé',
		title: 'Résumé',
		copy: 'A one-page overview of experience, selected projects, technical skills and education.',
		href: '/resume/bhavya-panchal-resume.pdf',
		filename: 'Bhavya-Panchal-Fullstack-Developer.pdf',
		label: 'Download résumé',
		meta: 'PDF · one page'
	}
} as const;
