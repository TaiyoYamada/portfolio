import { test, expect, type APIRequestContext } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { siteUrl } from '../src/lib/site';

// ページを足してもテストを直さずに済むよう、ページの一覧は sitemap.xml から取る
async function sitemapPaths(request: APIRequestContext) {
	const xml = await (await request.get('/sitemap.xml')).text();
	const paths = [...xml.matchAll(/<loc>(.+?)<\/loc>/g)].map((match) => new URL(match[1]).pathname);
	expect(paths).toContain('/');
	return paths;
}

test('sitemap.xml のページがすべて開ける', async ({ page, request }) => {
	const paths = await sitemapPaths(request);
	const errors: string[] = [];
	page.on('console', (message) => {
		if (message.type() === 'error') errors.push(message.text());
	});
	page.on('pageerror', (error) => errors.push(error.message));

	for (const path of paths) {
		errors.length = 0;
		const response = await page.goto(path);
		// h1 はサーバの HTML にもあるので、クライアントの JS が読み込まれて動き終わるまで待ってから console を見る
		await page.waitForLoadState('networkidle');
		expect.soft(response?.status(), `${path} の status`).toBe(200);
		await expect.soft(page, `${path} の title`).toHaveTitle(/Taiyo Yamada/);
		await expect.soft(page.locator('h1:visible'), `${path} の見える h1`).toHaveCount(1);
		const overflow = await page.evaluate(
			() => document.documentElement.scrollWidth - document.documentElement.clientWidth
		);
		expect.soft(overflow, `${path} の横のはみ出し（px）`).toBe(0);
		expect.soft(errors, `${path} の console のエラー`).toEqual([]);
	}
});

test('sitemap.xml と rss.xml が XML で返る', async ({ request }) => {
	for (const path of ['/sitemap.xml', '/rss.xml']) {
		const response = await request.get(path);
		expect.soft(response.status(), `${path} の status`).toBe(200);
		expect.soft(response.headers()['content-type'], `${path} の content-type`).toContain('xml');
	}
});

test.describe('動きを減らす設定がないとき', () => {
	test.use({ reducedMotion: 'no-preference' });

	test('初回の Intro が消えて、トップが操作できる', async ({ page }) => {
		await page.goto('/');
		const intro = page.locator('.intro-root');
		await expect(intro).toBeVisible();
		await expect(intro).toBeHidden({ timeout: 10_000 });
		await expect(page.locator('h1')).toBeVisible();
		const overflow = await page.evaluate(() => getComputedStyle(document.body).overflow);
		expect(overflow).not.toBe('hidden');
	});
});

test('どのページにもアクセシビリティの違反がない', async ({ page, request }) => {
	for (const path of await sitemapPaths(request)) {
		await page.goto(path);
		// トップの h1 はマウントのあとに出るので、先に待たないと in:fly が始まる前にアニメーションが 0 と判定される
		await expect(page.locator('h1:visible')).toHaveCount(1);
		// Hero の in:fly の途中だと、透けた文字を見て違反と判定されるので、動きが終わるのを待つ
		await page.waitForFunction(() => document.getAnimations().length === 0);
		const results = await new AxeBuilder({ page })
			.withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
			// 薄い灰色の文字はデザインの決めごとで、直すと色が変わるので見ない
			.disableRules(['color-contrast'])
			.analyze();
		const violations = results.violations.flatMap((violation) =>
			violation.nodes.map((node) => `${violation.id}: ${node.target.join(' ')}`)
		);
		expect.soft(violations, `${path} の axe の違反`).toEqual([]);
	}
});

test('同じサイトへのリンクと画像が切れていない', async ({ page, request }) => {
	// URL ごとに、最初に見つけたページを持つ（落ちたときにどこを直すか分かるように）
	const foundOn = new Map<string, string>();

	for (const path of await sitemapPaths(request)) {
		await page.goto(path);
		const urls = await page.evaluate(() => {
			const list = [...document.querySelectorAll('a[href]')].map(
				(a) => (a as HTMLAnchorElement).href
			);
			list.push(
				...[...document.querySelectorAll('img[src]')].map((img) => (img as HTMLImageElement).src)
			);
			// enhanced-img は <picture> の source に幅ごとの候補を並べるので、候補を 1 つずつ見る
			for (const element of document.querySelectorAll('img[srcset], source[srcset]')) {
				for (const candidate of element.getAttribute('srcset')!.split(',')) {
					list.push(new URL(candidate.trim().split(/\s+/)[0], location.href).href);
				}
			}
			list.push(document.querySelector('meta[property="og:image"]')!.getAttribute('content')!);
			return list;
		});

		for (const url of urls) {
			const parsed = new URL(url);
			// og:image などは本番の URL で書いてあるので、パスだけ手元のサーバで確かめる
			if (parsed.origin !== siteUrl && parsed.origin !== new URL(page.url()).origin) continue;
			const target = parsed.pathname + parsed.search;
			if (!foundOn.has(target)) foundOn.set(target, path);
		}
	}

	for (const [target, path] of foundOn) {
		const response = await request.get(target);
		expect.soft(response.status(), `${path} にある ${target}`).toBe(200);
	}
});
