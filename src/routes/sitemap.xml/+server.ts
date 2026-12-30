import { PAGES } from '#lib/links.ts';
import { SITE_URL } from '#lib/server/site.ts';

export const prerender = true;

export function GET(): Response {
	const urls = PAGES.map((p) => `\t<url><loc>${SITE_URL}${p === '/' ? '/' : `${p}/`}</loc></url>`).join('\n');
	const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
	return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
