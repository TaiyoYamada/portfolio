// #lib/news.js は Markdown の全文と marked を抱えるので、コンポーネントが使う表示名はこちらに分ける
export type NewsCategory = 'talk' | 'award' | 'release' | 'media' | 'note';

export const CATEGORY_LABEL: Record<NewsCategory, string> = {
	talk: 'Talk',
	award: 'Award',
	release: 'Release',
	media: 'Media',
	note: 'Note'
};
