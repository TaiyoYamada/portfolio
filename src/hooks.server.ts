import type { Handle } from '@sveltejs/kit/hooks';
import { langOf } from '#lib/site.js';

export const handle: Handle = ({ event, resolve }) =>
	resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', langOf(event.url.pathname))
	});
