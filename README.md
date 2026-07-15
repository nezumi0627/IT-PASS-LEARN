# IT PASS LEARN

ITパスポートを本気で取りにいくための頻出対策PWAです。

モットーは「バカでも覚えられる」。2024/2025年度の公開問題で目立つ論点と、最新シラバスで狙われやすい用語を、短い言葉で覚えられるようにしています。

## できること

- 重要テーマを優先度順に確認
- 暗記カードで一言暗記
- 自作演習で理解チェック
- 7日間ロードマップで学習順を固定
- PWAとしてスマホのホーム画面に追加
- GitHub Pagesで公開

## 根拠にした公式情報

- IPA 令和7年度 ITパスポート公開問題
- IPA 令和6年度 ITパスポート公開問題
- IPA ITパスポート試験内容・出題範囲
- IPA ITパスポート試験シラバス Ver.6.5

公開問題はCBTで実際に出題された問題から公開されたものです。同じ問題の丸暗記ではなく、再出題されやすい論点を覚えるためのアプリとして作っています。

## 開発

```bash
npm install
npm run dev
```

## ビルド

```bash
npm run build
```

## GitHub Pages公開

1. GitHubで `IT-PASS-LEARN` というリポジトリを作る
2. このプロジェクトを `main` ブランチでpushする
3. GitHubの `Settings > Pages` で `GitHub Actions` を選ぶ
4. Actionsの `Deploy to GitHub Pages` が完了すると公開される

公開URLの想定:

```text
https://<GitHubユーザー名>.github.io/IT-PASS-LEARN/
```
