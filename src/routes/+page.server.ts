import { getLatestNews, toNewsSummary } from '$lib/news';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => ({
	news: getLatestNews(5).map(toNewsSummary)
});
