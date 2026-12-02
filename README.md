# taiyoyamada.com

[![CI](https://github.com/TaiyoYamada/portfolio/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/TaiyoYamada/portfolio/actions/workflows/ci.yml)

山田大陽の個人サイト https://taiyoyamada.com のソースです。自己紹介、経歴、研究、受賞、資格、News、Qiita の記事、お問い合わせのフォームを載せています。SvelteKit 2 / Svelte 5 / Tailwind CSS 4 で書き、全ページをビルドのときに HTML にして Vercel から配っています。データベースと CMS はありません。

## 仕組み

```mermaid
flowchart LR
  subgraph b[ビルド時]
    md["src/content/news/*.md"] --> news["src/lib/news.ts"]
    api["Qiita API v2"] --> qiita["src/lib/qiita.ts"]
    sections["sections/*.svelte の配列"]
    photo["写真"] --> img["enhanced-img"]
    news --> pre["prerender"]
    qiita --> pre
    sections --> pre
    img --> pre
    pre --> html["HTML"]
    pre --> sitemap["sitemap.xml"]
    pre --> rss["rss.xml"]
  end
  subgraph r[実行時]
    vercel["Vercel"] --> cf["Cloudflare"] --> browser["ブラウザ"]
    browser -->|お問い合わせの送信| w3f["Web3Forms"]
  end
  html --> vercel
  sitemap --> vercel
  rss --> vercel
```

## 設計の判断

### 全ページを prerender する

`src/routes/+layout.server.ts` の `export const prerender = true` で、全ページをビルドのときに HTML にしています。`sitemap.xml` と `rss.xml` は `+server.ts` で作っていて、レイアウトの prerender が効きません。そのため、それぞれのファイルにも `prerender = true` を書いています。

### News は Markdown のファイルで持つ

News は `src/content/news/` の Markdown で、`src/lib/news.ts` が `import.meta.glob` でビルドのときに読みます。拡張子を除いたファイル名が、そのまま `/news/` の後ろの URL になります。front matter は `title`、`date`、`category`、`link`、`image` の 5 つだけです。YAML のライブラリは足さず、`parseFrontmatter` で `key: value` の行を読んでいます。

### ブラウザに送るのは画面で使う欄だけ

トップと `/news` の News の一覧は、`+page.server.ts` の load から渡しています（[#22](https://github.com/TaiyoYamada/portfolio/pull/22)）。`+page.ts` で `$lib/news` を読むと、Markdown の原文と `marked` がブラウザの JS に入るためです。同じ理由で、コンポーネントが使うカテゴリの型と表示名は `src/lib/news-category.ts` に分けました。load の戻り値は HTML に埋め込まれるので、Qiita の応答も `src/lib/qiita.ts` で 4 つの欄（title、url、likes_count、tags の name）に詰め直します。

### title と description はページの load が返す

各ページの load が `title` と `description` を返し、`src/routes/+layout.svelte` がそれを `<head>` の title、description、OGP に出します。load で返さないトップは、サイト全体の値を使います。canonical と og:url は、`src/lib/site.ts` の `siteUrl` に pathname を足して作ります。prerender の間は `page.url.origin` が `http://sveltekit-prerender` になり、本番のドメインにならないためです。

### 写真はビルドのときに縮める

`@sveltejs/enhanced-img` で、News の写真から AVIF、WebP、JPEG の 240〜1440 幅を作ります（[#26](https://github.com/TaiyoYamada/portfolio/pull/26)）。写真は記事と同じ `src/content/news/` に置き、front matter の `image` にファイル名を書くだけです。`image` の名前を打ち間違えると、ビルドが止まります。写真が消えたまま本番に出ないようにするためです。og:image は、SNS が AVIF を読めないことがあるので、いちばん大きい JPEG にしています。

### フォントは自前で配る

Inter は `@fontsource-variable/inter` から読み、ビルドで `/_app/immutable/assets/` に置いています。Google Fonts への接続はありません。

### 英語版は About だけ

英語のページは `/en/about` だけで、`/about` と同じ部品を使います（[#24](https://github.com/TaiyoYamada/portfolio/pull/24)）。News まで訳すと、記事を足すたびに訳が要るためです。言語は URL で決め、`src/hooks.server.ts` が `langOf` の結果を `<html lang>` に出します。訳す文言は `{ ja, en }` の組（`Localized` 型）で持つので、片方を書き忘れると `npm run check` が落ちます。

### Qiita の記事はビルドのときに取る

Articles のページは、ビルドのときに `src/lib/qiita.ts` が Qiita API v2 を呼び、いいねの多い 3 本を HTML に入れます。トークンの `QIITA_API_TOKEN` はサーバー側のコード（`$env/dynamic/private`）でだけ読むので、ブラウザには出ません。API が失敗してもビルドは止めず、記事のない Articles を出します。新しい記事といいねの数は、次のデプロイまで反映されません。

### お問い合わせは Web3Forms に送る

フォームの内容は、ブラウザから Web3Forms の API に直接送ります。Web3Forms の Access Key は公開前提の鍵なので、`src/lib/components/sections/Contact.svelte` に直接書いています。前は環境変数から読んでいましたが、Vercel に入れ忘れてもビルドが通り、本番のフォームが送れないまま止まっていました（[#25](https://github.com/TaiyoYamada/portfolio/pull/25)）。送った内容は米国にある Web3Forms のサーバーを通るので、そのことを[プライバシーポリシー](https://taiyoyamada.com/privacy)に書いています。

### CI が見るもの

`.github/workflows/ci.yml` は、PR と `main` への push で lint、型、ビルドを確かめます（[#27](https://github.com/TaiyoYamada/portfolio/pull/27)）。Playwright は、sitemap.xml に載った全ページを幅 1280px と 375px で開き、表示、axe でのアクセシビリティ、サイト内のリンク切れを見ます。Lighthouse CI は、モバイルで 4 ページを 3 回ずつ測り、中央値が下限（Performance 90、Accessibility 90、Best Practices 95、SEO 95）を割ると落ちます。axe の `color-contrast` だけは、薄い灰色の文字がデザインの決めごとで、直すと色が変わるので外しています。

### 依存の更新

Dependabot が毎週、npm と GitHub Actions の新しい版を PR にします。公開から 7 日たっていない版は拾いません。Actions は、タグが後から付け替えられるので、コミットの SHA で固定しています。運用は [CONTRIBUTING.md の Dependabot の節](./CONTRIBUTING.md#dependabot)にあります。

## 測った数字

2026-12-02 に、本番（コミット `9815085`）を Lighthouse 13.6.0 のモバイルの既定で 3 回ずつ測り、項目ごとに中央値を取りました。トップは、Intro の幕（3.3 秒）が流れた状態の値です。

| ページ                         | Performance | Accessibility | Best Practices | SEO | LCP    | 転送量  |
| ------------------------------ | ----------- | ------------- | -------------- | --- | ------ | ------- |
| `/`                            | 94          | 95            | 100            | 100 | 2.2 秒 | 191.2KB |
| `/about`                       | 98          | 96            | 100            | 100 | 2.3 秒 | 238.4KB |
| `/news`                        | 100         | 95            | 100            | 100 | 1.2 秒 | 188.2KB |
| `/news/2026-03-16-ieej-taikai` | 98          | 93            | 100            | 100 | 2.2 秒 | 203.1KB |
| `/en/about`                    | 98          | 96            | 100            | 100 | 2.4 秒 | 237.5KB |

ビルドで出る HTML のページは 12 です。トップが最初に読む JS は gzip で 53.4KB、CSS は 10.7KB です。画像とフォントを軽くする前のトップの転送量は、[#26](https://github.com/TaiyoYamada/portfolio/pull/26) の PR で測った値で 11.8MB でした。

同じ条件で測るときは、`npm ci` のあとに次を 3 回流して中央値を取ります。トップの Performance は回によって揺れ、2026-12-02 に 12 回測ったときは 89〜99 でした。

```sh
npx lighthouse https://taiyoyamada.com/ --output=json --output-path=/tmp/lighthouse-top.json --chrome-flags="--headless=new"
```

## 構成

| 場所                                             | 中身                                                                         |
| ------------------------------------------------ | ---------------------------------------------------------------------------- |
| `src/content/`                                   | News の Markdown と写真、顔写真、ロゴ                                        |
| `src/lib/news.ts`                                | News の Markdown と写真を読み、一覧と記事のデータを作る                      |
| `src/lib/news-category.ts`                       | News のカテゴリの型と表示名                                                  |
| `src/lib/qiita.ts`                               | Qiita API v2 から記事を取る                                                  |
| `src/lib/site.ts`                                | サイトの URL、英語版のあるページ、`langOf`                                   |
| `src/lib/components/sections/`                   | ページの各節。経歴、受賞、資格、研究の配列もここに書く                       |
| `src/lib/components/layout/`                     | ヘッダとフッタ                                                               |
| `src/routes/`                                    | ページ。`en/about/` が英語の About                                           |
| `src/routes/+layout.svelte`                      | 全ページの `<head>`（title、description、OGP、canonical、hreflang、JSON-LD） |
| `src/hooks.server.ts`                            | `<html lang>` を出す                                                         |
| `src/routes/sitemap.xml/`、`src/routes/rss.xml/` | sitemap.xml と rss.xml                                                       |
| `static/`                                        | favicon、apple-touch-icon、OGP と JSON-LD の画像、robots.txt                 |
| `tests/`                                         | Playwright のテスト                                                          |
| `playwright.config.ts`                           | Playwright の設定（2 つの幅、動きを止める設定）                              |
| `lighthouserc.cjs`                               | Lighthouse CI が測るページと下限                                             |
| `.github/`                                       | CI、Dependabot、issue と PR のテンプレート                                   |

## 動かす

Node.js 22（22.19 以上）で動かします。

```sh
npm ci
npm run dev
```

環境変数がなくても動き、Articles に記事が出ないだけです。コマンドの一覧と決まりは [CONTRIBUTING.md](./CONTRIBUTING.md) にあります。表示の崩れやリンク切れは issue で、脆弱性は [SECURITY.md](./SECURITY.md) の手順で知らせてください。

## ライセンス

コードと内容で、ライセンスを分けています。

| 対象   | ライセンス                               | あてはまるもの                                                                                                                                                                                                      |
| ------ | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| コード | [MIT License](./LICENSE)                 | 下の「内容」を除く、すべてのファイル                                                                                                                                                                                |
| 内容   | [All Rights Reserved](./LICENSE-CONTENT) | `src/content/` の記事と写真、`static/` の画像、`src/` のファイルの中に書かれた山田大陽についての文章とデータ（自己紹介、経歴、研究、受賞、資格、連絡先、プライバシーポリシーの文面、ページの title と description） |

コードは、MIT License の条件で使えます。使うときは、文章、データ、画像を自分のものに置き換えてください。内容は、許可なく複製、改変、再配布できません。
