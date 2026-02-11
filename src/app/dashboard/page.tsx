"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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

const badgeBaseStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  padding: "4px 12px",
  borderRadius: "999px",
  fontSize: "12px",
  fontWeight: 500,
};

function getStatusBadgeStyle(status: string): React.CSSProperties {
  switch (status) {
    case "完了":
      return { ...badgeBaseStyle, background: "rgba(80, 200, 120, 0.15)", color: "var(--accent-green)" };
    case "進行中":
      return { ...badgeBaseStyle, background: "rgba(100, 140, 255, 0.15)", color: "var(--accent-blue)" };
    case "レビュー":
      return { ...badgeBaseStyle, background: "rgba(255, 180, 50, 0.15)", color: "var(--accent-orange)" };
    case "未着手":
      return { ...badgeBaseStyle, background: "rgba(255, 255, 255, 0.08)", color: "var(--text-secondary)" };
    default:
      return { ...badgeBaseStyle, background: "rgba(255, 255, 255, 0.08)", color: "var(--text-secondary)" };
  }
}

function getPriorityBadgeStyle(priority: string): React.CSSProperties {
  switch (priority) {
    case "高":
      return { ...badgeBaseStyle, background: "rgba(255, 80, 80, 0.15)", color: "var(--accent-red)" };
    case "中":
      return { ...badgeBaseStyle, background: "rgba(255, 180, 50, 0.15)", color: "var(--accent-orange)" };
    case "低":
      return { ...badgeBaseStyle, background: "rgba(255, 255, 255, 0.08)", color: "var(--text-secondary)" };
    default:
      return { ...badgeBaseStyle, background: "rgba(255, 255, 255, 0.08)", color: "var(--text-secondary)" };
  }
}

function Sidebar() {
  return (
    <div className="flex h-full flex-col">
      <div className="p-6">
        <Link href="/" className="text-xl font-bold text-[var(--text-primary)]">
          Sample Dashboard
        </Link>
      </div>
      <div className="h-px bg-[var(--glass-border)] mx-4" />
      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className={`sidebar-nav-item ${item.active ? "active" : ""}`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="h-px bg-[var(--glass-border)] mx-4" />
      <div className="p-4">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10 border border-[var(--glass-border)]">
            <AvatarImage src="" />
            <AvatarFallback className="bg-[var(--glass-bg)] text-[var(--text-primary)]">テ</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="text-sm font-medium text-[var(--text-primary)]">テスト 名前</p>
            <p className="text-xs text-[var(--text-tertiary)]">test@example.com</p>
          </div>
        </div>
        <Button className="btn-secondary mt-4 w-full rounded-full" asChild>
          <Link href="/">ログアウト</Link>
        </Button>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="relative flex min-h-screen overflow-hidden">
      {/* 背景グロー */}
      <div className="bg-glow bg-glow-1" />
      <div className="bg-glow bg-glow-2" />

      {/* Sidebar - Desktop */}
      <aside className="hidden w-64 glass-thin lg:block fixed left-0 top-0 h-screen z-40">
        <Sidebar />
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col lg:ml-64">
        {/* Header */}
        <header className="glass-thin sticky top-0 z-30 flex h-16 items-center justify-between px-4 border-b border-[var(--glass-border)]">
          <div className="flex items-center gap-4">
            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button className="btn-ghost lg:hidden">
                  <span className="text-lg">&#9776;</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-64 p-0 glass-thin border-r border-[var(--glass-border)]">
                <Sidebar />
              </SheetContent>
            </Sheet>
            <h1 className="text-xl font-bold text-[var(--text-primary)]">ダッシュボード</h1>
          </div>
          <div className="flex items-center gap-4">
            <Input placeholder="検索..." className="input-glass hidden w-64 md:block" />
            <Button className="btn-ghost">
              <span className="text-lg">&#128276;</span>
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="btn-ghost p-0">
                  <Avatar className="h-8 w-8 border border-[var(--glass-border)]">
                    <AvatarImage src="" />
                    <AvatarFallback className="bg-[var(--glass-bg)] text-[var(--text-primary)]">テ</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="glass-thick border-[var(--glass-border)]">
                <DropdownMenuLabel className="text-[var(--text-primary)]">マイアカウント</DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-[var(--glass-border)]" />
                <DropdownMenuItem className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--glass-bg-hover)]">プロフィール</DropdownMenuItem>
                <DropdownMenuItem className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--glass-bg-hover)]">設定</DropdownMenuItem>
                <DropdownMenuSeparator className="bg-[var(--glass-border)]" />
                <DropdownMenuItem className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--glass-bg-hover)]">ログアウト</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 p-6">
          {/* Stats Row */}
          <div className="mb-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="bento-card glass-shimmer animate-bento"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <p className="text-label text-[var(--text-secondary)]">{stat.label}</p>
                <p className={`text-stat mt-2 ${stat.variant === "destructive" ? "text-[var(--accent-red)]" : "text-gradient"}`}>
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          {/* Bento Grid */}
          <div className="mb-6 bento-grid !p-0">
            {/* タスク進捗チャート - 2x2 */}
            <div className="bento-card bento-2x2 glass-shimmer animate-bento">
              <div>
                <h3 className="text-card-title">タスク進捗</h3>
                <p className="text-sm text-[var(--text-secondary)] mt-1">プロジェクトごとの進捗状況</p>
              </div>
              <div className="mt-6 space-y-5">
                {projectProgress.map((project) => (
                  <div key={project.name}>
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="text-[var(--text-primary)]">{project.name}</span>
                      <span className="text-[var(--text-secondary)]">{project.progress}%</span>
                    </div>
                    <div className="progress-bar-glass h-2">
                      <div
                        className="progress-bar-fill"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 最近のアクティビティ - 1x2 */}
            <div className="bento-card bento-1x2 glass-shimmer animate-bento">
              <h3 className="text-card-title mb-4">アクティビティ</h3>
              <div className="space-y-4 flex-1">
                {activities.map((activity, i) => (
                  <div key={i} className="border-l-2 border-[var(--accent-blue)] pl-3">
                    <p className="text-sm font-medium text-[var(--text-primary)]">{activity.user}</p>
                    <p className="text-xs text-[var(--text-secondary)]">{activity.action}</p>
                    <p className="text-xs text-[var(--text-tertiary)]">{activity.time}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* チームメンバー - 1x1 */}
            <div className="bento-card glass-shimmer animate-bento">
              <h3 className="text-card-title mb-4">チームメンバー</h3>
              <div className="flex flex-wrap gap-2">
                {teamMembers.map((member) => (
                  <Avatar key={member.name} className="h-9 w-9 border border-[var(--glass-border)]">
                    <AvatarFallback className="bg-[var(--glass-bg)] text-[var(--text-primary)] text-sm">
                      {member.initials}
                    </AvatarFallback>
                  </Avatar>
                ))}
              </div>
            </div>
          </div>

          {/* Additional Row */}
          <div className="mb-6 grid gap-4 md:grid-cols-3">
            {/* 今週の予定 */}
            <div className="bento-card md:col-span-2 glass-shimmer animate-bento">
              <h3 className="text-card-title mb-6">今週の予定</h3>
              <div className="flex justify-between">
                {weekSchedule.map((day) => (
                  <div key={day.day} className="text-center glass-frost px-4 py-3 rounded-xl">
                    <p className="text-sm font-medium text-[var(--text-secondary)]">{day.day}</p>
                    <p className="text-2xl font-bold text-gradient mt-1">{day.tasks}</p>
                    <p className="text-xs text-[var(--text-tertiary)]">タスク</p>
                  </div>
                ))}
              </div>
            </div>

            {/* クイックアクション */}
            <div className="bento-card glass-shimmer animate-bento">
              <h3 className="text-card-title mb-4">クイックアクション</h3>
              <div className="space-y-3">
                <Button className="btn-primary w-full rounded-full">新規タスク</Button>
                <Button className="btn-secondary w-full rounded-full">新規プロジェクト</Button>
              </div>
            </div>
          </div>

          {/* Tasks Table */}
          <div className="bento-card glass-shimmer animate-bento">
            <div className="mb-6">
              <h3 className="text-card-title">タスク一覧</h3>
              <p className="text-sm text-[var(--text-secondary)] mt-1">最新のタスク状況</p>
            </div>
            <div className="overflow-x-auto">
              <table className="table-glass">
                <thead>
                  <tr>
                    <th>タスク名</th>
                    <th>担当者</th>
                    <th>ステータス</th>
                    <th>期限</th>
                    <th>優先度</th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.map((task) => (
                    <tr key={task.name}>
                      <td className="font-medium">{task.name}</td>
                      <td>{task.assignee}</td>
                      <td>
                        <span style={getStatusBadgeStyle(task.status)}>{task.status}</span>
                      </td>
                      <td>{task.deadline}</td>
                      <td>
                        <span style={getPriorityBadgeStyle(task.priority)}>{task.priority}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
