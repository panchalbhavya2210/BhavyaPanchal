import { profile } from '$lib/content/profile';

/**
 * Single source of truth for identity, contact destinations and metadata.
 * Everything here is verified — do not add unconfirmed handles or claims.
 */
export const site = {
	name: profile.name,
	role: profile.role,
	url: profile.url,
	title: profile.title,
	description: profile.description,
	email: profile.email,
	github: profile.github,
	linkedin: profile.linkedin,
	ogImage: profile.ogImage
} as const;

export const PERSON_ID = `${site.url}/#person`;
export const WEBSITE_ID = `${site.url}/#website`;

export function absoluteUrl(path = '/'): string {
	return new URL(path, `${site.url}/`).toString();
}

export function personSchema(): Record<string, unknown> {
	return {
		'@context': 'https://schema.org',
		'@type': 'Person',
		'@id': PERSON_ID,
		name: site.name,
		url: `${site.url}/`,
		image: absoluteUrl(site.ogImage),
		jobTitle: site.role,
		description: site.description,
		address: {
			'@type': 'PostalAddress',
			addressLocality: profile.location.city,
			addressRegion: profile.location.region,
			addressCountry: 'IN'
		},
		email: site.email,
		sameAs: [site.github, site.linkedin],
		alumniOf: {
			'@type': 'EducationalOrganization',
			name: 'Hasmukh Goswami College of Engineering'
		},
		knowsLanguage: ['English', 'Hindi', 'Gujarati'],
		knowsAbout: [
			'Web development',
			'Frontend engineering',
			'Full-stack development',
			'React',
			'Next.js',
			'SvelteKit',
			'Vue.js',
			'Nuxt.js',
			'TypeScript',
			'JavaScript',
			'Node.js',
			'Express.js',
			'REST APIs',
			'PostgreSQL',
			'Prisma',
			'MongoDB',
			'Supabase',
			'Tailwind CSS',
			'React Native',
			'Expo',
			'SQLite',
			'Stripe'
		]
	};
}

export function webSiteSchema(): Record<string, unknown> {
	return {
		'@context': 'https://schema.org',
		'@type': 'WebSite',
		'@id': WEBSITE_ID,
		name: site.name,
		url: `${site.url}/`,
		description: site.description,
		inLanguage: 'en-IN',
		publisher: { '@id': PERSON_ID }
	};
}

export function profilePageSchema(): Record<string, unknown> {
	return {
		'@context': 'https://schema.org',
		'@type': 'ProfilePage',
		'@id': `${site.url}/#webpage`,
		url: `${site.url}/`,
		name: site.title,
		description: site.description,
		inLanguage: 'en-IN',
		isPartOf: { '@id': WEBSITE_ID },
		about: { '@id': PERSON_ID },
		mainEntity: { '@id': PERSON_ID },
		primaryImageOfPage: {
			'@type': 'ImageObject',
			url: absoluteUrl(site.ogImage)
		}
	};
}

export function webPageSchema(input: {
	type?: string;
	name?: string;
	description?: string;
	path: string;
	image?: string;
}): Record<string, unknown> {
	const url = absoluteUrl(input.path);
	return {
		'@context': 'https://schema.org',
		'@type': input.type ?? 'WebPage',
		'@id': `${url}#webpage`,
		url,
		name: input.name ?? site.name,
		description: input.description ?? site.description,
		inLanguage: 'en-IN',
		isPartOf: { '@id': WEBSITE_ID },
		primaryImageOfPage: {
			'@type': 'ImageObject',
			url: input.image ?? absoluteUrl(site.ogImage)
		}
	};
}

export function breadcrumbSchema(
	items: readonly { name: string; path: string }[]
): Record<string, unknown> {
	return {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: items.map((item, index) => ({
			'@type': 'ListItem',
			position: index + 1,
			name: item.name,
			item: absoluteUrl(item.path)
		}))
	};
}
