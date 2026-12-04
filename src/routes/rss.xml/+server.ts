import { getAllNews } from '#lib/news.js';
import { siteUrl } from '#lib/site.js';
import type { RequestHandler } from './$types';

// +server.ts には +layout.server.ts の prerender が効かない
export const prerender = true;

function escapeXml(text: string) {
	return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export const GET: RequestHandler = () => {
	const items = getAllNews()
		.map((item) => {
			// date は日本時間の日付
			const pubDate = new Date(`${item.date}T00:00:00+09:00`).toUTCString();
			return `		<item>
			<title>${escapeXml(item.title)}</title>
			<link>${siteUrl}/news/${item.slug}</link>
			<guid>${siteUrl}/news/${item.slug}</guid>
			<pubDate>${pubDate}</pubDate>
			<description>${escapeXml(item.excerpt)}</description>
		</item>`;
		})
		.join('\n');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
	<channel>
		<title>Taiyo Yamada News</title>
		<link>${siteUrl}/news</link>
		<description>山田大陽の活動記録。登壇・受賞・リリース・掲載など。</description>
		<language>ja</language>
${items}
	</channel>
</rss>
`;

	return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
