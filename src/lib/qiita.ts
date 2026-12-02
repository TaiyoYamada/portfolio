import { env } from '$env/dynamic/private';

/**
 * Qiita API v2 Service Layer
 *
 * This module provides functions to interact with the Qiita API v2.
 * Documentation: https://qiita.com/api/v2/docs
 */
const QIITA_API_BASE = 'https://qiita.com/api/v2';

// load の戻り値は HTML に直列化されるので、画面で使う欄だけを持つ
export interface QiitaArticle {
	title: string;
	url: string;
	likes_count: number;
	tags: { name: string }[];
}

export interface QiitaUser {
	items_count: number;
}

/**
 * Fetch user information from Qiita API
 * @param userId - Qiita user ID
 * @returns User information including Articles count
 */
export async function getUser(userId: string): Promise<QiitaUser> {
	const token = env.QIITA_API_TOKEN;

	if (!token) {
		throw new Error('QIITA_API_TOKEN is not configured in environment variables');
	}

	const response = await fetch(`${QIITA_API_BASE}/users/${userId}`, {
		headers: {
			Authorization: `Bearer ${token}`
		}
	});

	if (!response.ok) {
		throw new Error(`Failed to fetch user: ${response.status} ${response.statusText}`);
	}

	const user: QiitaUser = await response.json();
	return { items_count: user.items_count };
}

/**
 * Fetch all articles for a specific user with pagination
 * @param userId - Qiita user ID
 * @param perPage - Number of items per page (max 100)
 * @returns Array of articles
 */
export async function getUserArticles(
	userId: string,
	perPage: number = 100
): Promise<QiitaArticle[]> {
	const token = env.QIITA_API_TOKEN;

	if (!token) {
		throw new Error('QIITA_API_TOKEN is not configured in environment variables');
	}

	let allArticles: QiitaArticle[] = [];
	let page = 1;
	let hasMore = true;

	while (hasMore) {
		const response = await fetch(
			`${QIITA_API_BASE}/users/${userId}/items?page=${page}&per_page=${perPage}`,
			{
				headers: {
					Authorization: `Bearer ${token}`
				}
			}
		);

		if (!response.ok) {
			throw new Error(`Failed to fetch articles: ${response.status} ${response.statusText}`);
		}

		const items: QiitaArticle[] = await response.json();
		const articles = items.map((article) => ({
			title: article.title,
			url: article.url,
			likes_count: article.likes_count,
			tags: article.tags.map((tag) => ({ name: tag.name }))
		}));

		if (articles.length === 0) {
			hasMore = false;
		} else {
			allArticles = [...allArticles, ...articles];
			page++;

			// Stop if we got less than perPage items (last page)
			if (articles.length < perPage) {
				hasMore = false;
			}
		}
	}

	return allArticles;
}

/**
 * Get top N articles sorted by likes count
 * @param userId - Qiita user ID
 * @param limit - Number of top articles to return
 * @returns Top articles sorted by likes_count in descending order
 */
export async function getTopArticlesByLikes(
	userId: string,
	limit: number = 3
): Promise<QiitaArticle[]> {
	const articles = await getUserArticles(userId);

	// Sort by likes_count in descending order and take top N
	return articles.sort((a, b) => b.likes_count - a.likes_count).slice(0, limit);
}
