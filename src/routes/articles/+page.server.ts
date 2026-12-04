import { getUser, getTopArticlesByLikes } from '#lib/qiita.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const title = 'Articles | Taiyo Yamada';
	const description = '山田大陽が Qiita に投稿している技術記事の一覧。';

	try {
		const userId = 'TaiyoYamada';
		const limit = 3;

		const [userData, topArticles] = await Promise.all([
			getUser(userId),
			getTopArticlesByLikes(userId, limit)
		]);

		return {
			title,
			description,
			qiita: {
				user: userData,
				topArticles: topArticles
			}
		};
	} catch (error) {
		console.error('Error fetching Qiita data:', error);
		return {
			title,
			description,
			qiita: {
				user: null,
				topArticles: []
			}
		};
	}
};
