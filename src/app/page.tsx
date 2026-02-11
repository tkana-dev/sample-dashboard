import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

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
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="font-bold text-xl">Sample Dashboard</div>
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuLink className={navigationMenuTriggerStyle()} href="#features">
                  Features
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink className={navigationMenuTriggerStyle()} href="#pricing">
                  Pricing
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink className={navigationMenuTriggerStyle()} asChild>
                  <Link href="/login">Login</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
          <Link href="/login">
            <Button>Get Started</Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-24 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          プロジェクト管理を、もっとシンプルに。
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          チームのタスク、進捗、コミュニケーションを一つの場所で管理。無料で始められます。
        </p>
        <div className="mt-10 flex items-center justify-center gap-4">
          <Link href="/login">
            <Button size="lg">無料で始める</Button>
          </Link>
          <Button variant="outline" size="lg">デモを見る</Button>
        </div>
      </section>

      <Separator />

      {/* Features Section - Bento Grid */}
      <section id="features" className="container mx-auto px-4 py-24">
        <h2 className="mb-12 text-center text-3xl font-bold">Features</h2>
        {/*
          Layout (3 rows x 4 cols):
          Row 1: [タスク管理] [タスク管理] [コラボ    ] [コラボ    ]
          Row 2: [タスク管理] [タスク管理] [ガント    ] [ワークフロー]
          Row 3: [レポート  ] [API連携  ] [API連携   ] [ガント    ]

          But ガント needs to be 1x2, so adjusted:
          Row 1: [タスク管理] [タスク管理] [コラボ    ] [コラボ    ]
          Row 2: [タスク管理] [タスク管理] [ワークフロー] [ガント    ]
          Row 3: [レポート  ] [API連携  ] [API連携   ] [ガント    ]
        */}
        <div className="grid grid-cols-4 grid-rows-3 gap-4">
          {/* タスク管理 - 2x2 */}
          <Card className="col-span-2 row-span-2 flex min-h-[296px] flex-col">
            <CardHeader>
              <CardTitle>{features[0].title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-1">
              <CardDescription className="text-base">{features[0].description}</CardDescription>
            </CardContent>
          </Card>

          {/* リアルタイムコラボレーション - 2x1 */}
          <Card className="col-span-2 row-span-1 flex min-h-[140px] flex-col">
            <CardHeader className="pb-2">
              <CardTitle>{features[1].title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>{features[1].description}</CardDescription>
            </CardContent>
          </Card>

          {/* カスタムワークフロー - 1x1 */}
          <Card className="col-span-1 row-span-1 flex min-h-[140px] flex-col">
            <CardHeader className="pb-2">
              <CardTitle>{features[3].title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>{features[3].description}</CardDescription>
            </CardContent>
          </Card>

          {/* ガントチャート - 1x2 */}
          <Card className="col-span-1 row-span-2 flex min-h-[296px] flex-col">
            <CardHeader>
              <CardTitle>{features[2].title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-1">
              <CardDescription>{features[2].description}</CardDescription>
            </CardContent>
          </Card>

          {/* レポート & 分析 - 1x1 */}
          <Card className="col-span-1 row-span-1 flex min-h-[140px] flex-col">
            <CardHeader className="pb-2">
              <CardTitle>{features[4].title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>{features[4].description}</CardDescription>
            </CardContent>
          </Card>

          {/* API連携 - 2x1 */}
          <Card className="col-span-2 row-span-1 flex min-h-[140px] flex-col">
            <CardHeader className="pb-2">
              <CardTitle>{features[5].title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>{features[5].description}</CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator />

      {/* Pricing Section */}
      <section id="pricing" className="container mx-auto px-4 py-24">
        <h2 className="mb-12 text-center text-3xl font-bold">Pricing</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {pricingPlans.map((plan) => (
            <Card key={plan.name} className={plan.recommended ? "border-primary" : ""}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>{plan.name}</CardTitle>
                  {plan.recommended && <Badge>おすすめ</Badge>}
                </div>
                <div className="mt-4">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {plan.features.map((feature) => (
                    <li key={feature}>✓ {feature}</li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant={plan.recommended ? "default" : "outline"}>
                  {plan.cta}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      <Separator />

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-sm text-muted-foreground">
            © 2026 Sample Dashboard
          </p>
          <nav className="flex gap-4 text-sm text-muted-foreground">
            <Link href="#" className="hover:underline">プライバシーポリシー</Link>
            <Link href="#" className="hover:underline">利用規約</Link>
            <Link href="#" className="hover:underline">お問い合わせ</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
