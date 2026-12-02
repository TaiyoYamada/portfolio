import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
	testDir: 'tests',
	timeout: 60_000,
	forbidOnly: !!process.env.CI,
	workers: process.env.CI ? 1 : undefined,
	reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
	use: {
		baseURL: 'http://localhost:4173',
		// Intro の幕と Hero・Footer の動きを止めて、すぐに測れるようにする
		reducedMotion: 'reduce',
		trace: 'retain-on-failure'
	},
	projects: [
		{ name: 'pc', use: { ...devices['Desktop Chrome'] } },
		{ name: 'mobile', use: { ...devices['Desktop Chrome'], viewport: { width: 375, height: 812 } } }
	],
	webServer: {
		command: 'npm run build && npm run preview',
		url: 'http://localhost:4173',
		// CI のビルドは画像の変換で 1 分近くかかり、既定の 60 秒では間に合わないことがある
		timeout: 180_000
	}
});
