import { redirect } from '@sveltejs/kit';

// Legacy URL for the renamed case study; keep it permanently redirected.
export const load = () => {
	redirect(301, '/work/content-publishing-platform');
};
