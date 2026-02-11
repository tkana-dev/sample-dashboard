---
name: design-pattern-with-a11y
description: "アクセシブルな Liquid Glass + Bento Grids デザインシステム。Apple の Liquid Glass にインスパイアされたデザインを、デジタル庁『ウェブアクセシビリティ導入ガイドブック』および WCAG 2.2 AA に準拠する形で実装する。SaaS、ダッシュボード、LP のデザインに使用。"
---

# Liquid Glass + Bento Grids デザインシステム（アクセシビリティ対応版）

## 概要

Apple の Liquid Glass デザイン言語にインスパイアされた、Web 向けのデザインシステム。半透明マテリアル、光の屈折効果、動的なアニメーション、Bento Grids レイアウトを組み合わせて、モダンで没入感のあるUIを構築する。

**本スキルでは、デジタル庁「ウェブアクセシビリティ導入ガイドブック」（DS-671.2）および WCAG 2.2 AA に準拠するアクセシビリティ要件を組み込んでいる。**

### アクセシビリティ方針

- **準拠基準**: WCAG 2.2 レベル AA
- **参照規格**: JIS X 8341-3:2016（WCAG 2.0 一致規格）
- **参考文書**: デジタル庁「ウェブアクセシビリティ導入ガイドブック」（DS-671.2, 2025年10月16日版）

## デザイン原則

1. **Glass First**: UIコントロールは半透明のガラスマテリアルで表現し、コンテンツの上に浮遊させる
2. **Content Behind Glass**: ガラスの背後にあるコンテンツが透けて見えることで、奥行きと階層を生む
3. **Bento Layout**: 不均等グリッドでカード群を配置し、情報の重要度を面積で表現する
4. **Fluid Motion**: 要素の出現・遷移にはスムーズなアニメーションを使う
5. **Concentricity**: 丸角、カプセル形状を統一的に使用し、柔らかい印象を与える

### ★ アクセシビリティ原則（追加）

6. **Contrast Guaranteed**: Glass マテリアルの上のテキストは、最も薄い背景状態でもコントラスト比 4.5:1（通常テキスト）/ 3:1（大きいテキスト 24px以上太字、29px以上通常）を確保する（WCAG 1.4.3）
7. **Not Color Alone**: 色だけで情報を伝えない。色+形状（アイコン）+テキストの3重の手段で区別する（WCAG 1.4.1）
8. **Keyboard Navigable**: すべてのインタラクティブ要素にキーボードでアクセスでき、フォーカスインジケーターが常に視認できる（WCAG 2.1.1, 2.4.7）
9. **Semantic Structure**: 適切な HTML 要素を使い、スクリーンリーダーで読み上げた時に意味が通じる構造にする（WCAG 1.3.1, 1.3.2）
10. **Reduced Motion Respected**: `prefers-reduced-motion: reduce` の場合、アニメーションを無効化する（WCAG 2.3.3）

---

## カラーパレット

### CSS変数定義

```css
:root {
  /* 背景 */
  --bg-primary: oklch(0.15 0.02 260);
  --bg-secondary: oklch(0.20 0.03 260);
  --bg-gradient-start: oklch(0.12 0.04 280);
  --bg-gradient-end: oklch(0.18 0.02 240);

  /* Glass マテリアル
     ★ 不透明度を高めに設定し、テキストコントラストを確保する。
     ★ 背景が複雑な画像の場合でも、テキストの可読性を担保する。 */
  --glass-bg: rgba(255, 255, 255, 0.12);          /* ★ 0.08 → 0.12 に引き上げ */
  --glass-bg-hover: rgba(255, 255, 255, 0.16);
  --glass-bg-active: rgba(255, 255, 255, 0.20);
  --glass-border: rgba(255, 255, 255, 0.18);       /* ★ 0.15 → 0.18 に引き上げ */
  --glass-shadow: rgba(0, 0, 0, 0.3);

  /* テキスト
     ★ WCAG 1.4.3 コントラスト比 4.5:1 を確保するため、
     ★ primary は 0.95 以上、secondary は 0.75 以上に設定する。
     ★ ダーク背景上の白文字の場合、rgba(255,255,255,0.6) では
     ★ コントラスト比が不足する可能性がある。 */
  --text-primary: rgba(255, 255, 255, 0.95);       /* ★ 0.90 → 0.95 */
  --text-secondary: rgba(255, 255, 255, 0.75);     /* ★ 0.60 → 0.75 */
  --text-tertiary: rgba(255, 255, 255, 0.60);      /* ★ 0.40 → 0.60 */

  /* アクセント
     ★ 各色はダーク背景上で 4.5:1 のコントラスト比を確保する。
     ★ oklch の Lightness を 0.70 以上に設定。 */
  --accent-blue: oklch(0.75 0.13 240);             /* ★ 明度を上げた */
  --accent-purple: oklch(0.72 0.15 300);
  --accent-green: oklch(0.78 0.13 155);            /* ★ 明度を上げた */
  --accent-orange: oklch(0.80 0.13 60);            /* ★ 明度を上げた */
  --accent-red: oklch(0.72 0.18 25);               /* ★ 明度を上げた */

  /* ★ フォーカスリング専用色 */
  --focus-ring: oklch(0.80 0.18 240);
  --focus-ring-offset: 3px;

  /* グラデーション */
  --gradient-accent: linear-gradient(135deg, var(--accent-blue), var(--accent-purple));
  --gradient-bg: linear-gradient(160deg, var(--bg-gradient-start), var(--bg-gradient-end));
}
```

### ライトモード（LP用）

```css
[data-theme="light"] {
  --bg-primary: oklch(0.97 0.01 260);
  --bg-secondary: oklch(0.94 0.01 260);

  /* ★ ライトモードでは Glass の不透明度をさらに上げ、テキストの可読性を確保 */
  --glass-bg: rgba(255, 255, 255, 0.65);           /* ★ 0.50 → 0.65 */
  --glass-bg-hover: rgba(255, 255, 255, 0.75);
  --glass-border: rgba(255, 255, 255, 0.50);       /* ★ 0.40 → 0.50 */
  --glass-shadow: rgba(0, 0, 0, 0.08);

  --text-primary: rgba(0, 0, 0, 0.90);             /* ★ 0.85 → 0.90 */
  --text-secondary: rgba(0, 0, 0, 0.65);           /* ★ 0.55 → 0.65 */
  --text-tertiary: rgba(0, 0, 0, 0.50);            /* ★ 0.35 → 0.50 */

  --focus-ring: oklch(0.50 0.20 240);              /* ★ ライトモード用フォーカス色 */
}
```

### ★ Increased Contrast モード対応

```css
/* ★ prefers-contrast: more が有効な場合、
   ★ Glass 効果を大幅に不透明にし、ボーダーを強調する */
@media (prefers-contrast: more) {
  :root {
    --glass-bg: rgba(20, 20, 40, 0.90);
    --glass-border: rgba(255, 255, 255, 0.50);
    --text-primary: #ffffff;
    --text-secondary: rgba(255, 255, 255, 0.90);
    --text-tertiary: rgba(255, 255, 255, 0.80);
  }

  [data-theme="light"] {
    --glass-bg: rgba(255, 255, 255, 0.92);
    --glass-border: rgba(0, 0, 0, 0.30);
    --text-primary: #000000;
    --text-secondary: rgba(0, 0, 0, 0.85);
  }
}
```

---

## Glass マテリアル

### 基本 Glass クラス

```css
.glass {
  background: var(--glass-bg);
  backdrop-filter: blur(24px) saturate(1.5);
  -webkit-backdrop-filter: blur(24px) saturate(1.5);
  border: 1px solid var(--glass-border);
  border-radius: 20px;
  box-shadow:
    0 8px 32px var(--glass-shadow),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
}

.glass:hover {
  background: var(--glass-bg-hover);
  box-shadow:
    0 12px 40px var(--glass-shadow),
    inset 0 1px 0 rgba(255, 255, 255, 0.15);
}

/* ★ Reduced Transparency: ガラス効果をフロスト（不透明）にする */
@media (prefers-reduced-transparency: reduce) {
  .glass {
    background: var(--bg-secondary);
    backdrop-filter: none;
    border: 1px solid var(--glass-border);
  }
}
```

### Glass バリエーション

```css
/* 薄い Glass（ナビバー、サイドバー用） */
.glass-thin {
  background: rgba(255, 255, 255, 0.08);           /* ★ 0.05 → 0.08 */
  backdrop-filter: blur(40px) saturate(1.8);
  border: 1px solid rgba(255, 255, 255, 0.10);     /* ★ 0.08 → 0.10 */
  border-radius: 0;
}

/* 厚い Glass（モーダル、重要カード用） */
.glass-thick {
  background: rgba(255, 255, 255, 0.18);           /* ★ 0.15 → 0.18 */
  backdrop-filter: blur(16px) saturate(1.3);
  border: 1px solid rgba(255, 255, 255, 0.25);     /* ★ 0.20 → 0.25 */
  border-radius: 24px;
  box-shadow:
    0 16px 48px rgba(0, 0, 0, 0.4),
    inset 0 2px 0 rgba(255, 255, 255, 0.15);
}

/* フロストGlass（カード内のセクション用） */
.glass-frost {
  background: rgba(255, 255, 255, 0.06);           /* ★ 0.03 → 0.06 */
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.08);     /* ★ 0.06 → 0.08 */
  border-radius: 16px;
}

/* ★ 全 Glass バリエーション共通: Reduced Transparency 対応 */
@media (prefers-reduced-transparency: reduce) {
  .glass-thin,
  .glass-thick,
  .glass-frost {
    backdrop-filter: none;
    background: var(--bg-secondary);
  }
}
```

### Lensing エフェクト

```css
.glass-lens {
  position: relative;
  overflow: hidden;
}

.glass-lens::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(
    circle at var(--mouse-x, 50%) var(--mouse-y, 50%),
    rgba(255, 255, 255, 0.08) 0%,
    transparent 60%
  );
  pointer-events: none;
  transition: opacity 0.3s ease;
  opacity: 0;
}

.glass-lens:hover::before {
  opacity: 1;
}

/* ★ Reduced Motion: Lensing 効果を無効化 */
@media (prefers-reduced-motion: reduce) {
  .glass-lens::before {
    display: none;
  }
}
```

---

## Bento Grids レイアウト

### 基本グリッド

```css
.bento-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  padding: 16px;
}

/* カードサイズバリエーション */
.bento-2x2 { grid-column: span 2; grid-row: span 2; }
.bento-2x1 { grid-column: span 2; }
.bento-1x2 { grid-row: span 2; }
.bento-1x1 { /* デフォルト */ }

/* レスポンシブ */
@media (max-width: 768px) {
  .bento-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
  .bento-2x2 { grid-column: span 2; grid-row: span 2; }
  .bento-2x1 { grid-column: span 2; }
  .bento-1x2 { grid-column: span 1; grid-row: span 1; }
}

@media (max-width: 480px) {
  .bento-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }
  .bento-2x2,
  .bento-2x1,
  .bento-1x2 {
    grid-column: span 1;
    grid-row: span 1;
  }
}
```

### ★ Bento Grid のアクセシビリティ要件

```html
<!-- ★ DOM順序とビジュアル順序を一致させる（WCAG 1.3.2）
     ★ CSS の order プロパティでの並べ替えは禁止。
     ★ HTML のソース順序が、Tab キーによるフォーカス移動順序と一致すること。 -->
<section aria-label="機能紹介" class="bento-grid">
  <!-- ★ 各カードに role と aria-label を適切に設定 -->
  <article class="bento-card bento-2x2" aria-label="タスク管理">
    ...
  </article>
  <article class="bento-card bento-2x1" aria-label="リアルタイムコラボレーション">
    ...
  </article>
  <!-- 以下同様 -->
</section>
```

### Bento カードの装飾

```css
.bento-card {
  composes: glass;
  padding: 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.bento-card:hover {
  transform: translateY(-2px);
}

.bento-card.bento-2x2 {
  padding: 32px;
}

/* ★ Reduced Motion: hover アニメーションを無効化 */
@media (prefers-reduced-motion: reduce) {
  .bento-card {
    transition: none;
  }
  .bento-card:hover {
    transform: none;
  }
}
```

---

## タイポグラフィ

### フォント

```css
:root {
  --font-display: 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-body: 'SF Pro Text', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-mono: 'SF Mono', 'Fira Code', monospace;
}
```

### スケール

| 用途 | サイズ | ウェイト | 行間 |
|------|--------|---------|------|
| Hero 見出し | 64px / 4rem | 700 | 1.1 |
| セクション見出し | 40px / 2.5rem | 600 | 1.2 |
| カード見出し | 20px / 1.25rem | 600 | 1.3 |
| 本文 | 16px / 1rem | 400 | 1.6 |
| キャプション | 14px / 0.875rem | 400 | 1.5 |
| 統計数値 | 36px / 2.25rem | 700 | 1.0 |
| ラベル | 12px / 0.75rem | 500 | 1.4 |

**★ タイポグラフィのアクセシビリティ要件:**
- すべてのフォントサイズは `rem` 単位で指定し、ブラウザの文字サイズ設定に追従する（WCAG 1.4.4）
- 200% 拡大時にテキストが重なったり見切れないようにする
- `user-scalable=no` は絶対に使用しない
- 本文の最小フォントサイズは 16px（1rem）

---

## コンポーネントスタイル

### ★ フォーカスインジケーター（全コンポーネント共通）

```css
/* ★ WCAG 2.4.7: フォーカスの可視化
   ★ すべてのインタラクティブ要素に適用する共通フォーカススタイル。
   ★ Glass 背景上でも視認できるよう、明るい色 + offset を使用する。 */

:focus-visible {
  outline: 3px solid var(--focus-ring);
  outline-offset: var(--focus-ring-offset);
  border-radius: inherit;
}

/* ★ :focus（非キーボード）では outline を出さない */
:focus:not(:focus-visible) {
  outline: none;
}

/* ★ 高コントラストモードではさらに強調 */
@media (prefers-contrast: more) {
  :focus-visible {
    outline: 4px solid #ffffff;
    outline-offset: 4px;
    box-shadow: 0 0 0 2px #000000;
  }
}
```

### ボタン

```css
.btn-primary {
  background: var(--gradient-accent);
  color: white;
  border: none;
  border-radius: 999px;
  padding: 12px 28px;
  font-weight: 600;
  font-size: 15px;
  transition: all 0.2s ease;
  box-shadow: 0 4px 16px rgba(100, 120, 255, 0.3);
  /* ★ 最小タッチターゲットサイズ: 44x44px（WCAG 2.5.8 推奨）
     ★ min-height で確保する */
  min-height: 44px;
  cursor: pointer;
}

.btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 24px rgba(100, 120, 255, 0.4);
}

/* ★ Reduced Motion */
@media (prefers-reduced-motion: reduce) {
  .btn-primary:hover {
    transform: none;
  }
}

.btn-secondary {
  composes: glass;
  color: var(--text-primary);
  border-radius: 999px;
  padding: 12px 28px;
  font-weight: 500;
  font-size: 15px;
  min-height: 44px;                                 /* ★ 追加 */
  cursor: pointer;
}

.btn-ghost {
  background: transparent;
  color: var(--text-secondary);
  border: none;
  border-radius: 999px;
  padding: 8px 16px;
  min-height: 44px;                                 /* ★ 追加 */
  cursor: pointer;
}

.btn-ghost:hover {
  background: rgba(255, 255, 255, 0.06);
  color: var(--text-primary);
}
```

### 入力フィールド

```css
.input-glass {
  background: rgba(255, 255, 255, 0.06);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.15);     /* ★ 0.10 → 0.15 ボーダー視認性向上 */
  border-radius: 14px;
  padding: 12px 16px;
  color: var(--text-primary);
  font-size: 16px;                                  /* ★ 15px → 16px（iOS でズーム防止）*/
  transition: all 0.2s ease;
  min-height: 44px;                                 /* ★ タッチターゲット確保 */
}

.input-glass::placeholder {
  color: var(--text-tertiary);
}

.input-glass:focus-visible {
  outline: 3px solid var(--focus-ring);
  outline-offset: 2px;
  border-color: var(--accent-blue);
}

/* ★ ラベルは常に表示する。プレースホルダーをラベルの代わりにしない。
   ★ （WCAG 3.3.2: ラベル又は説明） */
.input-label {
  display: block;
  color: var(--text-secondary);
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 6px;
}

/* ★ エラー状態: 色だけでなくアイコンとテキストで伝える（WCAG 1.4.1, 3.3.1） */
.input-glass[aria-invalid="true"] {
  border-color: var(--accent-red);
  box-shadow: 0 0 0 1px var(--accent-red);
}

.input-error-message {
  display: flex;
  align-items: center;
  gap: 4px;
  color: var(--accent-red);
  font-size: 13px;
  margin-top: 4px;
}

/* ★ エラーアイコン（色だけに依存しない） */
.input-error-message::before {
  content: '⚠';
  font-size: 14px;
}
```

### バッジ

```css
.badge-glass {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;                                 /* ★ 500 → 600（可読性向上）*/
  backdrop-filter: blur(8px);
}

/* ★ 各バッジにはアイコンも併用し、色だけに依存しない
   ★ （WCAG 1.4.1: 色の使用） */
.badge-success {
  background: rgba(80, 200, 120, 0.20);             /* ★ 0.15 → 0.20 */
  color: var(--accent-green);
  border: 1px solid rgba(80, 200, 120, 0.30);       /* ★ ボーダー追加 */
}
.badge-warning {
  background: rgba(255, 180, 50, 0.20);
  color: var(--accent-orange);
  border: 1px solid rgba(255, 180, 50, 0.30);
}
.badge-danger {
  background: rgba(255, 80, 80, 0.20);
  color: var(--accent-red);
  border: 1px solid rgba(255, 80, 80, 0.30);
}
.badge-info {
  background: rgba(100, 140, 255, 0.20);
  color: var(--accent-blue);
  border: 1px solid rgba(100, 140, 255, 0.30);
}
```

### テーブル

```css
.table-glass {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
}

.table-glass thead th {
  background: rgba(255, 255, 255, 0.06);            /* ★ 0.04 → 0.06 */
  color: var(--text-secondary);
  font-weight: 600;                                 /* ★ 500 → 600 */
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 12px 16px;
  text-align: left;
  border-bottom: 1px solid rgba(255, 255, 255, 0.10); /* ★ 0.06 → 0.10 */
  /* ★ scope 属性を HTML 側で必ず指定する */
}

.table-glass tbody tr {
  transition: background 0.15s ease;
}

.table-glass tbody tr:hover {
  background: rgba(255, 255, 255, 0.06);            /* ★ 0.04 → 0.06 */
}

.table-glass tbody td {
  padding: 14px 16px;
  color: var(--text-primary);
  font-size: 14px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06); /* ★ 0.04 → 0.06 */
}
```

**★ テーブルの HTML 構造要件:**
```html
<!-- ★ caption でテーブルの目的を示す（WCAG 1.3.1）
     ★ scope 属性で見出しセルの関連を明示する -->
<table class="table-glass">
  <caption class="sr-only">プロジェクトのタスク一覧</caption>
  <thead>
    <tr>
      <th scope="col">タスク名</th>
      <th scope="col">担当者</th>
      <th scope="col">ステータス</th>
      <th scope="col">期限</th>
      <th scope="col">優先度</th>
    </tr>
  </thead>
  <tbody>
    <!-- ★ ステータスのバッジはアイコン + テキストで表現 -->
    <tr>
      <td>UIデザイン</td>
      <td>田中太郎</td>
      <td><span class="badge-success">✓ 完了</span></td>
      <td><time datetime="2026-02-15">2/15</time></td>
      <td>高</td>
    </tr>
  </tbody>
</table>
```

### ナビゲーション（サイドバー）

```css
.sidebar-glass {
  composes: glass-thin;
  width: 260px;
  height: 100vh;
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  position: fixed;
  left: 0;
  top: 0;
}

.sidebar-nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  border-radius: 12px;
  color: var(--text-secondary);
  font-size: 14px;
  font-weight: 500;
  transition: all 0.15s ease;
  cursor: pointer;
  min-height: 44px;                                 /* ★ タッチターゲット確保 */
}

.sidebar-nav-item:hover {
  background: rgba(255, 255, 255, 0.06);
  color: var(--text-primary);
}

/* ★ 現在位置の表示: 色 + 背景 + aria-current で3重に伝える（WCAG 2.4.8, 1.4.1） */
.sidebar-nav-item[aria-current="page"] {
  background: rgba(255, 255, 255, 0.12);            /* ★ 0.10 → 0.12 */
  color: var(--text-primary);
  font-weight: 600;
  border-left: 3px solid var(--accent-blue);         /* ★ 追加: 視覚的手がかり */
}
```

**★ サイドバーの HTML 構造要件:**
```html
<!-- ★ nav ランドマーク + aria-label で領域を識別（WCAG 1.3.1） -->
<nav aria-label="メインナビゲーション" class="sidebar-glass">
  <a href="/" class="sidebar-logo" aria-label="Sample Dashboard ホーム">
    Sample Dashboard
  </a>
  <ul role="list">
    <li>
      <a href="/dashboard" class="sidebar-nav-item" aria-current="page">
        <svg aria-hidden="true"><!-- アイコン --></svg>
        ダッシュボード
      </a>
    </li>
    <!-- ★ アイコンは aria-hidden="true" にし、テキストラベルを必ず併記 -->
  </ul>
</nav>
```

---

## アニメーション

### 出現アニメーション

```css
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Bento カードのスタガード出現 */
.bento-card {
  animation: fadeInUp 0.6s ease both;
}

.bento-card:nth-child(1) { animation-delay: 0.0s; }
.bento-card:nth-child(2) { animation-delay: 0.1s; }
.bento-card:nth-child(3) { animation-delay: 0.2s; }
.bento-card:nth-child(4) { animation-delay: 0.3s; }
.bento-card:nth-child(5) { animation-delay: 0.4s; }
.bento-card:nth-child(6) { animation-delay: 0.5s; }

/* ★ WCAG 2.3.3 / prefers-reduced-motion:
   ★ アニメーションを完全に無効化する */
@media (prefers-reduced-motion: reduce) {
  .bento-card {
    animation: none;
    opacity: 1;
    transform: none;
  }
}
```

### ホバーエフェクト

```css
@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

.glass-shimmer:hover::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.05),
    transparent
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s ease infinite;
  border-radius: inherit;
  pointer-events: none;
}

/* ★ Reduced Motion */
@media (prefers-reduced-motion: reduce) {
  .glass-shimmer:hover::after {
    display: none;
  }
}
```

---

## 背景

### ページ背景

```css
body {
  background: var(--gradient-bg);
  min-height: 100vh;
}

.bg-glow {
  position: fixed;
  width: 600px;
  height: 600px;
  border-radius: 50%;
  filter: blur(120px);
  opacity: 0.15;
  pointer-events: none;
}

.bg-glow-1 {
  top: -200px;
  right: -100px;
  background: var(--accent-blue);
}

.bg-glow-2 {
  bottom: -200px;
  left: -100px;
  background: var(--accent-purple);
}

/* ★ Reduced Motion: glow の subtle な動きがある場合は停止 */
@media (prefers-reduced-motion: reduce) {
  .bg-glow {
    animation: none;
  }
}
```

---

## ★ セマンティック HTML 要件

### ページ構造

```html
<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <!-- ★ user-scalable=no は絶対に使わない（WCAG 1.4.4） -->
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <!-- ★ ページタイトルは「ページ名 | サービス名」形式（WCAG 2.4.2） -->
  <title>ダッシュボード | Sample Dashboard</title>
</head>
<body>
  <!-- ★ スキップリンク（WCAG 2.4.1） -->
  <a href="#main-content" class="skip-link">メインコンテンツへスキップ</a>

  <header><!-- ヘッダー --></header>
  <nav aria-label="メインナビゲーション"><!-- ナビ --></nav>
  <main id="main-content"><!-- メインコンテンツ --></main>
  <footer><!-- フッター --></footer>
</body>
</html>
```

### ★ スキップリンクのスタイル

```css
.skip-link {
  position: absolute;
  top: -100%;
  left: 16px;
  z-index: 9999;
  padding: 12px 24px;
  background: var(--accent-blue);
  color: white;
  font-weight: 600;
  border-radius: 0 0 12px 12px;
  text-decoration: none;
  transition: top 0.2s ease;
}

.skip-link:focus {
  top: 0;
}
```

### ★ スクリーンリーダー専用テキスト

```css
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}
```

---

## 実装ルール

1. すべてのカード・パネルは Glass マテリアルを使用する
2. ボタンはカプセル形状（border-radius: 999px）を基本とする
3. Bento Grid 配置では、最も重要な情報を最大のカード（2x2）に配置する
4. 背景にはグラデーション + 装飾的なグロー要素を配置する
5. テキスト色は rgba で透明度を持たせ、階層を表現する
6. ホバー時には transform + box-shadow の変化を加える
7. ページ読み込み時は staggered animation で要素を順に表示する
8. ダークテーマをデフォルトとし、LP のみライトテーマも対応する

### ★ アクセシビリティ実装ルール（追加）

9. **コントラスト検証必須**: Glass 背景上のテキストは、実装後にブラウザの DevTools または axe DevTools でコントラスト比を計測する。4.5:1 未満の箇所は Glass の不透明度を上げるか、テキストに text-shadow を追加する
10. **フォーカスリング必須**: すべての `<a>`, `<button>`, `<input>`, `<select>`, `<textarea>` に `:focus-visible` スタイルを適用する。Glass 背景に溶け込まない明るい色を使用する
11. **色だけで情報を伝えない**: ステータスバッジ、エラー表示、必須項目は必ずアイコンまたはテキストを併用する。「*」記号は使用せず「必須」テキストを使う
12. **ラベル必須**: 入力フィールドには `<label>` を常時表示する。プレースホルダーをラベルの代わりにしない
13. **DOM順序 = 視覚順序**: Bento Grid の CSS `order` で並び替えない。HTML のソース順がタブ移動順序と一致すること
14. **見出し階層の遵守**: h1 → h2 → h3 と順に使い、レベルを飛ばさない
15. **ランドマーク設定**: `<header>`, `<nav>`, `<main>`, `<footer>` を使用し、`<nav>` には `aria-label` を付ける
16. **スキップリンク設置**: ページ先頭に「メインコンテンツへスキップ」リンクを配置する
17. **Reduced Motion 対応**: `prefers-reduced-motion: reduce` でアニメーションを無効化する
18. **Reduced Transparency 対応**: `prefers-reduced-transparency: reduce` で Glass 効果をフロスト（不透明）に変更する
19. **Increased Contrast 対応**: `prefers-contrast: more` で Glass を不透明にし、ボーダーとテキストのコントラストを強化する
20. **最小タッチターゲット**: すべてのインタラクティブ要素は 44x44px 以上のタッチターゲットを確保する
