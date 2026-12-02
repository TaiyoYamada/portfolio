<script lang="ts">
	import './layout.css';
	import { page } from '$app/state';
	import Header from '$lib/components/layout/Header.svelte';
	import { englishPaths, langOf, siteUrl } from '$lib/site';

	let { children } = $props();

	const siteName = 'Taiyo Yamada';
	const siteDescription =
		'山田大陽のホームページ。量子アルゴリズムの研究と、iOS / Web アプリの開発をしています。';

	// load で返していないページ（トップ）は、サイト全体の値を使う
	const title = $derived(page.data.title ?? siteName);
	const description = $derived(page.data.description ?? siteDescription);
	const image = $derived(siteUrl + (page.data.image ?? '/og.png'));
	// prerender 中の page.url.origin は本番のドメインではないので、pathname だけ使う
	const url = $derived(siteUrl + page.url.pathname);

	const lang = $derived(langOf(page.url.pathname));
	const jaPath = $derived(
		lang === 'en' ? page.url.pathname.slice('/en'.length) : page.url.pathname
	);
	const hasEnglish = $derived(englishPaths.includes(jaPath));

	// app.html の lang はサーバーで出した最初のページの値なので、ページ内の移動では書き換える
	$effect(() => {
		document.documentElement.lang = lang;
	});

	// JSON-LD 構造化データ
	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'Person',
		name: '山田大陽',
		alternateName: 'Taiyo Yamada',
		url: siteUrl,
		image: `${siteUrl}/portfolio.png`,
		jobTitle: 'Engineer / Student',
		description: siteDescription,
		knowsAbout: [
			'Swift',
			'iOS開発',
			'Web開発',
			'TypeScript',
			'React',
			'Next.js',
			'SvelteKit',
			'量子コンピューティング',
			'VQE',
			'Qiskit'
		]
	};
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta
		name="keywords"
		content="山田大陽, やまだたいよう, Taiyo Yamada, エンジニア, 学生, 熊本県立大学, 飯村研究室, 量子コンピューティング, iOS開発"
	/>
	<meta name="author" content={siteName} />

	<!-- Open Graph -->
	<meta property="og:type" content="website" />
	<meta property="og:locale" content={lang === 'en' ? 'en_US' : 'ja_JP'} />
	{#if hasEnglish}
		<meta property="og:locale:alternate" content={lang === 'en' ? 'ja_JP' : 'en_US'} />
	{/if}
	<meta property="og:url" content={url} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:site_name" content={siteName} />
	<meta property="og:image" content={image} />
	{#if !page.data.image}
		<meta property="og:image:width" content="2400" />
		<meta property="og:image:height" content="1260" />
	{/if}

	<!-- Twitter -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={image} />

	<link rel="canonical" href={url} />
	{#if hasEnglish}
		<link rel="alternate" hreflang="ja" href="{siteUrl}{jaPath}" />
		<link rel="alternate" hreflang="en" href="{siteUrl}/en{jaPath}" />
		<link rel="alternate" hreflang="x-default" href="{siteUrl}/en{jaPath}" />
	{/if}
	<link
		rel="alternate"
		type="application/rss+xml"
		title="Taiyo Yamada News"
		href="{siteUrl}/rss.xml"
	/>

	<!-- Fonts -->
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
		rel="stylesheet"
	/>

	<!-- JSON-LD -->
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html `<script type="application/ld+json">${JSON.stringify(jsonLd)}</` + `script>`}
</svelte:head>

<Header />
{@render children()}
