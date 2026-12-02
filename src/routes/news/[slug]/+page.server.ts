import { error } from '@sveltejs/kit';
import { getNewsBySlug, getAllSlugs } from '$lib/news';
import type { PageServerLoad, EntryGenerator } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const item = getNewsBySlug(params.slug);
	if (!item) error(404, 'News item not found');
	// Markdown の原文 body は画面で使わないので送らない
	return {
		item: {
			title: item.title,
			date: item.date,
			category: item.category,
			link: item.link,
			image: item.image,
			bodyHtml: item.bodyHtml
		},
		title: `${item.title} | News · Taiyo Yamada`,
		description: item.excerpt,
		image: item.image
	};
};

export const entries: EntryGenerator = () => {
	return getAllSlugs().map((slug) => ({ slug }));
};
