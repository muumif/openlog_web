import { resolve } from '$app/paths';

/** page links to one of the site's pages, with the trailing slash its folder is served at. */
export function page(id: '/' | '/features' | '/docs' | '/release-notes'): string {
	const r = resolve(id);
	return r.endsWith('/') ? r : `${r}/`;
}
