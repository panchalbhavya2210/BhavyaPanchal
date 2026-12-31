import { redirect } from '@sveltejs/kit';

// Legacy URL from the previous portfolio — the about page is now /about.
export const load = () => {
	redirect(301, '/about');
};
