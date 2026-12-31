/**
 * Verified identity and contact details — single source of truth.
 * Do not add unverified handles, availability claims or metrics here.
 */
export const profile = {
	name: 'Bhavya Panchal',
	role: 'Full-Stack Developer',
	roleLabel: 'Full-stack engineer',
	heroDescription:
		'I build software for problems I understand. From offline finance apps to recruitment platforms, I work across design, frontend and backend.',
	location: {
		city: 'Ahmedabad',
		region: 'Gujarat',
		country: 'India',
		display: 'Ahmedabad, India'
	},
	email: 'panchalbhavya2210@gmail.com',
	github: 'https://github.com/panchalbhavya2210',
	linkedin: 'https://www.linkedin.com/in/bhavyapanchal',
	url: 'https://www.bhavyapanchal.in',
	title: 'Bhavya Panchal — Full-Stack Developer in Ahmedabad',
	description:
		'Full-stack developer based in Ahmedabad, India, building web and mobile applications with React, TypeScript, Node.js and PostgreSQL. Explore my work.',
	ogImage: '/og-image.png'
} as const;

export const aboutPreview = {
	id: 'about',
	eyebrow: 'About me',
	statementFirst: 'I build tools',
	statementSecond: 'I want to',
	statementHighlight: 'use myself',
	paragraphs: [
		'I’m Bhavya, a full-stack developer in Ahmedabad. I work across React, TypeScript, Node.js and PostgreSQL, from the interface down to the database.',
		'I built Wallnut to track my own spending offline. At work, I built a hiring platform that helps recruiters follow each application from interview to offer.'
	],
	cta: {
		label: 'More about me',
		href: '/about'
	}
} as const;
