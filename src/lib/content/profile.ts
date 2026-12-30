/**
 * Verified identity and contact details — single source of truth.
 * Do not add unverified handles, availability claims or metrics here.
 */
export const profile = {
	name: 'Bhavya Panchal',
	role: 'Full-Stack Developer',
	roleLabel: 'Full-stack engineer',
	heroDescription:
		'I design, build and ship scalable web applications. Focused on clean interfaces, reliable systems and real‑world impact.',
	location: {
		city: 'Ahmedabad',
		region: 'Gujarat',
		country: 'India',
		display: 'Ahmedabad, India'
	},
	email: 'panchalbhavya2210@gmail.com',
	github: 'https://github.com/panchalbhavya2210',
	linkedin: 'https://www.linkedin.com/in/bhavyapanchal',
	url: 'https://bhavyapanchal.in',
	title: 'Bhavya Panchal | Full-Stack Developer',
	description:
		'Bhavya Panchal is a full-stack developer in Ahmedabad, India, designing and building scalable web applications with clean interfaces and reliable systems.',
	ogImage: '/og-image.png'
} as const;

export const aboutPreview = {
	id: 'about',
	eyebrow: 'About me',
	statementFirst: 'I build tools',
	statementSecond: 'I want to',
	statementHighlight: 'use myself',
	paragraphs: [
		'I’m Bhavya, a full-stack engineer based in Ahmedabad.',
		'I built Wallnut to track my own spending offline. At work, I built a hiring platform that helps recruiters follow each application from interview to offer.'
	],
	cta: {
		label: 'More about me',
		href: '/about'
	}
} as const;
