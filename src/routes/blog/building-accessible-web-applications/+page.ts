import { redirect } from '@sveltejs/kit';

// Archived post from the previous portfolio — send readers to the current notes index.
export const load = () => {
	redirect(301, '/blog');
};
