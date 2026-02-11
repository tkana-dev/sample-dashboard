---
name: design-pattern-without-a11y
description: "Liquid Glass + Bento Grids デザインシステム。Apple の Liquid Glass にインスパイアされた半透明・屈折・動的なUIマテリアルと、不均等グリッドによるBento Gridsレイアウトを組み合わせたデザインスキル。SaaS、ダッシュボード、LP のデザインに使用。"
---

# Liquid Glass + Bento Grids デザインシステム

## 概要

Apple の Liquid Glass デザイン言語にインスパイアされた、Web 向けのデザインシステム。半透明マテリアル、光の屈折効果、動的なアニメーション、Bento Grids レイアウトを組み合わせて、モダンで没入感のあるUIを構築する。

## デザイン原則

1. **Glass First**: UIコントロールは半透明のガラスマテリアルで表現し、コンテンツの上に浮遊させる
2. **Content Behind Glass**: ガラスの背後にあるコンテンツが透けて見えることで、奥行きと階層を生む
3. **Bento Layout**: 不均等グリッドでカード群を配置し、情報の重要度を面積で表現する
4. **Fluid Motion**: 要素の出現・遷移にはスムーズなアニメーションを使う
5. **Concentricity**: 丸角、カプセル形状を統一的に使用し、柔らかい印象を与える

---

## カラーパレット

### CSS変数定義

```css
:root {
  /* 背景 */
  --bg-primary: oklch(0.15 0.02 260);        /* 深いダークブルー */
  --bg-secondary: oklch(0.20 0.03 260);      /* やや明るいダークブルー */
  --bg-gradient-start: oklch(0.12 0.04 280); /* 紫がかったダーク */
  --bg-gradient-end: oklch(0.18 0.02 240);   /* 青みのダーク */

  /* Glass マテリアル */
  --glass-bg: rgba(255, 255, 255, 0.08);
  --glass-bg-hover: rgba(255, 255, 255, 0.12);
  --glass-bg-active: rgba(255, 255, 255, 0.16);
  --glass-border: rgba(255, 255, 255, 0.15);
  --glass-shadow: rgba(0, 0, 0, 0.3);

  /* テキスト */
  --text-primary: rgba(255, 255, 255, 0.90);
  --text-secondary: rgba(255, 255, 255, 0.60);
  --text-tertiary: rgba(255, 255, 255, 0.40);

  /* アクセント */
  --accent-blue: oklch(0.70 0.15 240);
  --accent-purple: oklch(0.65 0.18 300);
  --accent-green: oklch(0.72 0.15 155);
  --accent-orange: oklch(0.75 0.15 60);
  --accent-red: oklch(0.65 0.20 25);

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
  --glass-bg: rgba(255, 255, 255, 0.50);
  --glass-bg-hover: rgba(255, 255, 255, 0.65);
  --glass-border: rgba(255, 255, 255, 0.40);
  --glass-shadow: rgba(0, 0, 0, 0.08);
  --text-primary: rgba(0, 0, 0, 0.85);
  --text-secondary: rgba(0, 0, 0, 0.55);
  --text-tertiary: rgba(0, 0, 0, 0.35);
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
```

### Glass バリエーション

```css
/* 薄い Glass（ナビバー、サイドバー用） */
.glass-thin {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(40px) saturate(1.8);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 0;
}

/* 厚い Glass（モーダル、重要カード用） */
.glass-thick {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(16px) saturate(1.3);
  border: 1px solid rgba(255, 255, 255, 0.20);
  border-radius: 24px;
  box-shadow:
    0 16px 48px rgba(0, 0, 0, 0.4),
    inset 0 2px 0 rgba(255, 255, 255, 0.15);
}

/* フロストGlass（カード内のセクション用） */
.glass-frost {
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 16px;
}
```

### Lensing エフェクト（ホバー時の光の屈折効果）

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

/* 大きいカード（2x2）は内部にサブグリッドやチャートを配置 */
.bento-card.bento-2x2 {
  padding: 32px;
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

---

## コンポーネントスタイル

### ボタン

```css
/* Primary: Glass + グラデーションアクセント */
.btn-primary {
  background: var(--gradient-accent);
  color: white;
  border: none;
  border-radius: 999px; /* カプセル形状 */
  padding: 12px 28px;
  font-weight: 600;
  font-size: 15px;
  transition: all 0.2s ease;
  box-shadow: 0 4px 16px rgba(100, 120, 255, 0.3);
}

.btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 24px rgba(100, 120, 255, 0.4);
}

/* Secondary: Glass スタイル */
.btn-secondary {
  composes: glass;
  color: var(--text-primary);
  border-radius: 999px;
  padding: 12px 28px;
  font-weight: 500;
  font-size: 15px;
}

/* Ghost: 最小限のスタイル */
.btn-ghost {
  background: transparent;
  color: var(--text-secondary);
  border: none;
  border-radius: 999px;
  padding: 8px 16px;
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
  border: 1px solid rgba(255, 255, 255, 0.10);
  border-radius: 14px;
  padding: 12px 16px;
  color: var(--text-primary);
  font-size: 15px;
  transition: all 0.2s ease;
}

.input-glass::placeholder {
  color: var(--text-tertiary);
}

.input-glass:focus {
  outline: none;
  border-color: var(--accent-blue);
  box-shadow: 0 0 0 3px rgba(100, 120, 255, 0.15);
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
  font-weight: 500;
  backdrop-filter: blur(8px);
}

.badge-success { background: rgba(80, 200, 120, 0.15); color: var(--accent-green); }
.badge-warning { background: rgba(255, 180, 50, 0.15); color: var(--accent-orange); }
.badge-danger  { background: rgba(255, 80, 80, 0.15);  color: var(--accent-red); }
.badge-info    { background: rgba(100, 140, 255, 0.15); color: var(--accent-blue); }
```

### テーブル

```css
.table-glass {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
}

.table-glass thead th {
  background: rgba(255, 255, 255, 0.04);
  color: var(--text-secondary);
  font-weight: 500;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 12px 16px;
  text-align: left;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.table-glass tbody tr {
  transition: background 0.15s ease;
}

.table-glass tbody tr:hover {
  background: rgba(255, 255, 255, 0.04);
}

.table-glass tbody td {
  padding: 14px 16px;
  color: var(--text-primary);
  font-size: 14px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.04);
}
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
}

.sidebar-nav-item:hover {
  background: rgba(255, 255, 255, 0.06);
  color: var(--text-primary);
}

.sidebar-nav-item.active {
  background: rgba(255, 255, 255, 0.10);
  color: var(--text-primary);
}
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

@keyframes glassReveal {
  from {
    opacity: 0;
    backdrop-filter: blur(0px);
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    backdrop-filter: blur(24px);
    transform: scale(1);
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
```

### ホバーエフェクト

```css
/* Glass shimmer（光の反射効果） */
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
```

---

## 背景

### ページ背景（グラデーション + ノイズ）

```css
body {
  background: var(--gradient-bg);
  min-height: 100vh;
}

/* 装飾的なグロー（LP用） */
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
