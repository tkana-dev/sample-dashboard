"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

const stats = [
  { label: "進行中のプロジェクト", value: "12", variant: "default" as const },
  { label: "完了タスク", value: "84", variant: "default" as const },
  { label: "チームメンバー", value: "8", variant: "default" as const },
  { label: "期限超過タスク", value: "3", variant: "destructive" as const },
];

const activities = [
  { user: "田中", action: "タスクを完了しました", task: "デザインレビュー", time: "5分前" },
  { user: "佐藤", action: "コメントを追加しました", task: "API実装", time: "15分前" },
  { user: "鈴木", action: "タスクを作成しました", task: "テスト計画", time: "1時間前" },
  { user: "高橋", action: "ステータスを更新しました", task: "DB設計", time: "2時間前" },
  { user: "テスト", action: "ファイルをアップロードしました", task: "UI設計", time: "3時間前" },
];

const weekSchedule = [
  { day: "月", tasks: 3 },
  { day: "火", tasks: 5 },
  { day: "水", tasks: 2 },
  { day: "木", tasks: 4 },
  { day: "金", tasks: 1 },
];

const teamMembers = [
  { name: "田中", initials: "田" },
  { name: "佐藤", initials: "佐" },
  { name: "鈴木", initials: "鈴" },
  { name: "高橋", initials: "高" },
  { name: "テスト", initials: "テ" },
  { name: "伊藤", initials: "伊" },
  { name: "渡辺", initials: "渡" },
  { name: "中村", initials: "中" },
];

const projectProgress = [
  { name: "Webサイトリニューアル", progress: 75 },
  { name: "モバイルアプリ開発", progress: 45 },
  { name: "API統合プロジェクト", progress: 90 },
  { name: "データ移行", progress: 30 },
];

const tasks = [
  { name: "ログイン画面のデザイン修正", assignee: "田中", status: "進行中", deadline: "2026/02/15", priority: "高" },
  { name: "API エンドポイント実装", assignee: "佐藤", status: "レビュー", deadline: "2026/02/16", priority: "高" },
  { name: "ユーザーテストの実施", assignee: "鈴木", status: "未着手", deadline: "2026/02/20", priority: "中" },
  { name: "ドキュメント更新", assignee: "高橋", status: "完了", deadline: "2026/02/12", priority: "低" },
  { name: "パフォーマンス最適化", assignee: "テスト", status: "進行中", deadline: "2026/02/18", priority: "中" },
];

const navItems = [
  { label: "ダッシュボード", href: "/dashboard", active: true },
  { label: "プロジェクト", href: "#", active: false },
  { label: "タスク", href: "#", active: false },
  { label: "チーム", href: "#", active: false },
  { label: "設定", href: "#", active: false },
];

function getStatusBadgeClass(status: string) {
  switch (status) {
    case "完了":
      return "badge-success";
    case "進行中":
      return "badge-info";
    case "レビュー":
      return "badge-warning";
    case "未着手":
      return "badge-glass";
    default:
      return "badge-glass";
  }
}

function getPriorityBadgeClass(priority: string) {
  switch (priority) {
    case "高":
      return "badge-error";
    case "中":
      return "badge-warning";
    case "低":
      return "badge-glass";
    default:
      return "badge-glass";
  }
}

function Sidebar() {
  return (
    <div className="flex h-full flex-col sidebar-glass">
      <div className="p-6">
        <Link
          href="/"
          className="text-title text-gradient font-bold"
          aria-label="Sample Dashboard ホームへ戻る"
        >
          Sample Dashboard
        </Link>
      </div>

      {/* Separator */}
      <div
        className="mx-4 h-px bg-[var(--glass-border)]"
        role="presentation"
        aria-hidden="true"
      />

      <nav className="flex-1 p-4" aria-label="メインナビゲーション">
        <ul className="space-y-1" role="list">
          {navItems.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className={`sidebar-item ${item.active ? 'active' : ''}`}
                aria-current={item.active ? 'page' : undefined}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Separator */}
      <div
        className="mx-4 h-px bg-[var(--glass-border)]"
        role="presentation"
        aria-hidden="true"
      />

      <div className="p-4">
        <div className="flex items-center gap-3 p-3 rounded-xl glass-thin">
          <Avatar className="border-2 border-[var(--glass-border)]">
            <AvatarImage src="" alt="" />
            <AvatarFallback
              className="bg-[var(--accent-blue)]"
              style={{ color: 'white' }}
            >
              テ
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p
              className="text-body-sm font-medium truncate"
              style={{ color: 'var(--text-primary)' }}
            >
              テスト 名前
            </p>
            <p
              className="text-caption truncate"
              style={{ color: 'var(--text-tertiary)' }}
            >
              test@example.com
            </p>
          </div>
        </div>
        <Button
          className="mt-4 w-full btn-glass"
          asChild
        >
          <Link href="/">ログアウト</Link>
        </Button>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar - Desktop */}
      <aside
        className="hidden w-64 lg:block"
        aria-label="サイドバーナビゲーション"
      >
        <Sidebar />
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col">
        {/* Header */}
        <header
          className="nav-glass flex h-16 items-center justify-between px-4"
          role="banner"
        >
          <div className="flex items-center gap-4">
            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  className="btn-glass lg:hidden"
                  size="icon"
                  aria-label="メニューを開く"
                >
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-64 p-0 glass-thick border-r border-[var(--glass-border)]">
                <Sidebar />
              </SheetContent>
            </Sheet>

            <h1
              className="text-title"
              style={{ color: 'var(--text-primary)' }}
            >
              ダッシュボード
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <label htmlFor="search-input" className="sr-only">
                検索
              </label>
              <Input
                id="search-input"
                placeholder="検索..."
                className="input-glass w-64"
                type="search"
              />
            </div>

            <Button
              className="btn-glass relative"
              size="icon"
              aria-label="通知を表示（未読3件）"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
              {/* Notification badge */}
              <span
                className="absolute -top-1 -right-1 min-w-4 h-4 rounded-full text-[10px] font-bold"
                style={{
                  background: 'var(--status-error)',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  paddingBottom: '1px'
                }}
                aria-hidden="true"
              >
                3
              </span>
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full"
                  aria-label="ユーザーメニューを開く"
                >
                  <Avatar className="h-8 w-8 border-2 border-[var(--glass-border)]">
                    <AvatarImage src="" alt="" />
                    <AvatarFallback
                      className="bg-[var(--accent-blue)]"
                      style={{ color: 'white' }}
                    >
                      テ
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="glass-thick border-[var(--glass-border)]"
              >
                <DropdownMenuLabel style={{ color: 'var(--text-primary)' }}>
                  マイアカウント
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-[var(--glass-border)]" />
                <DropdownMenuItem style={{ color: 'var(--text-secondary)' }}>
                  プロフィール
                </DropdownMenuItem>
                <DropdownMenuItem style={{ color: 'var(--text-secondary)' }}>
                  設定
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-[var(--glass-border)]" />
                <DropdownMenuItem style={{ color: 'var(--text-secondary)' }}>
                  ログアウト
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Main Content Area */}
        <main id="main-content" className="flex-1 p-6" role="main">
          {/* Stats Row - Bento Grid */}
          <section aria-labelledby="stats-heading" className="mb-6">
            <h2 id="stats-heading" className="sr-only">統計情報</h2>
            <div
              className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
              role="list"
              aria-label="ダッシュボード統計"
            >
              {stats.map((stat, index) => (
                <article
                  key={stat.label}
                  className={`bento-item animate-fade-in-up stagger-${index + 1}`}
                  role="listitem"
                >
                  <CardHeader className="p-0 pb-2">
                    <CardDescription
                      className="text-body-sm"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {stat.label}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-0">
                    <p
                      className="text-display"
                      style={{
                        color: stat.variant === "destructive"
                          ? 'var(--status-error)'
                          : 'var(--text-primary)'
                      }}
                      aria-label={`${stat.label}: ${stat.value}`}
                    >
                      {stat.value}
                    </p>
                  </CardContent>
                </article>
              ))}
            </div>
          </section>

          {/* Main Bento Grid */}
          <section aria-labelledby="overview-heading" className="mb-6">
            <h2 id="overview-heading" className="sr-only">プロジェクト概要</h2>
            <div className="grid gap-4 grid-cols-1 md:grid-cols-4 auto-rows-[minmax(200px,auto)]">
              {/* タスク進捗チャート - 2x2 */}
              <Card className="bento-item bento-2x2 animate-fade-in-up stagger-1">
                <CardHeader className="p-0 pb-4">
                  <CardTitle
                    className="text-title"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    タスク進捗
                  </CardTitle>
                  <CardDescription
                    className="text-body-sm"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    プロジェクトごとの進捗状況
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-0 space-y-4">
                  {projectProgress.map((project) => (
                    <div key={project.name}>
                      <div className="mb-2 flex justify-between">
                        <span
                          className="text-body-sm"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {project.name}
                        </span>
                        <span
                          className="text-body-sm font-medium"
                          style={{ color: 'var(--text-secondary)' }}
                          aria-label={`${project.progress}パーセント完了`}
                        >
                          {project.progress}%
                        </span>
                      </div>
                      <div
                        className="h-2 w-full rounded-full overflow-hidden"
                        style={{ background: 'var(--glass-bg)' }}
                        role="progressbar"
                        aria-valuenow={project.progress}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`${project.name}の進捗`}
                      >
                        <div
                          className="h-2 rounded-full transition-all duration-500"
                          style={{
                            width: `${project.progress}%`,
                            background: `linear-gradient(90deg, var(--accent-blue), var(--accent-cyan))`
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </CardContent>

                {/* Decorative element */}
                <div
                  className="absolute bottom-0 right-0 w-32 h-32 rounded-full opacity-10"
                  style={{
                    background: 'radial-gradient(circle, var(--accent-cyan) 0%, transparent 70%)',
                    filter: 'blur(20px)'
                  }}
                  aria-hidden="true"
                />
              </Card>

              {/* 最近のアクティビティ - 1x2 */}
              <Card className="bento-item bento-1x2 animate-fade-in-up stagger-2">
                <CardHeader className="p-0 pb-4">
                  <CardTitle
                    className="text-title"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    アクティビティ
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <ul className="space-y-3" role="list" aria-label="最近のアクティビティ">
                    {activities.map((activity, i) => (
                      <li
                        key={i}
                        className="pl-4 border-l-2"
                        style={{ borderColor: 'var(--accent-blue)' }}
                      >
                        <p
                          className="text-body-sm font-medium"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {activity.user}
                        </p>
                        <p
                          className="text-caption"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {activity.action}
                        </p>
                        <p
                          className="text-caption"
                          style={{ color: 'var(--text-tertiary)' }}
                        >
                          <time>{activity.time}</time>
                        </p>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* チームメンバー - 1x1 */}
              <Card className="bento-item animate-fade-in-up stagger-3">
                <CardHeader className="p-0 pb-3">
                  <CardTitle
                    className="text-title"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    チームメンバー
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <ul
                    className="flex flex-wrap gap-2"
                    role="list"
                    aria-label="チームメンバー一覧"
                  >
                    {teamMembers.map((member) => (
                      <li key={member.name}>
                        <Avatar
                          className="h-10 w-10 border-2 border-[var(--glass-border)] hover:border-[var(--accent-blue)] transition-colors cursor-pointer"
                          title={member.name}
                        >
                          <AvatarFallback
                            className="text-caption font-medium"
                            style={{
                              background: 'var(--glass-bg-hover)',
                              color: 'var(--text-primary)'
                            }}
                          >
                            {member.initials}
                          </AvatarFallback>
                        </Avatar>
                        <span className="sr-only">{member.name}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Additional Row */}
          <section aria-labelledby="schedule-heading" className="mb-6">
            <h2 id="schedule-heading" className="sr-only">スケジュールとアクション</h2>
            <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
              {/* 今週の予定 */}
              <Card className="bento-item bento-2x1 animate-fade-in-up stagger-1">
                <CardHeader className="p-0 pb-4">
                  <CardTitle
                    className="text-title"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    今週の予定
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div
                    className="flex justify-between"
                    role="list"
                    aria-label="曜日別タスク数"
                  >
                    {weekSchedule.map((day) => (
                      <div
                        key={day.day}
                        className="text-center p-3 rounded-xl glass-thin flex-1 mx-1 first:ml-0 last:mr-0"
                        role="listitem"
                      >
                        <p
                          className="text-caption font-medium"
                          style={{ color: 'var(--text-tertiary)' }}
                        >
                          {day.day}
                        </p>
                        <p
                          className="text-headline font-bold mt-1"
                          style={{ color: 'var(--text-primary)' }}
                          aria-label={`${day.tasks}件のタスク`}
                        >
                          {day.tasks}
                        </p>
                        <p
                          className="text-caption"
                          style={{ color: 'var(--text-tertiary)' }}
                          aria-hidden="true"
                        >
                          タスク
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* クイックアクション */}
              <Card className="bento-item animate-fade-in-up stagger-2">
                <CardHeader className="p-0 pb-4">
                  <CardTitle
                    className="text-title"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    クイックアクション
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0 space-y-3">
                  <Button className="w-full btn-glass-primary">
                    新規タスク
                  </Button>
                  <Button className="w-full btn-glass">
                    新規プロジェクト
                  </Button>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Tasks Table */}
          <section aria-labelledby="tasks-heading">
            <Card className="card-glass animate-fade-in-up">
              <CardHeader>
                <CardTitle
                  id="tasks-heading"
                  className="text-title"
                  style={{ color: 'var(--text-primary)' }}
                >
                  タスク一覧
                </CardTitle>
                <CardDescription
                  className="text-body-sm"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  最新のタスク状況
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table className="table-glass">
                    <TableHeader>
                      <TableRow>
                        <TableHead scope="col">タスク名</TableHead>
                        <TableHead scope="col">担当者</TableHead>
                        <TableHead scope="col">ステータス</TableHead>
                        <TableHead scope="col">期限</TableHead>
                        <TableHead scope="col">優先度</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {tasks.map((task) => (
                        <TableRow key={task.name}>
                          <TableCell
                            className="font-medium"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {task.name}
                          </TableCell>
                          <TableCell style={{ color: 'var(--text-secondary)' }}>
                            {task.assignee}
                          </TableCell>
                          <TableCell>
                            <Badge className={getStatusBadgeClass(task.status)}>
                              {task.status}
                            </Badge>
                          </TableCell>
                          <TableCell style={{ color: 'var(--text-secondary)' }}>
                            <time dateTime={task.deadline.replace(/\//g, '-')}>
                              {task.deadline}
                            </time>
                          </TableCell>
                          <TableCell>
                            <Badge className={getPriorityBadgeClass(task.priority)}>
                              {task.priority}
                              <span className="sr-only">優先度</span>
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </section>
        </main>
      </div>
    </div>
  );
}
