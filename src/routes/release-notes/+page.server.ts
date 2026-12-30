import { render, Slugger } from '#lib/server/markdown.ts';
import { getReleaseNotes, type Notes } from '#lib/server/releases.ts';
import type { PageServerLoad } from './$types';

// Every release's notes from GitHub, newest first, and above them the
// next version: its newest alpha's notes, which list everything since the
// last release, so the single alphas aren't shown.
export const load: PageServerLoad = async () => {
	const notes = await getReleaseNotes();
	const slugger = new Slugger();
	slugger.reserve('upcoming');
	const html = (n: Notes) => ({
		...n,
		html: render(n.markdown, { file: 'index.md', page: 'release-notes', slugger, shift: 1 })
	});
	return {
		upcoming: notes.upcoming ? { ...html(notes.upcoming), next: notes.upcoming.next } : null,
		releases: notes.releases.map(html),
		all: notes.all
	};
};
