import { getAllSlugs } from '#lib/news.js';
import { englishPaths, siteUrl } from '#lib/site.js';
import type { RequestHandler } from './$types';

// +server.ts には +layout.server.ts の prerender が効かない
export const prerender = true;

export const GET: RequestHandler = () => {
	// ページを足したらここにも足す
	const paths = [
		'/',
		'/about',
		'/articles',
		'/contact',
		'/news',
		'/privacy',
		...englishPaths.map((path) => '/en' + path),
		...getAllSlugs().map((slug) => `/news/${slug}`)
	];

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((path) => `	<url><loc>${siteUrl}${path}</loc></url>`).join('\n')}
</urlset>
`;

	return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
