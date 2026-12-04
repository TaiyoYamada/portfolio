import { getAllNews, toNewsSummary } from '#lib/news.js';
import type { PageServerLoad } from './$types';

// +page.ts で読むと #lib/news.js がブラウザの JS に入るので、サーバーで読んで欄を絞って渡す
export const load: PageServerLoad = () => ({
	title: 'News | Taiyo Yamada',
	description: '山田大陽の活動記録。登壇・受賞・リリース・掲載など。',
	news: getAllNews().map(toNewsSummary)
});
