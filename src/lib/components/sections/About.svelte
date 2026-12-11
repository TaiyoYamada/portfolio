<script lang="ts">
	import { ArrowUpRight } from '@lucide/svelte';
	import type { Lang, Localized } from '#lib/site.js';

	let { lang }: { lang: Lang } = $props();

	const caption: Localized = {
		ja: '— ヒッチハイク（福岡 - 東京）, 2025',
		en: '— Hitchhiking (Fukuoka - Tokyo), 2025'
	};

	const bio: Localized = {
		ja: '現在は大学で法律・経済・情報を横断的に学んでいます。研究室では、進化計算・群知能・量子アルゴリズムの研究に取り組むほか、Swift を中心としたアプリ開発も行っています。',
		en: 'I study law, economics, and information science at university. In my lab, I research evolutionary computation, swarm intelligence, and quantum algorithms, and I also build apps, mainly in Swift.'
	};

	const facts: { label: string; value: Localized }[] = [
		{
			label: 'University',
			value: {
				ja: '熊本県立大学 総合管理学部 飯村研究室 B3',
				en: 'Prefectural University of Kumamoto, Faculty of Administrative Studies, Iimura Lab, 3rd-year undergraduate'
			}
		},
		{
			label: 'Community',
			value: {
				ja: '日本量子コンピューティング協会 熊本支部',
				en: 'Japan Quantum Computing Association, Kumamoto Chapter'
			}
		}
	];
</script>

<section id="about" class="bg-white py-20 md:py-28">
	<div class="mx-auto max-w-5xl px-5 md:px-8">
		<!-- Header -->
		<header class="mb-14 flex items-end justify-between md:mb-20">
			<div>
				<p class="mb-3 text-[11px] font-medium tracking-[0.2em] text-neutral-400 uppercase">
					Profile
				</p>
				<h1 class="text-5xl font-medium tracking-tight text-black md:text-7xl">About</h1>
			</div>
			<a
				href={lang === 'en' ? '/about' : '/en/about'}
				class="group inline-flex items-center gap-1.5 text-sm font-medium text-neutral-500 transition-colors hover:text-black"
			>
				{lang === 'en' ? '日本語' : 'English'}
				<ArrowUpRight
					size={14}
					class="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
				/>
			</a>
		</header>

		<div class="grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,320px)_1fr] md:gap-16">
			<!-- Photo -->
			<div class="order-1 md:order-none">
				<div class="aspect-[4/5] w-full overflow-hidden rounded-2xl bg-neutral-100">
					<enhanced:img
						src="../../../content/me.jpg?w=320;640;960;1280"
						sizes="(min-width: 768px) 320px, calc(100vw - 40px)"
						alt="Taiyo Yamada"
						fetchpriority="high"
						class="h-full w-full object-cover"
					/>
				</div>
				<p class="mt-3 font-mono text-[11px] text-neutral-400">
					{caption[lang]}
				</p>
			</div>

			<!-- Content -->
			<div class="order-2 md:order-none md:pt-2">
				<h2 class="text-3xl leading-tight font-medium tracking-tight text-black md:text-4xl">
					{lang === 'en' ? 'Taiyo Yamada' : '山田 大陽'}
					<span class="block text-xl font-medium tracking-tight text-neutral-400 md:text-2xl">
						{lang === 'en' ? '山田 大陽' : 'Taiyo Yamada'}
					</span>
				</h2>

				<div class="mt-8 space-y-5 text-[15px] leading-[1.8] text-neutral-700 md:text-base">
					<p>{bio[lang]}</p>
				</div>

				<!-- Facts -->
				<dl class="mt-10 divide-y divide-black/10 border-y border-black/10">
					{#each facts as fact}
						<div class="grid grid-cols-[110px_1fr] gap-4 py-3.5 md:grid-cols-[140px_1fr]">
							<dt class="text-[11px] font-medium tracking-[0.15em] text-neutral-400 uppercase">
								{fact.label}
							</dt>
							<dd class="text-sm text-neutral-800 md:text-[15px]">{fact.value[lang]}</dd>
						</div>
					{/each}
				</dl>
			</div>
		</div>
	</div>
</section>
