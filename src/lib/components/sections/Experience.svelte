<script lang="ts">
	import type { Lang, Localized } from '#lib/site.js';

	let { lang }: { lang: Lang } = $props();

	const experiences: {
		company: Localized;
		period: string;
		role: Localized;
		details: Localized[];
		growth?: Localized;
	}[] = [
		{
			company: { ja: '株式会社もみじAI', en: 'Momiji AI Inc.' },
			period: '2026.10 — Present',
			role: { ja: 'AI Engineer', en: 'AI Engineer' },
			details: []
		},
		{
			company: { ja: '熊本版未踏的プロジェクト IPPO', en: 'IPPO (Kumamoto MITOU-style Project)' },
			period: '2026.08 — Present',
			role: { ja: '2026年度 採択クリエータ', en: 'Selected Creator, FY2026' },
			details: [
				{
					ja: '経済産業省「地方版未踏的プロジェクト（AKATSUKIプロジェクト）」の補助を受けて熊日デジタルが運営する若手IT人材育成事業に採択',
					en: "Selected for a young IT talent program run by Kumanichi Digital, supported by the Ministry of Economy, Trade and Industry's regional MITOU-style project (AKATSUKI Project)"
				},
				{
					ja: 'テーマ「心のそろばんを実現する、物理とデジタルを融合したフィジタルラーニングアプリケーションの開発」',
					en: 'Theme: A "phygital" learning app that combines physical and digital tools to help learners master mental abacus calculation'
				}
			]
		},
		{
			company: { ja: '株式会社松尾研究所', en: 'Matsuo Institute, Inc.' },
			period: '2026.02 — 2026.08',
			role: { ja: 'AI Engineer (Intern)', en: 'AI Engineer (Intern)' },
			details: [
				{
					ja: '業務内容は秘密保持契約（NDA）により非公開',
					en: 'Details of the work are confidential under an NDA'
				},
				{
					ja: 'プロジェクトの計画から実装・報告まで、裁量を持って主体的に推進',
					en: 'Drove projects on my own initiative, from planning through implementation to reporting'
				}
			],
			growth: {
				ja: '大きな裁量のもとで自ら課題を設定し、プロジェクトを前に進める推進力が身についた。',
				en: 'Learned to define problems myself and keep projects moving with a high degree of autonomy.'
			}
		},
		{
			company: { ja: '株式会社ゆめみ', en: 'YUMEMI Inc.' },
			period: '2025.10 — 2025.11',
			role: { ja: 'iOS Engineer (Intern)', en: 'iOS Engineer (Intern)' },
			details: [
				{ ja: 'SwiftUIを用いた研修アプリの開発', en: 'Built a training app with SwiftUI' },
				{
					ja: 'テスタブルな設計とアーキテクチャ設計の基礎理解',
					en: 'Learned the basics of testable design and app architecture'
				}
			],
			growth: {
				ja: 'iOSアプリ開発の設計力が向上し、アーキテクチャと品質の重要性を理解。',
				en: 'Improved my software design skills for iOS apps and came to understand why architecture and quality matter.'
			}
		},
		{
			company: { ja: 'ソーイ株式会社', en: 'sewii Inc.' },
			period: '2025.02 — 2025.12',
			role: { ja: 'Web / Mobile Engineer (Intern)', en: 'Web / Mobile Engineer (Intern)' },
			details: [
				{
					ja: 'Laravel・Vue.js・Flutter を用いた業務システムの開発',
					en: 'Developed business systems with Laravel, Vue.js, and Flutter'
				},
				{
					ja: 'フロントエンドの UI 実装やバックエンド API 設計・実装',
					en: 'Implemented front-end UIs and designed and built back-end APIs'
				},
				{
					ja: 'バッチ処理の作成、既存コードの改善・デバッグ対応',
					en: 'Wrote batch jobs and improved and debugged existing code'
				},
				{
					ja: 'API ドキュメント作成やテストなど開発フロー全体を担当',
					en: 'Handled the whole development flow, including API documentation and testing'
				}
			],
			growth: {
				ja: 'フルスタック的な視点を獲得。業務開発ならではのタスク管理・仕様理解・チーム開発の基礎が身についた。',
				en: 'Gained a full-stack view and learned the basics of task management, reading specifications, and team development in business software.'
			}
		}
	];
</script>

<section id="experience" class="bg-white py-14 md:py-20">
	<div class="mx-auto max-w-5xl px-5 md:px-8">
		<header class="mb-10 md:mb-14">
			<p class="mb-3 text-[11px] font-medium tracking-[0.2em] text-neutral-400 uppercase">Work</p>
			<h2 class="text-3xl font-medium tracking-tight text-black md:text-5xl">Experience</h2>
		</header>

		<ol class="divide-y divide-black/10 border-y border-black/10">
			{#each experiences as exp}
				<li class="grid grid-cols-1 gap-4 py-8 md:grid-cols-[180px_1fr] md:gap-10 md:py-12">
					<div>
						<p class="font-mono text-[11px] text-neutral-500 md:text-xs">{exp.period}</p>
					</div>
					<div>
						<h2 class="text-xl leading-tight font-semibold tracking-tight text-black md:text-2xl">
							{exp.company[lang]}
						</h2>
						<p class="mt-1 text-sm text-neutral-500 md:text-[15px]">{exp.role[lang]}</p>

						{#if exp.details.length > 0}
							<ul class="mt-5 space-y-2 text-sm leading-relaxed text-neutral-600 md:text-[15px]">
								{#each exp.details as d}
									<li class="flex gap-3">
										<span class="mt-[0.65em] h-px w-3 shrink-0 bg-neutral-300"></span>
										<span>{d[lang]}</span>
									</li>
								{/each}
							</ul>
						{/if}

						{#if exp.growth}
							<p
								class="mt-5 border-l border-black/20 pl-4 text-sm leading-relaxed text-neutral-500 md:text-[15px]"
							>
								{exp.growth[lang]}
							</p>
						{/if}
					</div>
				</li>
			{/each}
		</ol>
	</div>
</section>
