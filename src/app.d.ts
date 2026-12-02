// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// 各ページの load が返し、+layout.svelte が <head> に出す
		interface PageData {
			title?: string;
			description?: string;
			image?: string;
		}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
