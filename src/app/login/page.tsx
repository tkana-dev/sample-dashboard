"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";

export default function LoginPage() {
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginErrors, setLoginErrors] = useState<{ email?: string; password?: string }>({});

  const [registerName, setRegisterName] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [registerConfirmPassword, setRegisterConfirmPassword] = useState("");
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [registerErrors, setRegisterErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
    terms?: string;
  }>({});

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validatePassword = (password: string) => {
    const hasLetter = /[a-zA-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    return password.length >= 8 && hasLetter && hasNumber;
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: { email?: string; password?: string } = {};

    if (!loginEmail) {
      errors.email = "メールアドレスを入力してください";
    } else if (!validateEmail(loginEmail)) {
      errors.email = "有効なメールアドレスを入力してください";
    }

    if (!loginPassword) {
      errors.password = "パスワードを入力してください";
    }

    setLoginErrors(errors);

    if (Object.keys(errors).length === 0) {
      // Navigate to dashboard on successful login
      window.location.href = "/dashboard";
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: {
      name?: string;
      email?: string;
      password?: string;
      confirmPassword?: string;
      terms?: string;
    } = {};

    if (!registerName) {
      errors.name = "名前を入力してください";
    }

    if (!registerEmail) {
      errors.email = "メールアドレスを入力してください";
    } else if (!validateEmail(registerEmail)) {
      errors.email = "有効なメールアドレスを入力してください";
    }

    if (!registerPassword) {
      errors.password = "パスワードを入力してください";
    } else if (!validatePassword(registerPassword)) {
      errors.password = "パスワードは8文字以上で、英字と数字を含む必要があります";
    }

    if (!registerConfirmPassword) {
      errors.confirmPassword = "パスワード確認を入力してください";
    } else if (registerPassword !== registerConfirmPassword) {
      errors.confirmPassword = "パスワードが一致しません";
    }

    if (!agreeToTerms) {
      errors.terms = "利用規約に同意してください";
    }

    setRegisterErrors(errors);

    if (Object.keys(errors).length === 0) {
      // Navigate to dashboard on successful registration
      window.location.href = "/dashboard";
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center p-4 overflow-hidden">
      {/* 背景グロー */}
      <div className="bg-glow bg-glow-1" />
      <div className="bg-glow bg-glow-2" />

      <div className="glass-thick w-full max-w-md p-8 animate-bento">
        <div className="text-center mb-8">
          <Link href="/" className="text-xl font-bold text-[var(--text-primary)] hover:text-gradient transition-colors">
            Sample Dashboard
          </Link>
          <h1 className="text-card-title mt-4">アカウント</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">ログインまたは新規登録してください</p>
        </div>

        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2 glass-frost p-1 rounded-full mb-6">
            <TabsTrigger
              value="login"
              className="rounded-full py-2 text-sm font-medium text-[var(--text-secondary)] data-[state=active]:bg-[var(--glass-bg-active)] data-[state=active]:text-[var(--text-primary)] transition-all"
            >
              ログイン
            </TabsTrigger>
            <TabsTrigger
              value="register"
              className="rounded-full py-2 text-sm font-medium text-[var(--text-secondary)] data-[state=active]:bg-[var(--glass-bg-active)] data-[state=active]:text-[var(--text-primary)] transition-all"
            >
              新規登録
            </TabsTrigger>
          </TabsList>

          {/* Login Tab */}
          <TabsContent value="login">
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="login-email" className="text-sm text-[var(--text-secondary)]">
                  メールアドレス
                </Label>
                <Input
                  id="login-email"
                  type="email"
                  placeholder="user@example.com"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="input-glass w-full"
                />
                {loginErrors.email && (
                  <p className="text-sm text-[var(--accent-red)]">{loginErrors.email}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="login-password" className="text-sm text-[var(--text-secondary)]">
                  パスワード
                </Label>
                <Input
                  id="login-password"
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="input-glass w-full"
                />
                {loginErrors.password && (
                  <p className="text-sm text-[var(--accent-red)]">{loginErrors.password}</p>
                )}
              </div>
              <div className="text-right">
                <Link href="#" className="text-sm text-[var(--text-tertiary)] hover:text-[var(--text-secondary)] transition-colors">
                  パスワードを忘れた方はこちら
                </Link>
              </div>
              <Button type="submit" className="btn-primary w-full rounded-full py-3">
                ログイン
              </Button>

              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full h-px bg-[var(--glass-border)]" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="px-3 text-[var(--text-tertiary)]" style={{ background: 'transparent' }}>
                    または
                  </span>
                </div>
              </div>

              <div className="grid gap-3">
                <Button type="button" className="btn-secondary w-full rounded-full">
                  Googleでログイン
                </Button>
                <Button type="button" className="btn-secondary w-full rounded-full">
                  GitHubでログイン
                </Button>
              </div>
            </form>
          </TabsContent>

          {/* Register Tab */}
          <TabsContent value="register">
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="register-name" className="text-sm text-[var(--text-secondary)]">
                  名前
                </Label>
                <Input
                  id="register-name"
                  type="text"
                  placeholder="テスト 名前"
                  value={registerName}
                  onChange={(e) => setRegisterName(e.target.value)}
                  className="input-glass w-full"
                />
                {registerErrors.name && (
                  <p className="text-sm text-[var(--accent-red)]">{registerErrors.name}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="register-email" className="text-sm text-[var(--text-secondary)]">
                  メールアドレス
                </Label>
                <Input
                  id="register-email"
                  type="email"
                  placeholder="user@example.com"
                  value={registerEmail}
                  onChange={(e) => setRegisterEmail(e.target.value)}
                  className="input-glass w-full"
                />
                {registerErrors.email && (
                  <p className="text-sm text-[var(--accent-red)]">{registerErrors.email}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="register-password" className="text-sm text-[var(--text-secondary)]">
                  パスワード
                </Label>
                <Input
                  id="register-password"
                  type="password"
                  value={registerPassword}
                  onChange={(e) => setRegisterPassword(e.target.value)}
                  className="input-glass w-full"
                />
                <p className="text-xs text-[var(--text-tertiary)]">
                  8文字以上、英字と数字を含む
                </p>
                {registerErrors.password && (
                  <p className="text-sm text-[var(--accent-red)]">{registerErrors.password}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="register-confirm-password" className="text-sm text-[var(--text-secondary)]">
                  パスワード確認
                </Label>
                <Input
                  id="register-confirm-password"
                  type="password"
                  value={registerConfirmPassword}
                  onChange={(e) => setRegisterConfirmPassword(e.target.value)}
                  className="input-glass w-full"
                />
                {registerErrors.confirmPassword && (
                  <p className="text-sm text-[var(--accent-red)]">{registerErrors.confirmPassword}</p>
                )}
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="terms"
                  checked={agreeToTerms}
                  onCheckedChange={(checked) => setAgreeToTerms(checked as boolean)}
                  className="border-[var(--glass-border)] data-[state=checked]:bg-[var(--accent-blue)] data-[state=checked]:border-[var(--accent-blue)]"
                />
                <Label htmlFor="terms" className="text-sm font-normal text-[var(--text-secondary)]">
                  <Link href="#" className="underline text-[var(--accent-blue)]">利用規約</Link>に同意します
                </Label>
              </div>
              {registerErrors.terms && (
                <p className="text-sm text-[var(--accent-red)]">{registerErrors.terms}</p>
              )}
              <Button type="submit" className="btn-primary w-full rounded-full py-3">
                新規登録
              </Button>
            </form>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
