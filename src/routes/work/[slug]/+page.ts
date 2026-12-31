import { error } from '@sveltejs/kit';
import { getCaseStudy } from '$lib/content/case-studies';
import { workPage } from '$lib/content/work';
import type { PageLoad } from './$types';

export const entries = () => workPage.projects.map((project) => ({ slug: project.slug }));

export const load: PageLoad = ({ params }) => {
	const result = getCaseStudy(params.slug);
	if (!result) {
		throw error(404, 'Case study not found');
	}

	const index = workPage.projects.findIndex((project) => project.slug === params.slug);
	const others = workPage.projects.filter((project) => project.slug !== params.slug);
	const previous = others[index > 0 ? index - 1 : others.length - 1] ?? null;
	const next = others[index < others.length ? index : 0] ?? null;

	return {
		slug: params.slug,
		project: result.project,
		content: result.content,
		hero: result.hero,
		sections: result.content.sections,
		previous,
		next
	};
};
