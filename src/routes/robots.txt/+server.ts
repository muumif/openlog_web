import { SITE_URL } from '#lib/server/site.ts';

export const prerender = true;

export function GET(): Response {
	return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`, {
		headers: { 'Content-Type': 'text/plain' }
	});
}
