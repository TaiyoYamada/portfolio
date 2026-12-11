<script lang="ts">
	import { ArrowUpRight } from '@lucide/svelte';
	import type { Lang, Localized } from '#lib/site.js';

	let { lang }: { lang: Lang } = $props();

	const ncspTitle =
		'Exploiting Unknown Separability: A Method Combining an Interaction-Detecting Artificial Bee Colony with CMA-ES';

	const researches: {
		title: Localized;
		authors: Localized[];
		desc: Localized;
		funding: Localized;
		tech: string[];
		kind: string;
		venue: Localized;
		link?: string;
	}[] = [
		{
			title: { ja: ncspTitle, en: ncspTitle },
			authors: [
				{ ja: '山田 大陽', en: 'Taiyo Yamada' },
				{ ja: '飯村 伊智郎', en: 'Ichiro Iimura' },
				{ ja: '森山 賀文', en: 'Yoshifumi Moriyama' },
				{ ja: '中山 茂', en: 'Shigeru Nakayama' }
			],
			desc: {
				ja: "NCSP'27 で発表予定のため、内容はまだ未公開です。",
				en: "To be presented at NCSP'27. Details are not public yet."
			},
			funding: {
				ja: 'This work was supported by JSPS KAKENHI Grant Number 26K14967.',
				en: 'This work was supported by JSPS KAKENHI Grant Number 26K14967.'
			},
			tech: [
				'Python',
				'Black-box Optimization',
				'ABC Algorithm',
				'CMA-ES',
				'Cooperative Co-evolution',
				'Differential Grouping'
			],
			kind: 'Talk',
			venue: { ja: "NCSP'27", en: "NCSP'27" }
		},
		{
			title: {
				ja: 'ABCアルゴリズムをオプティマイザとするVQEのノイズ環境下におけるロバスト性初期評価',
				en: 'A Preliminary Evaluation of the Robustness of VQE with the ABC Algorithm as Its Optimizer under Noise (in Japanese)'
			},
			authors: [
				{ ja: '山田 大陽', en: 'Taiyo Yamada' },
				{ ja: '飯村 伊智郎', en: 'Ichiro Iimura' },
				{ ja: '森山 賀文', en: 'Yoshifumi Moriyama' },
				{ ja: '中山 茂', en: 'Shigeru Nakayama' }
			],
			funding: {
				ja: '本研究は JSPS 科研費 23K11220 の助成を受けたものである。',
				en: 'This work was supported by JSPS KAKENHI Grant Number 23K11220.'
			},
			desc: {
				ja: '量子コンピューティングにおける変分量子固有値法（VQE）の精度向上を目的とした研究。人工蜂コロニー（ABC）アルゴリズムを活用した最適化手法により、ノイズ環境下での初期探索のロバスト性を評価・改善するアプローチを提案。',
				en: 'A study on improving the accuracy of the Variational Quantum Eigensolver (VQE) in quantum computing. It proposes an approach that uses the Artificial Bee Colony (ABC) algorithm as the optimizer to evaluate and improve the robustness of the initial search under noise.'
			},
			tech: ['Python', 'Qiskit', 'Quantum Computing', 'VQE', 'ABC Algorithm'],
			kind: 'Talk',
			venue: {
				ja: '令和8年 電気学会 全国大会',
				en: 'The 2026 Annual Meeting of the Institute of Electrical Engineers of Japan'
			},
			link: 'https://www.iee.jp/blog/taikai2026/'
		}
	];
</script>

<section id="research" class="bg-surface py-14 md:py-20">
	<div class="mx-auto max-w-5xl px-5 md:px-8">
		<header class="mb-10 md:mb-14">
			<p class="mb-3 text-[11px] font-medium tracking-[0.2em] text-neutral-400 uppercase">
				Academic
			</p>
			<h2 class="text-3xl font-medium tracking-tight text-black md:text-5xl">Research</h2>
		</header>

		<ul class="divide-y divide-black/10 border-y border-black/10">
			{#each researches as item}
				<li class="py-8 md:py-12">
					<span class="font-mono text-[11px] tracking-tight text-neutral-400 uppercase">
						{item.kind}
					</span>

					<h3
						class="mt-4 text-xl leading-tight font-semibold tracking-tight text-black md:text-3xl"
					>
						{item.title[lang]}
					</h3>

					<p class="mt-3 text-sm text-neutral-600 md:text-base">
						{item.authors.map((name) => name[lang]).join(lang === 'en' ? ', ' : '、')}
					</p>

					<p class="mt-5 max-w-3xl text-sm leading-[1.8] text-neutral-600 md:text-base">
						{item.desc[lang]}
					</p>

					<div class="mt-6 flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-neutral-500 md:text-sm">
						{#each item.tech as t, i}
							<span>{t}</span>
							{#if i < item.tech.length - 1}
								<span class="text-neutral-300">·</span>
							{/if}
						{/each}
					</div>

					<p class="mt-4 text-xs text-neutral-500 md:text-sm">{item.funding[lang]}</p>

					{#if item.venue}
						<div class="mt-8">
							{#if item.link}
								<a
									href={item.link}
									target="_blank"
									rel="noopener noreferrer"
									class="group inline-flex items-center gap-2 text-sm font-medium text-black"
								>
									<span class="border-b border-black pb-0.5">{item.venue[lang]}</span>
									<ArrowUpRight
										size={14}
										class="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
									/>
								</a>
							{:else}
								<p class="text-sm font-medium text-black">{item.venue[lang]}</p>
							{/if}
						</div>
					{/if}
				</li>
			{/each}
		</ul>
	</div>
</section>
