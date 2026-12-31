import { profile } from './profile';

export type InquiryType = 'Job opportunity' | 'Freelance' | 'Collaboration' | 'Just saying hi';

export const inquiryTypes: readonly InquiryType[] = [
	'Job opportunity',
	'Freelance',
	'Collaboration',
	'Just saying hi'
];

export type ContactFaq = {
	question: string;
	answer: string;
};

export type ElsewhereLink = {
	label: string;
	description: string;
	href: string;
	external?: boolean;
	download?: string;
};

export const contactPage = {
	eyebrow: 'Contact',
	titleLead: 'Let’s',
	titleHighlight: 'talk',
	lead: 'Have a project in mind or a question about my work? Send me a message.',
	availability: 'Open to freelance projects and full-time roles',
	directLinks: [
		{ label: 'Email me', href: `mailto:${profile.email}`, external: false },
		{ label: 'GitHub', href: profile.github, external: true },
		{ label: 'LinkedIn', href: profile.linkedin, external: true }
	],
	location: {
		eyebrow: '02 / Where I am',
		title: 'Where I am',
		copy: 'Based in Ahmedabad, Gujarat — working with teams locally and remotely across time zones. The map stays at city level; no street address is shown.',
		city: 'Ahmedabad, Gujarat',
		mapNote: 'City-level location only',
		label: 'Ahmedabad, India',
		timezone: 'UTC+5:30',
		timezoneShort: 'IST'
	},
	faq: {
		eyebrow: '03 / FAQ',
		title: 'Frequently asked questions',
		copy: 'A few things people usually ask before we start talking. Something else on your mind? Send a message or email me directly.',
		items: [
			{
				question: 'Are you available for freelance projects?',
				answer:
					'Yes — I’m open to freelance projects, from focused interface work to end-to-end web applications. Share a little about the scope and timeline and I’ll get back to you.'
			},
			{
				question: 'Are you open to full-time opportunities?',
				answer:
					'Yes, I’m open to full-time roles where I can work across frontend and backend on products people rely on every day.'
			},
			{
				question: 'Do you work remotely?',
				answer:
					'Yes. I’m based in Ahmedabad, India (IST, UTC+5:30) and collaborate remotely with teams across time zones.'
			},
			{
				question: 'What technologies do you work with?',
				answer:
					'React, Next.js, SvelteKit and TypeScript on the frontend; Node.js, PostgreSQL and Prisma on the backend. I also build mobile apps with React Native, Expo and SQLite.'
			},
			{
				question: 'How do you approach a new project?',
				answer:
					'I start with the problem and the people using it, then map the smallest clear path to a working product — keeping interfaces simple, data models solid and delivery iterative.'
			}
		] satisfies readonly ContactFaq[]
	},
	elsewhere: {
		eyebrow: '04 / Elsewhere',
		title: 'Elsewhere on the internet',
		copy: 'More work, updates and ways to reach me around the web.',
		links: [
			{
				label: 'GitHub',
				description: 'Code, experiments and open work',
				href: profile.github,
				external: true
			},
			{
				label: 'LinkedIn',
				description: 'Experience and professional updates',
				href: profile.linkedin,
				external: true
			},
			{
				label: 'Email',
				description: profile.email,
				href: `mailto:${profile.email}`,
				external: false
			},
			{
				label: 'Résumé',
				description: 'Download the one-page PDF',
				href: '/resume/bhavya-panchal-resume.pdf',
				download: 'Bhavya-Panchal-Fullstack-Developer.pdf'
			}
		] satisfies readonly ElsewhereLink[]
	}
} as const;
