import { mdsvex } from 'mdsvex';
import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

const pendingRoutes = new Set<string>();
// Every internal route is implemented; keep this guard for any future placeholders.

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true,
				experimental: { async: true }
			},
			adapter: adapter(),
			// Inline every stylesheet (all page + component CSS is under this)
			// so first paint waits on no render-blocking CSS request.
			inlineStyleThreshold: 60_000,
			preprocess: [mdsvex({ extensions: ['.svx', '.md'] })],
			extensions: ['.svelte', '.svx', '.md'],
			experimental: { handleRenderingErrors: true },
			prerender: {
				handleHttpError: ({ status, path, message }) => {
					if (status === 404 && pendingRoutes.has(path)) return;
					throw new Error(message);
				}
			}
		})
	]
});
