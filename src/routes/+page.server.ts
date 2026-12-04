import { getLatestNews, toNewsSummary } from '#lib/news.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => ({
	news: getLatestNews(5).map(toNewsSummary)
});
