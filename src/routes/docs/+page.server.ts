import { content, Slugger } from '#lib/server/markdown.ts';
import type { PageServerLoad } from './$types';

// The documentation is one page in two parts. Each section is a file in
// src/content; its "##" headings become the section's subheadings.
const parts = [
	{
		id: 'operators',
		title: 'For operators',
		sections: [
			{ id: 'installing', title: 'Installing and updating' },
			{ id: 'using', title: 'Using the logger' },
			{ id: 'radios', title: 'Setting up radios' },
			{ id: 'server', title: 'Setting up a server' }
		]
	},
	{
		id: 'contributors',
		title: 'For contributors',
		sections: [
			{ id: 'adding-a-contest', title: 'Adding a contest' },
			{ id: 'contest-files', title: 'Contributing contest files' },
			{ id: 'code', title: 'Contributing code' }
		]
	}
];

/** subsections lists a section's own headings (h4), for the contents. */
function subsections(html: string) {
	return [...html.matchAll(/<h4 id="([^"]+)">(.*?)<\/h4>/g)].map(([, id, title]) => ({
		id,
		title: title.replace(/<[^>]*>/g, '')
	}));
}

export const load: PageServerLoad = () => {
	const slugger = new Slugger();
	slugger.reserve(...parts.flatMap((p) => [p.id, ...p.sections.map((s) => s.id)]));
	return {
		parts: parts.map((p) => ({
			...p,
			sections: p.sections.map((s) => {
				const html = content(s.id, 'docs', slugger, 2);
				return { ...s, html, subsections: subsections(html) };
			})
		}))
	};
};
