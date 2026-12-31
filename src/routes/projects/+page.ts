import { redirect } from '@sveltejs/kit';

// The previous portfolio listed work at /projects. It now lives at /work, so
// keep the old URL permanently redirected for existing links and search results.
export const load = () => {
	redirect(301, '/work');
};
