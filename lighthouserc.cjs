module.exports = {
	ci: {
		collect: {
			startServerCommand: 'npm run preview',
			// vite preview は起動すると「Local:   http://localhost:4173/」と出す。CI では色の制御文字が Local と : の間に入るので、Local だけで見る
			startServerReadyPattern: 'Local',
			url: [
				'http://localhost:4173/',
				'http://localhost:4173/about',
				'http://localhost:4173/news',
				'http://localhost:4173/news/2026-03-16-ieej-taikai'
			],
			numberOfRuns: 3
		},
		// 下限は 3 回の中央値から決めたので、判定も中央値で行う（既定の optimistic は 3 回の最良値で判定する）
		assert: {
			assertions: {
				// 2026-12 の手元の実測（4 ページの中央値の最小）98 から 5 点引き、5 点刻みに切り下げた
				'categories:performance': ['error', { minScore: 0.9, aggregationMethod: 'median' }],
				// 実測の最小は /news/2026-03-16-ieej-taikai の 93（薄い灰色の文字のコントラスト）で、5 点刻みに切り下げた
				'categories:accessibility': ['error', { minScore: 0.9, aggregationMethod: 'median' }],
				// 実測は 4 ページとも 100
				'categories:best-practices': ['error', { minScore: 0.95, aggregationMethod: 'median' }],
				// 実測は 4 ページとも 100
				'categories:seo': ['error', { minScore: 0.95, aggregationMethod: 'median' }]
			}
		},
		upload: {
			target: 'filesystem',
			// . で始まるフォルダは upload-artifact が既定で上げないので、別の名前にする
			outputDir: 'lighthouse-report'
		}
	}
};
