import { error } from '@sveltejs/kit';
import { blogPosts, getBlogPost } from '$lib/content/blog';
import type { PageLoad } from './$types';

export const entries = () => blogPosts.map((post) => ({ slug: post.slug }));

export const load: PageLoad = ({ params }) => {
	const post = getBlogPost(params.slug);
	if (!post) {
		throw error(404, 'Note not found');
	}

	return { post };
};
