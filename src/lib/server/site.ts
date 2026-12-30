// The site's own address. Links between pages stay relative, but search
// engines and link previews need whole URLs: the canonical link, the
// preview image, the sitemap. The deploy workflow sets SITE_URL from
// GitHub Pages; this default is for local builds.
export const SITE_URL = (process.env.SITE_URL || 'https://openlogham.com').replace(/\/+$/, '');
