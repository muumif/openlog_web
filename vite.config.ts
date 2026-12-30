import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			// Every page is prerendered to plain HTML with relative links,
			// so it works under any folder; a broken link or anchor fails
			// the build.
			adapter: adapter(),
			inlineStyleThreshold: Infinity,
			prerender: { handleHttpError: 'fail', handleMissingId: 'fail' }
		})
	]
});
