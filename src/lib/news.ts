import { marked } from 'marked';
import type { Picture } from '@sveltejs/enhanced-img';
import type { NewsCategory } from '#lib/news-category.js';

export interface NewsItem {
	slug: string;
	title: string;
	date: string;
	category: NewsCategory;
	link?: string;
	image?: Picture;
	body: string;
	bodyHtml: string;
	excerpt: string;
}

// 一覧のページに送る欄。本文は記事のページだけで送る
export type NewsSummary = Pick<
	NewsItem,
	'slug' | 'title' | 'date' | 'category' | 'image' | 'excerpt'
>;

marked.setOptions({ gfm: true, breaks: false });

function stripMarkdown(md: string): string {
	return md
		.replace(/```[\s\S]*?```/g, '')
		.replace(/`([^`]+)`/g, '$1')
		.replace(/!\[[^\]]*\]\([^)]*\)/g, '')
		.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
		.replace(/^#{1,6}\s+/gm, '')
		.replace(/[*_~]{1,3}([^*_~]+)[*_~]{1,3}/g, '$1')
		.replace(/^\s*[-*+]\s+/gm, '')
		.replace(/^\s*\d+\.\s+/gm, '')
		.replace(/^\s*>\s?/gm, '')
		.replace(/\s+/g, ' ')
		.trim();
}

const FRONTMATTER_RE = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/;

function parseFrontmatter(raw: string): { data: Record<string, string>; body: string } {
	const match = raw.match(FRONTMATTER_RE);
	if (!match) return { data: {}, body: raw.trim() };

	const data: Record<string, string> = {};
	for (const line of match[1].split(/\r?\n/)) {
		const idx = line.indexOf(':');
		if (idx === -1) continue;
		const key = line.slice(0, idx).trim();
		let value = line.slice(idx + 1).trim();
		if (
			(value.startsWith('"') && value.endsWith('"')) ||
			(value.startsWith("'") && value.endsWith("'"))
		) {
			value = value.slice(1, -1);
		}
		data[key] = value;
	}
	return { data, body: match[2].trim() };
}

const modules = import.meta.glob('/src/content/news/*.md', {
	query: '?raw',
	import: 'default',
	eager: true
}) as Record<string, string>;

// 写真は記事と同じフォルダに置き、ビルドのときに縮める。幅はサムネイルと記事の先頭の写真の両方に使う分
const photos = import.meta.glob('/src/content/news/*.{jpg,jpeg,png,webp}', {
	query: { enhanced: true, w: '240;480;720;1080;1440' },
	import: 'default',
	eager: true
}) as Record<string, Picture>;

const VALID_CATEGORIES: NewsCategory[] = ['talk', 'award', 'release', 'media', 'note'];

function toNewsItem(path: string, raw: string): NewsItem | null {
	const { data, body } = parseFrontmatter(raw);
	if (!data.title || !data.date) return null;

	const category = VALID_CATEGORIES.includes(data.category as NewsCategory)
		? (data.category as NewsCategory)
		: 'note';

	const filename = path.split('/').pop() ?? '';
	const slug = filename.replace(/\.md$/, '');

	const bodyHtml = marked.parse(body, { async: false }) as string;
	const excerpt = stripMarkdown(body).slice(0, 160);

	const image = data.image ? photos[`/src/content/news/${data.image}`] : undefined;
	// 打ち間違いで写真が黙って消えたまま本番に出ないよう、ビルドを止める
	if (data.image && !image)
		throw new Error(`${filename}: 写真 ${data.image} が src/content/news/ にない`);

	return {
		slug,
		title: data.title,
		date: data.date,
		category,
		link: data.link || undefined,
		image,
		body,
		bodyHtml,
		excerpt
	};
}

const allNews: NewsItem[] = Object.entries(modules)
	.map(([path, raw]) => toNewsItem(path, raw))
	.filter((item): item is NewsItem => item !== null)
	.sort((a, b) => b.date.localeCompare(a.date));

export function getAllNews(): NewsItem[] {
	return allNews;
}

export function getLatestNews(limit = 5): NewsItem[] {
	return allNews.slice(0, limit);
}

export function getNewsBySlug(slug: string): NewsItem | null {
	return allNews.find((n) => n.slug === slug) ?? null;
}

export function getAllSlugs(): string[] {
	return allNews.map((n) => n.slug);
}

export function toNewsSummary(item: NewsItem): NewsSummary {
	return {
		slug: item.slug,
		title: item.title,
		date: item.date,
		category: item.category,
		image: item.image,
		excerpt: item.excerpt
	};
}
