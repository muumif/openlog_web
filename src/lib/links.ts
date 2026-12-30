import { resolve } from '$app/paths';

/** The site's pages, for the sitemap. */
export const PAGES = ['/', '/features', '/docs', '/release-notes'] as const;

/** page links to one of the site's pages, with the trailing slash its folder is served at. */
export function page(id: (typeof PAGES)[number]): string {
	const r = resolve(id);
	return r.endsWith('/') ? r : `${r}/`;
}
