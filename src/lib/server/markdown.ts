// Markdown from the repository (docs/*.md, README.md) and from the site's
// own pages (src/content), rendered to HTML when the site is built.
import { existsSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { Marked } from 'marked';
import { REPO } from '../repo';

// The logger's repository, read for its docs: OPENLOG_REPO, or Client/
// beside this folder (the build runs in Website/).
const root = path.resolve(process.env.OPENLOG_REPO ?? path.join(process.cwd(), '..', 'Client'));

/** readRepo returns a file of the repository, by its path from the root. */
export function readRepo(file: string): string {
	return readFileSync(path.join(root, file), 'utf8');
}

/** The site's pages; each but the home page is one folder deep. */
export type Page = 'home' | 'features' | 'docs' | 'release-notes';

const pageDir: Record<Page, string> = {
	home: '',
	features: 'features/',
	docs: 'docs/',
	'release-notes': 'release-notes/'
};

/** pageLink is a relative link from one page to another, so it works under any base path. */
function pageLink(from: Page, to: Page): string {
	if (from === to) return '';
	const up = from === 'home' ? '' : '../';
	return up + pageDir[to] || './';
}

/** Repository documents the site shows itself, and where. */
const onSite: Record<string, { page: Page; id?: string }> = {
	'docs/FEATURES.md': { page: 'features' },
	'docs/RADIOS.md': { page: 'docs', id: 'radios' },
	'docs/NETWORK.md': { page: 'docs', id: 'server' },
	'docs/CONTEST-FORMAT.md': { page: 'docs', id: 'adding-a-contest' }
};

/**
 * Slugger gives headings their ids, as GitHub does, and keeps them
 * unique on a page.
 */
export class Slugger {
	private seen = new Map<string, number>();

	/** reserve takes ids the page sets itself, so no heading repeats one. */
	reserve(...ids: string[]) {
		for (const id of ids) this.seen.set(id, 1);
	}

	slug(text: string): string {
		const s = text
			.toLowerCase()
			.replace(/<[^>]*>/g, '')
			.replace(/[^\p{L}\p{N}\s-]/gu, '')
			.trim()
			.replace(/\s+/g, '-');
		const n = this.seen.get(s) ?? 0;
		this.seen.set(s, n + 1);
		return n ? `${s}-${n}` : s;
	}
}

export interface RenderOptions {
	/** The markdown's own path from the repository root, for its relative links. */
	file: string;
	/** The page it is shown on. */
	page: Page;
	slugger: Slugger;
	/** Levels to move every heading down. */
	shift?: number;
	/** Keep "#id" links as they are: they point at ids on this page. */
	localAnchors?: boolean;
}

/**
 * link rewrites a link in a repository document: to the site's page for
 * a document the site shows, otherwise to the file on GitHub.
 */
function link(href: string, o: RenderOptions): string {
	if (/^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith('//')) return href;
	if (href.startsWith('#') && o.localAnchors) return href;
	const [p, frag = ''] = href.split('#');
	let target = p ? path.posix.normalize(path.posix.join(path.posix.dirname(o.file), p)) : o.file;
	target = target.replace(/\/$/, '');
	const site = onSite[target];
	// A link to a heading inside a document goes to the site only where the
	// site shows the whole document (the features page).
	if (site && (!frag || site.page === 'features')) {
		const anchor = frag || site.id;
		const to = pageLink(o.page, site.page);
		return to + (anchor ? `#${anchor}` : '') || '#';
	}
	const onDisk = path.join(root, target);
	if (!existsSync(onDisk)) throw new Error(`${o.file}: the link ${href} goes to ${target}, which isn't in the repository`);
	const kind = statSync(onDisk).isDirectory() ? 'tree' : 'blob';
	return `${REPO}/${kind}/main/${target}${frag ? `#${frag}` : ''}`;
}

/** render turns markdown into HTML. */
export function render(md: string, o: RenderOptions): string {
	const marked = new Marked({
		gfm: true,
		walkTokens(token) {
			if (token.type === 'link') token.href = link(token.href, o);
			if (token.type === 'heading') token.depth = Math.min(6, token.depth + (o.shift ?? 0));
		},
		renderer: {
			heading({ tokens, depth, text }) {
				const id = o.slugger.slug(text);
				return `<h${depth} id="${id}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
			},
			link({ href, title, tokens }) {
				const external = /^https?:/.test(href);
				const t = title ? ` title="${title}"` : '';
				const rel = external ? ' rel="noopener"' : '';
				return `<a href="${href}"${t}${rel}>${this.parser.parseInline(tokens)}</a>`;
			}
		}
	});
	return marked.parse(md, { async: false });
}

const headingLine = /^(#{1,6})\s+(.*?)\s*#*\s*$/;

/**
 * section returns the text under a heading, up to the next heading of the
 * same or a higher level, without the heading itself. Headings inside
 * code blocks don't count. A missing heading fails the build, so a
 * renamed heading in docs/ is noticed.
 */
export function section(md: string, heading: string, file: string): string {
	const lines = md.split('\n');
	let fence = false;
	let start = -1;
	let level = 0;
	let end = lines.length;
	for (let i = 0; i < lines.length; i++) {
		if (/^\s*(```|~~~)/.test(lines[i])) fence = !fence;
		if (fence) continue;
		const m = headingLine.exec(lines[i]);
		if (!m) continue;
		if (start < 0) {
			if (m[2] === heading) {
				start = i + 1;
				level = m[1].length;
			}
		} else if (m[1].length <= level) {
			end = i;
			break;
		}
	}
	if (start < 0) throw new Error(`${file}: no heading "${heading}"`);
	return lines.slice(start, end).join('\n').trim();
}

/** firstTable returns the first table in markdown text. */
function firstTable(md: string, where: string): string {
	const lines = md.split('\n');
	const start = lines.findIndex((l) => l.trimStart().startsWith('|'));
	if (start < 0) throw new Error(`${where}: no table`);
	let end = start;
	while (end < lines.length && lines[end].trimStart().startsWith('|')) end++;
	return lines.slice(start, end).join('\n');
}

// <!-- include: docs/RADIOS.md#Tested radios -->, or with " | table" at
// the end for only the first table of that section.
const include = /^<!--\s*include:\s*(\S+?)#(.+?)(\s*\|\s*table)?\s*-->\s*$/gm;

/**
 * content renders one of the site's own pages, src/content/<name>.md.
 * Its links are written from the repository root (docs/COMMANDS.md), or
 * as "#id" for a section of the page it is on. An include line puts in a
 * section of a repository document, with that document's links.
 */
export function content(name: string, page: Page, slugger: Slugger, shift = 0): string {
	const md = readFileSync(path.join(process.cwd(), 'src', 'content', `${name}.md`), 'utf8');
	const own: RenderOptions = { file: 'index.md', page, slugger, shift, localAnchors: true };
	let html = '';
	let last = 0;
	for (const m of md.matchAll(include)) {
		html += render(md.slice(last, m.index), own);
		const [, src, heading, tableOnly] = m;
		let part = section(readRepo(src), heading, src);
		if (tableOnly) part = firstTable(part, `${src}#${heading}`);
		html += render(part, { file: src, page, slugger, shift });
		last = m.index + m[0].length;
	}
	return html + render(md.slice(last), own);
}
