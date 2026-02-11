import Link from "next/link";
import { Button } from "@/components/ui/button";

const features = [
  {
    title: "タスク管理",
    description: "直感的なドラッグ＆ドロップでタスクを整理。優先度、期限、担当者を一目で把握できます。",
    size: "large",
  },
  {
    title: "リアルタイムコラボレーション",
    description: "チームメンバーとリアルタイムで共同編集。コメントやメンションで即座にコミュニケーション。",
    size: "wide",
  },
  {
    title: "ガントチャート",
    description: "プロジェクトのタイムラインを視覚化。依存関係も簡単に設定できます。",
    size: "tall",
  },
  {
    title: "カスタムワークフロー",
    description: "チームに合わせたワークフローを自由に設計。",
    size: "normal",
  },
  {
    title: "レポート & 分析",
    description: "プロジェクトの進捗を詳細なレポートで分析。",
    size: "normal",
  },
  {
    title: "API連携",
    description: "Slack、GitHub、Jiraなど、お使いのツールとシームレスに連携。業務効率を最大化します。",
    size: "wide",
  },
];

const pricingPlans = [
  {
    name: "Free",
    price: "¥0",
    period: "/月",
    description: "個人や小規模チームに最適",
    features: ["最大3プロジェクト", "基本的なタスク管理", "5GBストレージ", "メールサポート"],
    cta: "無料で始める",
    recommended: false,
  },
  {
    name: "Pro",
    price: "¥1,980",
    period: "/月",
    description: "成長するチームのために",
    features: ["無制限のプロジェクト", "高度なレポート機能", "50GBストレージ", "優先サポート", "API アクセス"],
    cta: "Proを始める",
    recommended: true,
  },
  {
    name: "Enterprise",
    price: "お問い合わせ",
    period: "",
    description: "大規模組織向けカスタムプラン",
    features: ["すべてのPro機能", "無制限ストレージ", "専任サポート", "SSO / SAML対応", "カスタム契約"],
    cta: "お問い合わせ",
    recommended: false,
  },
];

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* 背景グロー */}
      <div className="bg-glow bg-glow-1" />
      <div className="bg-glow bg-glow-2" />

      {/* Header */}
      <header className="glass-thin sticky top-0 z-50">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="text-xl font-bold text-[var(--text-primary)]">Sample Dashboard</div>
          <nav className="hidden items-center gap-6 md:flex">
            <Link href="#features" className="btn-ghost text-sm">
              Features
            </Link>
            <Link href="#pricing" className="btn-ghost text-sm">
              Pricing
            </Link>
            <Link href="/login" className="btn-ghost text-sm">
              Login
            </Link>
          </nav>
          <Link href="/login">
            <Button className="btn-primary rounded-full px-6">Get Started</Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-24 text-center">
        <h1 className="text-hero animate-bento">
          プロジェクト管理を、<br />
          <span className="text-gradient">もっとシンプルに。</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-[var(--text-secondary)] animate-bento" style={{ animationDelay: '0.1s' }}>
          チームのタスク、進捗、コミュニケーションを一つの場所で管理。無料で始められます。
        </p>
        <div className="mt-10 flex items-center justify-center gap-4 animate-bento" style={{ animationDelay: '0.2s' }}>
          <Link href="/login">
            <Button className="btn-primary rounded-full px-8 py-3 text-base">無料で始める</Button>
          </Link>
          <Button className="btn-secondary rounded-full px-8 py-3 text-base">デモを見る</Button>
        </div>
      </section>

      {/* Separator */}
      <div className="container mx-auto px-4">
        <div className="h-px bg-[var(--glass-border)]" />
      </div>

      {/* Features Section - Bento Grid */}
      <section id="features" className="container mx-auto px-4 py-24">
        <h2 className="text-section mb-12 text-center">Features</h2>
        <div className="bento-grid">
          {/* タスク管理 - 2x2 */}
          <div className="bento-card bento-2x2 glass-shimmer animate-bento min-h-[296px]">
            <div>
              <h3 className="text-card-title mb-2">{features[0].title}</h3>
              <p className="text-[var(--text-secondary)]">{features[0].description}</p>
            </div>
            <div className="mt-4 flex items-end justify-end">
              <div className="glass-frost p-4 rounded-xl">
                <div className="flex gap-2">
                  <div className="h-8 w-8 rounded-lg bg-[var(--accent-blue)] opacity-60" />
                  <div className="h-8 w-8 rounded-lg bg-[var(--accent-purple)] opacity-60" />
                  <div className="h-8 w-8 rounded-lg bg-[var(--accent-green)] opacity-60" />
                </div>
              </div>
            </div>
          </div>

          {/* リアルタイムコラボレーション - 2x1 */}
          <div className="bento-card bento-2x1 glass-shimmer animate-bento min-h-[140px]">
            <h3 className="text-card-title mb-2">{features[1].title}</h3>
            <p className="text-sm text-[var(--text-secondary)]">{features[1].description}</p>
          </div>

          {/* カスタムワークフロー - 1x1 */}
          <div className="bento-card glass-shimmer animate-bento min-h-[140px]">
            <h3 className="text-card-title mb-2">{features[3].title}</h3>
            <p className="text-sm text-[var(--text-secondary)]">{features[3].description}</p>
          </div>

          {/* ガントチャート - 1x2 */}
          <div className="bento-card bento-1x2 glass-shimmer animate-bento min-h-[296px]">
            <div>
              <h3 className="text-card-title mb-2">{features[2].title}</h3>
              <p className="text-sm text-[var(--text-secondary)]">{features[2].description}</p>
            </div>
            <div className="mt-4 space-y-2">
              <div className="progress-bar-glass h-2">
                <div className="progress-bar-fill" style={{ width: '75%' }} />
              </div>
              <div className="progress-bar-glass h-2">
                <div className="progress-bar-fill" style={{ width: '45%' }} />
              </div>
              <div className="progress-bar-glass h-2">
                <div className="progress-bar-fill" style={{ width: '90%' }} />
              </div>
            </div>
          </div>

          {/* レポート & 分析 - 1x1 */}
          <div className="bento-card glass-shimmer animate-bento min-h-[140px]">
            <h3 className="text-card-title mb-2">{features[4].title}</h3>
            <p className="text-sm text-[var(--text-secondary)]">{features[4].description}</p>
          </div>

          {/* API連携 - 2x1 */}
          <div className="bento-card bento-2x1 glass-shimmer animate-bento min-h-[140px]">
            <h3 className="text-card-title mb-2">{features[5].title}</h3>
            <p className="text-sm text-[var(--text-secondary)]">{features[5].description}</p>
          </div>
        </div>
      </section>

      {/* Separator */}
      <div className="container mx-auto px-4">
        <div className="h-px bg-[var(--glass-border)]" />
      </div>

      {/* Pricing Section */}
      <section id="pricing" className="container mx-auto px-4 py-24">
        <h2 className="text-section mb-12 text-center">Pricing</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {pricingPlans.map((plan, index) => (
            <div
              key={plan.name}
              className={`bento-card glass-shimmer animate-bento ${plan.recommended ? 'border-2 border-[var(--accent-blue)]' : ''}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-card-title">{plan.name}</h3>
                  {plan.recommended && (
                    <span className="badge-glass badge-info">おすすめ</span>
                  )}
                </div>
                <div className="mb-4">
                  <span className="text-stat">{plan.price}</span>
                  <span className="text-[var(--text-secondary)]">{plan.period}</span>
                </div>
                <p className="text-sm text-[var(--text-secondary)] mb-6">{plan.description}</p>
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm">
                      <span className="text-[var(--accent-green)]">&#10003;</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6">
                <Button
                  className={`w-full rounded-full ${plan.recommended ? 'btn-primary' : 'btn-secondary'}`}
                >
                  {plan.cta}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Separator */}
      <div className="container mx-auto px-4">
        <div className="h-px bg-[var(--glass-border)]" />
      </div>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-sm text-[var(--text-tertiary)]">
            © 2026 Sample Dashboard
          </p>
          <nav className="flex gap-6 text-sm">
            <Link href="#" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
              プライバシーポリシー
            </Link>
            <Link href="#" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
              利用規約
            </Link>
            <Link href="#" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
              お問い合わせ
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
