import { redirect } from '@sveltejs/kit';

// The previous portfolio had a services section; the new site shows capabilities through work.
export const load = () => {
	redirect(301, '/work');
};
