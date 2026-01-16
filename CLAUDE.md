# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## コマンド

```bash
npm run dev      # 開発サーバー起動
npm run build    # 本番ビルド
npm run start    # 本番サーバー起動
npm run lint     # ESLint実行
```

## アーキテクチャ

Next.js 14 (App Router)、TypeScript、Tailwind CSS、Framer Motionで構築されたAIカスタマーサポートサービスのマーケティングサイトです。

### プロジェクト構成

- `app/` - Next.js App Routerのページ（各フォルダがルートに対応）
- `components/` - Reactコンポーネント
  - `layout/` - Header、Footer
  - `sections/` - ページセクション（Hero、Features、Benefits、CTA）
  - `ui/` - 再利用可能なUIコンポーネント（Card、SectionTitle、Button）
- `data/` - コンテンツ用の静的データファイル（pricing、cases、faq、blog）

### テーマ

`next-themes`でライト/ダークモード切替を実装。`ThemeProvider`がルートレイアウトでアプリ全体をラップし、デフォルトはダークモード。

### スタイリング

`globals.css`の主要なカスタムユーティリティ:
- `.glass` - グラスモーフィズム背景エフェクト（ライト/ダーク対応）
- `.gradient-text` - 紫-青-シアンのグラデーションテキスト
- `.glow-purple`, `.glow-blue` - ボックスシャドウのグローエフェクト
- `.section-padding`, `.container-custom` - レイアウトユーティリティ

`tailwind.config.ts`で定義されたカスタムTailwind拡張:
- カラー: `dark-600`〜`dark-900`（背景色）、`accent-purple`/`accent-blue`/`accent-cyan`（アクセント）
- アニメーション: `animate-float`、`animate-glow`
- グラデーション: `bg-hero-gradient`、`bg-card-gradient`

### パスエイリアス

`@/*` はプロジェクトルートにマッピング（`tsconfig.json`で設定）。

### クライアントコンポーネント

Framer MotionアニメーションやReact Hooksを使用するコンポーネントには `"use client"` ディレクティブが必要。
