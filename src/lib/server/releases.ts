// The releases, looked up on GitHub when the site is built: the download
// links and the release notes. The site is rebuilt after every release,
// so both always show the newest one.
import { REPO } from '../repo';

/** The systems the download button picks a file for. */
export type OS = 'windows' | 'macos' | 'linux';

export interface Download {
	/** Set on the one file the main button offers for that system. */
	os?: OS;
	/** The system's name on the main button: "Download for Windows". */
	system?: string;
	/** What the main button says under it, beside the version: "Apple silicon". */
	note?: string;
	/** The line in the menu. */
	name: string;
	detail: string;
	url: string;
	size: string;
}

export interface Channel {
	version: string;
	/** The release's page on GitHub. */
	page: string;
	downloads: Download[];
}

export interface Releases {
	stable: Channel | null;
	/** The newest pre-release, when it is newer than the stable release. */
	alpha: Channel | null;
	/** All releases, the fallback when GitHub couldn't be asked. */
	all: string;
}

/** The files of a release, by the end of their name, in menu order. */
const files: (Omit<Download, 'url' | 'size'> & { suffix: string })[] = [
	{ suffix: '-windows-amd64-setup.exe', os: 'windows', system: 'Windows', name: 'Windows 10/11', detail: 'installer, .exe' },
	{ suffix: '-windows-amd64-portable.zip', name: 'Windows, portable', detail: 'runs without installing, .zip' },
	{ suffix: '-macos-arm64.dmg', os: 'macos', system: 'macOS', note: 'Apple silicon', name: 'macOS 11+, Apple silicon', detail: '.dmg' },
	{ suffix: '_amd64.deb', os: 'linux', system: 'Linux', note: 'Debian/Ubuntu', name: 'Debian 12+ / Ubuntu 22.04+', detail: 'amd64, .deb' },
	{ suffix: 'SHA256SUMS.txt', name: 'Checksums', detail: 'SHA-256 of every file' }
];

interface GitHubRelease {
	tag_name: string;
	html_url: string;
	published_at: string;
	body: string | null;
	draft: boolean;
	prerelease: boolean;
	assets: { name: string; size: number; browser_download_url: string }[];
}

function size(bytes: number): string {
	return bytes < 1e6 ? `${Math.max(1, Math.round(bytes / 1e3))} kB` : `${(bytes / 1e6).toFixed(1)} MB`;
}

/** core is the MAJOR.MINOR.PATCH of a tag, for comparing versions. */
function core(tag: string): number[] {
	const m = /^v?(\d+)\.(\d+)\.(\d+)/.exec(tag);
	return m ? m.slice(1, 4).map(Number) : [0, 0, 0];
}

function newer(a: string, b: string): boolean {
	const x = core(a);
	const y = core(b);
	for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i];
	return false; // 2.5.0-alpha4 is older than 2.5.0
}

function channel(r: GitHubRelease): Channel {
	const downloads: Download[] = [];
	for (const { suffix, ...f } of files) {
		const a = r.assets.find((a) => a.name.endsWith(suffix));
		if (a) downloads.push({ ...f, url: a.browser_download_url, size: size(a.size) });
	}
	return { version: r.tag_name.replace(/^v/, ''), page: r.html_url, downloads };
}

const api = REPO.replace('https://github.com/', 'https://api.github.com/repos/');

let fetched: Promise<GitHubRelease[] | null> | undefined;

/** fetchAll asks GitHub once per build for every published release, newest first; null when it can't. */
function fetchAll(): Promise<GitHubRelease[] | null> {
	fetched ??= (async () => {
		const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
		if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
		try {
			const out: GitHubRelease[] = [];
			for (let page = 1; page <= 10; page++) {
				const res = await fetch(`${api}/releases?per_page=100&page=${page}`, { headers });
				if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
				const list = (await res.json()) as GitHubRelease[];
				out.push(...list);
				if (list.length < 100) break;
			}
			return out.filter((r) => !r.draft);
		} catch (err) {
			console.warn(`releases: ${err}; the site links to GitHub's releases page instead`);
			return null;
		}
	})();
	return fetched;
}

/** upcomingAlpha is the newest pre-release when it is newer than the newest release. */
function upcomingAlpha(list: GitHubRelease[]): GitHubRelease | undefined {
	const stable = list.find((r) => !r.prerelease);
	const alpha = list.find((r) => r.prerelease);
	return alpha && (!stable || newer(alpha.tag_name, stable.tag_name)) ? alpha : undefined;
}

/** getReleases gives the download buttons their files. */
export async function getReleases(): Promise<Releases> {
	const all = `${REPO}/releases`;
	const list = await fetchAll();
	if (!list) return { stable: null, alpha: null, all };
	const stable = list.find((r) => !r.prerelease);
	const alpha = upcomingAlpha(list);
	return { stable: stable ? channel(stable) : null, alpha: alpha ? channel(alpha) : null, all };
}

export interface Notes {
	/** The version number, without the leading v. */
	version: string;
	tag: string;
	/** The day it was published, "27 December 2026". */
	date: string;
	page: string;
	/** The release notes as markdown, made for the site (see notesFor). */
	markdown: string;
}

export interface ReleaseNotes {
	/** The next version, from its newest alpha, whose notes list everything since the last release. */
	upcoming: (Notes & { next: string }) | null;
	/** Every release, newest first. */
	releases: Notes[];
	all: string;
}

// The release notes group the commits by their prefix (scripts/release-notes.sh
// in the logger). The site shows these groups, under its own names, and
// leaves out "Other changes" (build and test commits) and the changelog link.
const shown: Record<string, string> = { Features: 'Features', Bugs: 'Fixes', Documentation: 'Documentation' };

/** notesFor turns a release's notes into the site's: its groups, without the commit-type prefixes. */
function notesFor(body: string): string {
	const groups = new Map<string, string>();
	for (const part of body.replace(/\r\n/g, '\n').split(/^## /m).slice(1)) {
		const nl = part.indexOf('\n');
		const title = shown[part.slice(0, nl).trim()];
		if (!title) continue;
		const items = part
			.slice(nl + 1)
			.split('\n')
			.filter((l) => /^\s*[-*] /.test(l))
			.map((l) =>
				l.replace(/^(\s*[-*] )[a-z]+(\([^)]*\))?!?:\s*(.)/i, (_, dash: string, _scope, c: string) => dash + c.toUpperCase())
			);
		if (items.length) groups.set(title, `## ${title}\n\n${items.join('\n')}`);
	}
	return Object.values(shown)
		.flatMap((t) => groups.get(t) ?? [])
		.join('\n\n');
}

function notes(r: GitHubRelease): Notes {
	const date = new Date(r.published_at).toLocaleDateString('en-GB', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		timeZone: 'UTC'
	});
	return { version: r.tag_name.replace(/^v/, ''), tag: r.tag_name, date, page: r.html_url, markdown: notesFor(r.body ?? '') };
}

/** getReleaseNotes gives the release notes page its versions. */
export async function getReleaseNotes(): Promise<ReleaseNotes> {
	const all = `${REPO}/releases`;
	const list = await fetchAll();
	if (!list) return { upcoming: null, releases: [], all };
	const alpha = upcomingAlpha(list);
	return {
		upcoming: alpha ? { ...notes(alpha), next: core(alpha.tag_name).join('.') } : null,
		releases: list.filter((r) => !r.prerelease).map(notes),
		all
	};
}
