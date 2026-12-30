// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		interface PageData {
			/** The site's address, without a trailing slash: see lib/server/site.ts. */
			site: string;
		}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
