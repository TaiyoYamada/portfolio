# CONTRIBUTING

このリポジトリは山田大陽の個人のポートフォリオサイト（https://taiyoyamada.com）です。表示の崩れやリンク切れを見つけたら、issue で教えてもらえると助かります。経歴や記事の中身は本人が書くので、中身の誤りに気づいたときも、PR ではなく issue で知らせてください。脆弱性は issue に書かず、[SECURITY.md](./SECURITY.md) の手順で知らせてください。

## 開発環境

CI と同じ Node.js 22（22.19 以上）を使います。依存は `package-lock.json` どおりに入れます。

```sh
npm ci
npm run dev
```

Articles のページは、ビルドのときに Qiita API から記事を取ってきます。手元で表示するには、`.env.example` を `.env` に写し、`QIITA_API_TOKEN=` の後ろに Qiita のアクセストークンを書きます。トークンがなくてもほかのページは動き、Articles に記事が出ないだけです。

```sh
cp .env.example .env
```

## コマンド

| コマンド             | 内容                                                                                                                                                           |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run dev`        | 開発サーバーを起動する                                                                                                                                         |
| `npm run lint`       | prettier で書式を、eslint でコードを確かめる                                                                                                                   |
| `npm run check`      | svelte-check で型を確かめる                                                                                                                                    |
| `npm run build`      | 本番用にビルドする                                                                                                                                             |
| `npm run format`     | prettier で書式をそろえる                                                                                                                                      |
| `npm test`           | ビルドして、Playwright で、sitemap.xml の全ページを PC（1280px）とスマホ（375px）の幅で開き、表示、アクセシビリティ（axe）、同じサイトへのリンク切れを確かめる |
| `npm run lighthouse` | ビルドして、Lighthouse でトップ、About、News、News の記事 1 本の点数が下限を割っていないかを確かめる                                                           |

`npm test` を初めて回す前に、`npx playwright install chromium` でブラウザを入れてください。

PR を出す前に `npm run lint` と `npm run check` を通してください。CI（`.github/workflows/ci.yml`）では、この2つと `npm run build` に加えて、`npm test` と `npm run lighthouse` も回します。落ちたときは、Actions の実行結果の artifact からレポートを見られます。

## 内容の置き場所

News は `src/content/news/` に Markdown を1つ置くと、一覧と個別ページに出ます。ファイル名は `2026-09-13-iosdc-japan-2026.md` のように日付から始めます。拡張子を除いたファイル名が、そのまま `/news/2026-09-13-iosdc-japan-2026` の URL になります。

```markdown
---
title: iOSDC Japan 2026に参加
date: 2026-09-13
category: note
link: ''
image: iOSDC2026.jpg
---

本文（Markdown）
```

`category` は `talk`、`award`、`release`、`media`、`note` のどれかです。ほかの値を書くと `note` として扱います。写真は記事と同じ `src/content/news/` に置き、`image` にファイル名を書きます。拡張子は小文字の `.jpg`、`.jpeg`、`.png`、`.webp` にします（大文字の `.JPG` だとビルドが止まります）。ビルドのときに縮めるので、元の写真を縮めずに置いてかまいません。`image` のファイル名を打ち間違えると、ビルドが止まります。

経歴、受賞、資格、研究は、`src/lib/components/sections/` の `Experience.svelte`、`Awards.svelte`、`Certifications.svelte`、`Research.svelte` の先頭にある配列に直接書いています。

About には英語版（`/en/about`）があり、日本語のページと同じ部品を使います。訳す欄は `{ ja: '…', en: '…' }` の組で書き、日付や技術名のように言語によらない欄は 1 回だけ書きます。どちらかを書き忘れると `npm run check` が落ちます。

```ts
title: { ja: 'SPAJAM 九州予選 2025・優秀賞', en: 'Excellence Award, SPAJAM 2025 Kyushu Qualifier' },
date: '2025.09.25',
```

英語版のページを増やすときは、`src/routes/en/` にフォルダを足し、`src/lib/site.ts` の `englishPaths` に日本語のページのパスを 1 行足します。hreflang と sitemap.xml は `englishPaths` から決まり、`<html lang>` は URL が `/en/` で始まるかで決まります。

## ブランチ

`main` から `feat/hero-remove-swarm` のようにブランチを切ります。名前は `type/英語の短い説明` の形で、type は次の節の表から選びます。

## コミットと PR のタイトル

コミットメッセージの 1 行目と PR のタイトルは、どちらも `type: 日本語の要約` の形で書きます。issue のタイトルも同じ形です。

```
feat: iOSDC Japan 2026 参加の記事を追加
fix: スマホで ABOUT ME バッジが見出しに重なるのを直す
```

- type は下の表の 6 つから 1 つ選び、小文字で書きます。`fix(news):` のような括弧は付けません。
- コロンは半角で、後ろに半角の空白を 1 つ入れます。
- 要約は日本語で、何をどうしたかを書きます。「〜を追加」「〜を直す」のように終え、句点は付けません。
- `Hero.svelte` や `Vercel` のようなファイル名と固有名詞は、元のつづりのまま書きます。
- 1 つのコミットには 1 つの変更だけを入れます。type が 2 つ要るときは、コミットを分けます。

### type の使い分け

| type       | 使うとき                                                                              |
| ---------- | ------------------------------------------------------------------------------------- |
| `feat`     | ページ、機能、内容を足す・変える。News の記事や経歴の追加もここに入ります             |
| `fix`      | 間違っていたものを直す。表示の崩れ、リンク切れ、誤字、内容の誤り                      |
| `refactor` | 見た目と動きを変えずに、コードを整理する                                              |
| `docs`     | README、CONTRIBUTING、SECURITY、LICENSE、issue と PR のテンプレートを変える           |
| `test`     | テストを足す・直す                                                                    |
| `chore`    | 依存の更新、CI（`.github/workflows/`）、Dependabot、prettier や eslint の設定を変える |

サイトを見る人から見て何かが変わるなら、`feat` か `fix` です。正しく出ていたものを変えるなら `feat`、間違っていたものを直すなら `fix` を選びます。何も変わらないなら、変えたファイルに合わせて `refactor`、`docs`、`test`、`chore` から選びます。

### 良い例と悪い例

良い例です。

```
feat: Research に NCSP'27 の発表予定を追加
fix: OGP 画像を今の画面のものに差し替える
refactor: News の日付の整形を news.ts にまとめる
docs: CONTRIBUTING にコミットの書き方を追加
chore: CI の Actions を SHA で固定
```

悪い例と、その直し方です。

| 悪い例                                  | 悪いところ                             | 直した例                                       |
| --------------------------------------- | -------------------------------------- | ---------------------------------------------- |
| `commit`                                | type も要約もない                      | `feat: About の紹介文を書き直す`               |
| `fix`                                   | 何を直したかが分からない               | `fix: News の日付が 1 日ずれるのを直す`        |
| `heroセクションを修正`                  | type がなく、どう直したかも分からない  | `fix: Hero の見出しがスマホで折り返すのを直す` |
| `Fix: update footer links`              | type が大文字で、要約が英語            | `fix: Footer の X のリンク先を直す`            |
| `feat：資格を追加`                      | コロンが全角で、どの資格かが分からない | `feat: GCI Advanced 修了を資格に追加`          |
| `feat: Hero を変えて News の記事も追加` | 2 つの変更が入っている                 | 2 つのコミットに分ける                         |

### 例外

Dependabot が作るコミットと PR は、要約が英語になります。`chore: bump vite from 7.3.1 to 8.0.0` や `chore: bump the npm-minor-patch group with 5 updates` のような題です。頭の `chore:` は `.github/dependabot.yml` で付けています。題は直さずに、そのままマージします。

PR をマージしたときに GitHub が作る `Merge pull request #5 from ...` のコミットも、そのままにします。

## PR

PR は `main` に向けて出し、本文はテンプレートに沿って書きます。当てはまらない見出しは消してかまいません。

- 「見てほしいところ」には、差分を読んでも分からないこと（迷った判断、選ばなかった案とその理由）を書きます。変えたファイルの一覧は書きません。
- 見た目が変わるときは、「画面の変化」に PC とスマホの前と後のスクリーンショットを貼ります。
- 「確かめたこと」のチェックは、CI が見ないもの（Vercel のプレビュー、スマホの幅での見た目、キーボード操作、title や OGP の中身）です。lint、型、ビルド、ページが開けること、横へのはみ出し、axe で見つかるアクセシビリティの違反、同じサイトへのリンク切れ、Lighthouse の点数は CI が見るので書きません。
- 「確かめていないこと」は、なければ「なし」と書きます。消しません。
- 「本番への影響と戻し方」には、壊れうるところと、戻すときに revert で済むかを書きます。`main` に入るとすぐ本番に出るためです。

CI と Vercel のプレビューが通ったら、マージコミットで `main` に入れます。`main` に入ると Vercel から本番に出ます。

PR で送ったコードは、このリポジトリのコードと同じ MIT License で公開されます。文章や写真のライセンスは [LICENSE-CONTENT](./LICENSE-CONTENT) に書いています。

## ラベル

issue のラベルはテンプレートが付けるので、自分で付ける必要はありません。

| ラベル         | 付く場面                                                                                                   |
| -------------- | ---------------------------------------------------------------------------------------------------------- |
| `bug`          | 「不具合の報告」で作った issue                                                                             |
| `enhancement`  | 「機能の追加・変更」で作った issue                                                                         |
| `content`      | 「内容の追加・修正」で作った issue                                                                         |
| `chore`        | 「整理・設定の作業」で作った issue                                                                         |
| `dependencies` | Dependabot が作った PR。npm の更新には `javascript`、GitHub Actions の更新には `github_actions` も付きます |

Dependabot のもの以外の PR には、ラベルを付けません。種類はタイトルの type で分かるためです。

## Dependabot

依存の更新は、Dependabot が PR にします。設定は `.github/dependabot.yml` にあります。

- 毎週月曜の 9:00（日本時間）に、npm のパッケージと GitHub Actions の新しい版を調べます。
- 公開から 7 日たっていない版は拾いません。公開の直後に見つかる不具合や、乗っ取られた版を避けるためです。
- npm の minor と patch の更新は、1 本の PR にまとまります。major の更新は、パッケージごとに 1 本ずつ出ます。
- GitHub Actions の更新は、1 本の PR にまとまります。
- `@types/node` の major の更新は出しません。CI で使う Node.js 22 に合わせているためです。

Dependabot の PR は、自動ではマージしません。CI が通ったことを見て、次のように確かめてからマージします。

- npm の minor と patch をまとめた PR は、Vercel のプレビューでトップ、About、News、Articles、Contact を開き、表示が崩れていないことを見ます。
- npm の major の PR は、PR の本文にあるリリースノートで、動きが変わるところを読みます。手元で `npm ci`、`npm run lint`、`npm run check`、`npm run build` を通し、`npm run dev` で画面も見ます。
- GitHub Actions の PR は、CI が通ったことを見ます。
- axe や Lighthouse の更新で新しい違反や点数の変化が出たら、サイトを直すか、`tests/site.spec.ts` の除外するルールや `lighthouserc.cjs` の下限を見直します。

入れない更新は、PR に `@dependabot ignore this major version` とコメントします。PR が閉じ、その major の版は出なくなります。
