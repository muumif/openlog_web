import { readRepo, render, Slugger } from '#lib/server/markdown.ts';
import type { PageServerLoad } from './$types';

// The page is docs/FEATURES.md of the logger, which is kept current with
// every change, split into one panel per section.
export const load: PageServerLoad = () => {
	const file = 'docs/FEATURES.md';
	const slugger = new Slugger();
	const md = readRepo(file).replace(/^# .*\n/, '');
	const sections = md
		.split(/^## /m)
		.slice(1)
		.map((part) => {
			const [title, ...body] = part.split('\n');
			return {
				title: title.trim(),
				id: slugger.slug(title),
				html: render(body.join('\n'), { file, page: 'features', slugger })
			};
		});
	return { sections };
};
