import { error } from '@sveltejs/kit';
import { getSnippet, publishedSnippets } from '$lib/content/snippets';
import type { PageLoad } from './$types';

export const entries = () => publishedSnippets.map((item) => ({ slug: item.slug }));

export const load: PageLoad = ({ params }) => {
	const snippet = getSnippet(params.slug);
	if (!snippet) throw error(404, 'Snippet not found');
	const index = publishedSnippets.findIndex((item) => item.slug === params.slug);
	const previous = publishedSnippets[index - 1] ?? null;
	const next = publishedSnippets[index + 1] ?? null;
	return { snippet, previous, next };
};
