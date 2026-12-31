/**
 * Draft biography copy and illustrative signature for the About page.
 */
export type ApproachPrinciple = {
	number: string;
	title: string;
	description: string;
};

export type ExpertiseGroup = {
	label: string;
	items: readonly string[];
};

export type BeyondItem = {
	number: string;
	id: 'games' | 'mountains';
	title: string;
	description: string;
};

export const aboutPage = {
	eyebrow: 'About me',
	titleLead: 'Hey, I’m',
	titleHighlight: 'Bhavya',
	paragraphs: [
		'I’m a full-stack developer based in Ahmedabad, India. I started with frontend development in React and TypeScript and now build the Node.js APIs and PostgreSQL databases behind the screens, too.',
		'Away from the keyboard, I’m usually chasing a good story in a game or planning a trip to the mountains.'
	],
	approachCta: {
		label: 'My approach',
		href: '#approach'
	},
	approach: {
		eyebrow: '01 / Approach',
		title: 'My approach to engineering',
		intro:
			'A few principles shape how I work — from the first sketch of an interface to the data model underneath it.',
		principles: [
			{
				number: '01',
				title: 'Clarity before cleverness',
				description:
					'I start by understanding who will use the product and what they need to get done. Simple flows, obvious labels and honest defaults usually beat hidden shortcuts.'
			},
			{
				number: '02',
				title: 'Own the whole path',
				description:
					'I like following a feature from the interface through the API and database. Keeping the whole path in view makes it easier to build experiences that stay coherent.'
			},
			{
				number: '03',
				title: 'Build for real use',
				description:
					'Responsive layouts, accessible controls and sensible performance are part of the build, not finishing touches. The goal is software that feels dependable day to day.'
			}
		]
	},
	expertise: {
		eyebrow: '02 / Expertise',
		title: 'Technical expertise and tools',
		intro:
			'I work across the stack, choosing tools that keep interfaces fast, code readable and data reliable.',
		cta: {
			label: 'Explore projects',
			href: '/work'
		},
		groups: [
			{
				label: 'Frontend',
				items: [
					'React.js',
					'Next.js',
					'SvelteKit',
					'Vue.js',
					'Nuxt.js',
					'TypeScript',
					'Tailwind CSS'
				]
			},
			{
				label: 'Backend & data',
				items: [
					'Node.js',
					'Express.js',
					'REST APIs',
					'PostgreSQL',
					'Prisma',
					'MongoDB',
					'Supabase',
					'Firebase'
				]
			},
			{
				label: 'Mobile & local-first',
				items: ['React Native', 'Expo', 'SQLite']
			},
			{
				label: 'Integrations & cloud',
				items: ['Stripe', 'Monday CRM', 'Twilio', 'Zapier', 'Vercel', 'Netlify']
			},
			{
				label: 'UI & tools',
				items: ['MUI', 'Framer Motion', 'Chart.js', 'Swiper', 'Figma', 'Git']
			}
		] satisfies readonly ExpertiseGroup[]
	},
	beyond: {
		eyebrow: '03 / Beyond development',
		title: 'Beyond development',
		intro:
			'Away from the keyboard, I’m usually chasing a good story in a game or planning a trip to the mountains.',
		items: [
			{
				number: '01',
				id: 'games',
				title: 'Games & stories',
				description:
					'A good single-player story is my favourite way to switch off — I enjoy worlds with atmosphere, strong pacing and details worth noticing.'
			},
			{
				number: '02',
				id: 'mountains',
				title: 'Mountain trips',
				description:
					'I like planning trips to the mountains: mapping a route, packing light and trading the screen for a slower pace and fresh air.'
			}
		] satisfies readonly BeyondItem[]
	}
} as const;
