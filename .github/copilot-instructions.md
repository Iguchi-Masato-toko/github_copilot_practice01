このリポジトリでは Next.js + TypeScript で「最新ニュースをお届けするページ」を作成する。

- 目的: 最新ニュース一覧と主要記事の表示を中心に、見やすさと速度を優先する。
- 技術: Next.js (App Router), TypeScript, React Server Components を基本とする。
  tailwind.css は使用しない。スタイルは CSS Modules を使用する。
- データ: 外部 API は使用しない。`src/lib/mock.ts` に定義した仮想ニュースデータを使用する。
  カテゴリは「社会・経済・科学・AI」の4種。各カテゴリ 5件、合計 20件程度を用意する。
- データ取得: Server Component 内で mock データを同期的に読み込む。fetch / 環境変数は不要。
- UI/UX: モバイル対応、読みやすいタイポグラフィ、アクセシビリティ (見出し構造・ARIA) を確保する。
- 実装方針: 余計な依存を増やさず、簡潔で保守しやすい構成を維持する。
