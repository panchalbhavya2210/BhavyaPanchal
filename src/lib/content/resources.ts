export type ResourceStatus = 'published' | 'draft';
export type ResourceKind = 'tool' | 'snippet' | 'guide' | 'experiment' | 'bookmark' | 'page';

export type FaqItem = { question: string; answer: string };
export type ExampleItem = { title: string; body: string; code?: string };
export type RelatedLink = { label: string; href: string };

export type ResourceBase = {
	slug: string;
	title: string;
	shortDescription: string;
	description: string;
	category: string;
	tags: readonly string[];
	publishedAt: string;
	updatedAt: string;
	status: ResourceStatus;
	featured?: boolean;
	seoTitle: string;
	seoDescription: string;
	socialImage?: string;
};

export type ToolDefinition = ResourceBase & {
	kind: 'tool';
	howItWorks: readonly string[];
	instructions?: readonly string[];
	examples: readonly ExampleItem[];
	limitations: readonly string[];
	privacy: string;
	faq: readonly FaqItem[];
	relatedTools?: readonly string[];
	relatedSnippets?: readonly string[];
	relatedGuides?: readonly string[];
};

export type SnippetDefinition = ResourceBase & {
	kind: 'snippet';
	language: string;
	code: string;
	usage: string;
	notes?: string;
	dependencies: string;
	compatibility: string;
	relatedSnippets?: readonly string[];
	relatedTools?: readonly string[];
	relatedGuides?: readonly string[];
	faq?: readonly FaqItem[];
};

export type GuideCode = { language: string; title?: string; code: string };
export type GuideSection = {
	id: string;
	title: string;
	paragraphs?: readonly string[];
	points?: readonly string[];
	code?: readonly GuideCode[];
	callout?: string;
};

export type GuideDefinition = ResourceBase & {
	kind: 'guide';
	prerequisites: readonly string[];
	versions: string;
	lastReviewed: string;
	intro: readonly string[];
	sections: readonly GuideSection[];
	relatedGuides?: readonly string[];
	relatedTools?: readonly string[];
	relatedSnippets?: readonly string[];
};

export type ExperimentDefinition = ResourceBase & {
	kind: 'experiment';
	concept: string;
	technology: readonly string[];
	controls?: readonly string[];
	relatedExperiments?: readonly string[];
	relatedTools?: readonly string[];
};

export type BookmarkDefinition = ResourceBase & {
	kind: 'bookmark';
	href: string;
	domain: string;
	featured?: boolean;
};

const socialImageDirectories = {
	tool: 'tools',
	snippet: 'snippets',
	guide: 'guides',
	blog: 'blog',
	work: 'work',
	lab: 'lab',
	page: 'pages',
	service: 'service'
} as const;

export function socialImageFor(
	kind: 'tool' | 'snippet' | 'guide' | 'blog' | 'work' | 'lab' | 'page' | 'service',
	slug: string
): string {
	return `/og/${socialImageDirectories[kind]}/${slug}.png`;
}

export function resourceHref(kind: ResourceKind, slug: string): string {
	switch (kind) {
		case 'tool':
			return `/tools/${slug}`;
		case 'snippet':
			return `/snippets/${slug}`;
		case 'guide':
			return `/guides/${slug}`;
		case 'experiment':
			return `/lab/${slug}`;
		case 'bookmark':
			return `/bookmarks#${slug}`;
		default:
			return `/${slug}`;
	}
}

export function isPublished<T extends { status: ResourceStatus }>(item: T): boolean {
	return item.status === 'published';
}
