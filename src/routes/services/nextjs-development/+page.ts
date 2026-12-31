import { redirect } from '@sveltejs/kit';

// Legacy Next.js development service page from the previous portfolio; the new
// site documents its Next.js and other work on the project index.
export const load = () => {
	redirect(301, '/work');
};
