"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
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

function getStatusBadgeVariant(status: string) {
  switch (status) {
    case "完了":
      return "default" as const;
    case "進行中":
      return "secondary" as const;
    case "レビュー":
      return "outline" as const;
    case "未着手":
      return "outline" as const;
    default:
      return "default" as const;
  }
}

function getPriorityBadgeVariant(priority: string) {
  switch (priority) {
    case "高":
      return "destructive" as const;
    case "中":
      return "secondary" as const;
    case "低":
      return "outline" as const;
    default:
      return "default" as const;
  }
}

function Sidebar() {
  return (
    <div className="flex h-full flex-col">
      <div className="p-4">
        <Link href="/" className="text-xl font-bold">
          Sample Dashboard
        </Link>
      </div>
      <Separator />
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className={`block rounded-md px-3 py-2 text-sm ${
                  item.active ? "bg-accent font-medium" : "hover:bg-accent"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <Separator />
      <div className="p-4">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage src="" />
            <AvatarFallback>テ</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="text-sm font-medium">テスト 名前</p>
            <p className="text-xs text-muted-foreground">test@example.com</p>
          </div>
        </div>
        <Button variant="outline" className="mt-4 w-full" asChild>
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
      <aside className="hidden w-64 border-r lg:block">
        <Sidebar />
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col">
        {/* Header */}
        <header className="flex h-16 items-center justify-between border-b px-4">
          <div className="flex items-center gap-4">
            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="lg:hidden">
                  ☰
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-64 p-0">
                <Sidebar />
              </SheetContent>
            </Sheet>
            <h1 className="text-xl font-bold">ダッシュボード</h1>
          </div>
          <div className="flex items-center gap-4">
            <Input placeholder="検索..." className="hidden w-64 md:block" />
            <Button variant="outline" size="icon">
              🔔
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="" />
                    <AvatarFallback>テ</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>マイアカウント</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>プロフィール</DropdownMenuItem>
                <DropdownMenuItem>設定</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>ログアウト</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 p-6">
          {/* Stats Row */}
          <div className="mb-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <Card key={stat.label}>
                <CardHeader className="pb-2">
                  <CardDescription>{stat.label}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className={`text-3xl font-bold ${stat.variant === "destructive" ? "text-destructive" : ""}`}>
                    {stat.value}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Bento Grid */}
          <div className="mb-6 grid gap-4 md:grid-cols-4 md:grid-rows-2">
            {/* タスク進捗チャート - 2x2 */}
            <Card className="md:col-span-2 md:row-span-2">
              <CardHeader>
                <CardTitle>タスク進捗</CardTitle>
                <CardDescription>プロジェクトごとの進捗状況</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {projectProgress.map((project) => (
                  <div key={project.name}>
                    <div className="mb-1 flex justify-between text-sm">
                      <span>{project.name}</span>
                      <span>{project.progress}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-secondary">
                      <div
                        className="h-2 rounded-full bg-primary"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* 最近のアクティビティ - 1x2 */}
            <Card className="md:col-span-1 md:row-span-2">
              <CardHeader>
                <CardTitle>アクティビティ</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {activities.map((activity, i) => (
                    <div key={i} className="border-l-2 border-muted pl-3">
                      <p className="text-sm font-medium">{activity.user}</p>
                      <p className="text-xs text-muted-foreground">{activity.action}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* 今週の予定 - 2x1（だが1x1に変更して空間調整） */}
            {/* チームメンバー - 1x1 */}
            <Card className="md:col-span-1 md:row-span-1">
              <CardHeader className="pb-2">
                <CardTitle>チームメンバー</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {teamMembers.map((member) => (
                    <Avatar key={member.name} className="h-8 w-8">
                      <AvatarFallback>{member.initials}</AvatarFallback>
                    </Avatar>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Additional Row */}
          <div className="mb-6 grid gap-4 md:grid-cols-3">
            {/* 今週の予定 */}
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>今週の予定</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between">
                  {weekSchedule.map((day) => (
                    <div key={day.day} className="text-center">
                      <p className="text-sm font-medium">{day.day}</p>
                      <p className="text-2xl font-bold">{day.tasks}</p>
                      <p className="text-xs text-muted-foreground">タスク</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* クイックアクション */}
            <Card>
              <CardHeader>
                <CardTitle>クイックアクション</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button className="w-full">新規タスク</Button>
                <Button variant="outline" className="w-full">新規プロジェクト</Button>
              </CardContent>
            </Card>
          </div>

          {/* Tasks Table */}
          <Card>
            <CardHeader>
              <CardTitle>タスク一覧</CardTitle>
              <CardDescription>最新のタスク状況</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>タスク名</TableHead>
                    <TableHead>担当者</TableHead>
                    <TableHead>ステータス</TableHead>
                    <TableHead>期限</TableHead>
                    <TableHead>優先度</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {tasks.map((task) => (
                    <TableRow key={task.name}>
                      <TableCell className="font-medium">{task.name}</TableCell>
                      <TableCell>{task.assignee}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusBadgeVariant(task.status)}>{task.status}</Badge>
                      </TableCell>
                      <TableCell>{task.deadline}</TableCell>
                      <TableCell>
                        <Badge variant={getPriorityBadgeVariant(task.priority)}>{task.priority}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
