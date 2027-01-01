import { error } from '@sveltejs/kit';
import { getGuide, publishedGuides } from '$lib/content/guides';
import type { PageLoad } from './$types';

export const entries = () => publishedGuides.map((item) => ({ slug: item.slug }));

export const load: PageLoad = ({ params }) => {
	const guide = getGuide(params.slug);
	if (!guide) throw error(404, 'Guide not found');
	const index = publishedGuides.findIndex((item) => item.slug === params.slug);
	const previous = publishedGuides[index - 1] ?? null;
	const next = publishedGuides[index + 1] ?? null;
	return { guide, previous, next };
};
