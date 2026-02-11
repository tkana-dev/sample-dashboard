import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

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
    <div className="min-h-screen">
      {/* Header - Glass Navigation */}
      <header className="nav-glass" role="banner">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link
            href="/"
            className="text-title text-gradient font-bold"
            aria-label="Sample Dashboard ホーム"
          >
            Sample Dashboard
          </Link>

          <nav aria-label="メインナビゲーション">
            <ul className="flex items-center gap-2" role="list">
              <li>
                <a href="#features" className="nav-item">
                  Features
                </a>
              </li>
              <li>
                <a href="#pricing" className="nav-item">
                  Pricing
                </a>
              </li>
              <li>
                <Link href="/login" className="nav-item">
                  Login
                </Link>
              </li>
            </ul>
          </nav>

          <Link href="/login">
            <Button className="btn-glass-primary">
              Get Started
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main id="main-content">
        {/* Hero Section */}
        <section
          className="container mx-auto px-4 py-24 text-center"
          aria-labelledby="hero-heading"
        >
          <h1
            id="hero-heading"
            className="text-display animate-fade-in-up"
            style={{ color: 'var(--text-primary)' }}
          >
            プロジェクト管理を、
            <br className="hidden sm:block" />
            <span className="text-gradient">もっとシンプルに。</span>
          </h1>
          <p
            className="mx-auto mt-6 max-w-2xl text-body-lg animate-fade-in-up stagger-1"
            style={{ color: 'var(--text-secondary)' }}
          >
            チームのタスク、進捗、コミュニケーションを一つの場所で管理。無料で始められます。
          </p>
          <div className="mt-10 flex items-center justify-center gap-4 animate-fade-in-up stagger-2">
            <Link href="/login">
              <Button className="btn-glass-primary" size="lg">
                無料で始める
              </Button>
            </Link>
            <Button className="btn-glass" size="lg">
              デモを見る
            </Button>
          </div>
        </section>

        {/* Decorative Separator */}
        <div
          className="container mx-auto px-4"
          role="presentation"
          aria-hidden="true"
        >
          <div className="h-px bg-gradient-to-r from-transparent via-[var(--glass-border-strong)] to-transparent" />
        </div>

        {/* Features Section - Bento Grid */}
        <section
          id="features"
          className="container mx-auto px-4 py-24"
          aria-labelledby="features-heading"
        >
          <h2
            id="features-heading"
            className="mb-12 text-center text-headline animate-fade-in-up"
            style={{ color: 'var(--text-primary)' }}
          >
            Features
          </h2>

          {/* Bento Grid Layout */}
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[minmax(140px,auto)]"
            role="list"
            aria-label="機能一覧"
          >
            {/* タスク管理 - 2x2 */}
            <article
              className="bento-item bento-2x2 animate-fade-in-up stagger-1"
              role="listitem"
            >
              <CardHeader className="p-0 pb-4">
                <CardTitle className="text-title" style={{ color: 'var(--text-primary)' }}>
                  {features[0].title}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <CardDescription className="text-body" style={{ color: 'var(--text-secondary)' }}>
                  {features[0].description}
                </CardDescription>
              </CardContent>
              {/* Decorative gradient overlay */}
              <div
                className="absolute bottom-0 right-0 w-32 h-32 rounded-full opacity-20"
                style={{
                  background: 'radial-gradient(circle, var(--accent-blue) 0%, transparent 70%)',
                  filter: 'blur(20px)'
                }}
                aria-hidden="true"
              />
            </article>

            {/* リアルタイムコラボレーション - 2x1 */}
            <article
              className="bento-item bento-2x1 animate-fade-in-up stagger-2"
              role="listitem"
            >
              <CardHeader className="p-0 pb-2">
                <CardTitle className="text-title" style={{ color: 'var(--text-primary)' }}>
                  {features[1].title}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <CardDescription className="text-body-sm" style={{ color: 'var(--text-secondary)' }}>
                  {features[1].description}
                </CardDescription>
              </CardContent>
            </article>

            {/* カスタムワークフロー - 1x1 */}
            <article
              className="bento-item animate-fade-in-up stagger-3"
              role="listitem"
            >
              <CardHeader className="p-0 pb-2">
                <CardTitle className="text-title" style={{ color: 'var(--text-primary)' }}>
                  {features[3].title}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <CardDescription className="text-body-sm" style={{ color: 'var(--text-secondary)' }}>
                  {features[3].description}
                </CardDescription>
              </CardContent>
            </article>

            {/* ガントチャート - 1x2 */}
            <article
              className="bento-item bento-1x2 animate-fade-in-up stagger-4"
              role="listitem"
            >
              <CardHeader className="p-0 pb-4">
                <CardTitle className="text-title" style={{ color: 'var(--text-primary)' }}>
                  {features[2].title}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <CardDescription className="text-body-sm" style={{ color: 'var(--text-secondary)' }}>
                  {features[2].description}
                </CardDescription>
              </CardContent>
              {/* Decorative gradient overlay */}
              <div
                className="absolute bottom-0 left-0 w-24 h-24 rounded-full opacity-15"
                style={{
                  background: 'radial-gradient(circle, var(--accent-purple) 0%, transparent 70%)',
                  filter: 'blur(15px)'
                }}
                aria-hidden="true"
              />
            </article>

            {/* レポート & 分析 - 1x1 */}
            <article
              className="bento-item animate-fade-in-up stagger-5"
              role="listitem"
            >
              <CardHeader className="p-0 pb-2">
                <CardTitle className="text-title" style={{ color: 'var(--text-primary)' }}>
                  {features[4].title}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <CardDescription className="text-body-sm" style={{ color: 'var(--text-secondary)' }}>
                  {features[4].description}
                </CardDescription>
              </CardContent>
            </article>

            {/* API連携 - 2x1 */}
            <article
              className="bento-item bento-2x1 animate-fade-in-up stagger-6"
              role="listitem"
            >
              <CardHeader className="p-0 pb-2">
                <CardTitle className="text-title" style={{ color: 'var(--text-primary)' }}>
                  {features[5].title}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <CardDescription className="text-body-sm" style={{ color: 'var(--text-secondary)' }}>
                  {features[5].description}
                </CardDescription>
              </CardContent>
            </article>
          </div>
        </section>

        {/* Decorative Separator */}
        <div
          className="container mx-auto px-4"
          role="presentation"
          aria-hidden="true"
        >
          <div className="h-px bg-gradient-to-r from-transparent via-[var(--glass-border-strong)] to-transparent" />
        </div>

        {/* Pricing Section */}
        <section
          id="pricing"
          className="container mx-auto px-4 py-24"
          aria-labelledby="pricing-heading"
        >
          <h2
            id="pricing-heading"
            className="mb-12 text-center text-headline animate-fade-in-up"
            style={{ color: 'var(--text-primary)' }}
          >
            Pricing
          </h2>

          <div
            className="grid gap-6 md:grid-cols-3"
            role="list"
            aria-label="料金プラン"
          >
            {pricingPlans.map((plan, index) => (
              <Card
                key={plan.name}
                className={`
                  card-glass card-glass-interactive relative overflow-hidden
                  animate-fade-in-up stagger-${index + 1}
                `}
                style={plan.recommended ? {
                  borderColor: 'var(--accent-blue)',
                  boxShadow: '0 0 30px rgba(100, 140, 255, 0.2), var(--shadow-glass)'
                } : undefined}
                role="listitem"
              >
                {plan.recommended && (
                  <div
                    className="absolute top-0 right-0 w-40 h-40 opacity-20"
                    style={{
                      background: 'radial-gradient(circle, var(--accent-blue) 0%, transparent 70%)',
                      filter: 'blur(40px)'
                    }}
                    aria-hidden="true"
                  />
                )}

                <CardHeader className="relative">
                  <div className="flex items-center justify-between">
                    <CardTitle
                      className="text-title"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {plan.name}
                    </CardTitle>
                    {plan.recommended && (
                      <Badge className="badge-info">
                        おすすめ
                      </Badge>
                    )}
                  </div>
                  <div className="mt-4">
                    <span
                      className="text-display text-gradient"
                      aria-label={`価格: ${plan.price}${plan.period}`}
                    >
                      {plan.price}
                    </span>
                    <span
                      className="text-body-sm"
                      style={{ color: 'var(--text-tertiary)' }}
                      aria-hidden="true"
                    >
                      {plan.period}
                    </span>
                  </div>
                  <CardDescription
                    className="text-body-sm mt-2"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {plan.description}
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <ul
                    className="space-y-3"
                    aria-label={`${plan.name}プランの機能`}
                  >
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-body-sm"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        <span
                          className="text-[var(--status-success)]"
                          aria-hidden="true"
                        >
                          ✓
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter>
                  <Button
                    className={`w-full ${plan.recommended ? 'btn-glass-primary' : 'btn-glass'}`}
                    aria-label={`${plan.name}プラン: ${plan.cta}`}
                  >
                    {plan.cta}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>
      </main>

      {/* Decorative Separator */}
      <div
        className="container mx-auto px-4"
        role="presentation"
        aria-hidden="true"
      >
        <div className="h-px bg-gradient-to-r from-transparent via-[var(--glass-border-strong)] to-transparent" />
      </div>

      {/* Footer */}
      <footer
        className="container mx-auto px-4 py-8"
        role="contentinfo"
      >
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p
            className="text-caption"
            style={{ color: 'var(--text-tertiary)' }}
          >
            © 2026 Sample Dashboard
          </p>
          <nav aria-label="フッターナビゲーション">
            <ul className="flex gap-6" role="list">
              <li>
                <Link
                  href="#"
                  className="text-caption hover:text-[var(--text-primary)] transition-colors"
                  style={{ color: 'var(--text-tertiary)' }}
                >
                  プライバシーポリシー
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-caption hover:text-[var(--text-primary)] transition-colors"
                  style={{ color: 'var(--text-tertiary)' }}
                >
                  利用規約
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-caption hover:text-[var(--text-primary)] transition-colors"
                  style={{ color: 'var(--text-tertiary)' }}
                >
                  お問い合わせ
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </footer>
    </div>
  );
}
