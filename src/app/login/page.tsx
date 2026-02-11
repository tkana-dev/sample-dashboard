"use client";

import { useState, useId } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";

export default function LoginPage() {
  // Unique IDs for accessibility
  const loginEmailId = useId();
  const loginPasswordId = useId();
  const loginEmailErrorId = useId();
  const loginPasswordErrorId = useId();

  const registerNameId = useId();
  const registerEmailId = useId();
  const registerPasswordId = useId();
  const registerConfirmPasswordId = useId();
  const termsId = useId();
  const registerNameErrorId = useId();
  const registerEmailErrorId = useId();
  const registerPasswordErrorId = useId();
  const registerConfirmPasswordErrorId = useId();
  const termsErrorId = useId();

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
      window.location.href = "/dashboard";
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4 relative">
      {/* Background decorative elements */}
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20"
        style={{
          background: 'radial-gradient(circle, var(--accent-blue) 0%, transparent 70%)',
          filter: 'blur(80px)'
        }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-15"
        style={{
          background: 'radial-gradient(circle, var(--accent-purple) 0%, transparent 70%)',
          filter: 'blur(60px)'
        }}
        aria-hidden="true"
      />

      <main id="main-content" className="w-full max-w-md relative z-10">
        <Card className="glass-thick animate-glass-reveal">
          <CardHeader className="text-center">
            <Link
              href="/"
              className="mb-4 text-title text-gradient font-bold inline-block"
              aria-label="Sample Dashboard ホームへ戻る"
            >
              Sample Dashboard
            </Link>
            <CardTitle
              className="text-headline"
              style={{ color: 'var(--text-primary)' }}
            >
              アカウント
            </CardTitle>
            <CardDescription
              className="text-body-sm"
              style={{ color: 'var(--text-secondary)' }}
            >
              ログインまたは新規登録してください
            </CardDescription>
          </CardHeader>

          <CardContent>
            <Tabs defaultValue="login">
              <TabsList
                className="grid w-full grid-cols-2 glass-thin rounded-xl p-1"
                aria-label="ログイン方法を選択"
              >
                <TabsTrigger
                  value="login"
                  className="rounded-lg data-[state=active]:bg-[var(--glass-bg-hover)] data-[state=active]:text-[var(--text-primary)] transition-all"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  ログイン
                </TabsTrigger>
                <TabsTrigger
                  value="register"
                  className="rounded-lg data-[state=active]:bg-[var(--glass-bg-hover)] data-[state=active]:text-[var(--text-primary)] transition-all"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  新規登録
                </TabsTrigger>
              </TabsList>

              {/* Login Tab */}
              <TabsContent value="login" className="mt-6">
                <form
                  onSubmit={handleLogin}
                  className="space-y-4"
                  aria-label="ログインフォーム"
                  noValidate
                >
                  <div className="space-y-2">
                    <Label
                      htmlFor={loginEmailId}
                      className="text-body-sm font-medium"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      メールアドレス
                      <span className="sr-only">（必須）</span>
                    </Label>
                    <Input
                      id={loginEmailId}
                      type="email"
                      placeholder="user@example.com"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className="input-glass"
                      aria-required="true"
                      aria-invalid={!!loginErrors.email}
                      aria-describedby={loginErrors.email ? loginEmailErrorId : undefined}
                      autoComplete="email"
                    />
                    {loginErrors.email && (
                      <p
                        id={loginEmailErrorId}
                        className="text-caption"
                        style={{ color: 'var(--status-error)' }}
                        role="alert"
                      >
                        {loginErrors.email}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor={loginPasswordId}
                      className="text-body-sm font-medium"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      パスワード
                      <span className="sr-only">（必須）</span>
                    </Label>
                    <Input
                      id={loginPasswordId}
                      type="password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="input-glass"
                      aria-required="true"
                      aria-invalid={!!loginErrors.password}
                      aria-describedby={loginErrors.password ? loginPasswordErrorId : undefined}
                      autoComplete="current-password"
                    />
                    {loginErrors.password && (
                      <p
                        id={loginPasswordErrorId}
                        className="text-caption"
                        style={{ color: 'var(--status-error)' }}
                        role="alert"
                      >
                        {loginErrors.password}
                      </p>
                    )}
                  </div>

                  <div className="text-right">
                    <Link
                      href="#"
                      className="text-caption hover:text-[var(--text-primary)] transition-colors"
                      style={{ color: 'var(--text-tertiary)' }}
                    >
                      パスワードを忘れた方はこちら
                    </Link>
                  </div>

                  <Button type="submit" className="w-full btn-glass-primary">
                    ログイン
                  </Button>

                  {/* Separator */}
                  <div
                    className="flex items-center gap-4 py-4"
                    role="presentation"
                    aria-hidden="true"
                  >
                    <div className="flex-1 h-px bg-[var(--glass-border)]" />
                    <span
                      className="text-caption uppercase"
                      style={{ color: 'var(--text-tertiary)' }}
                    >
                      または
                    </span>
                    <div className="flex-1 h-px bg-[var(--glass-border)]" />
                  </div>

                  <div className="grid gap-3">
                    <Button
                      variant="outline"
                      type="button"
                      className="w-full btn-glass"
                      aria-label="Googleアカウントでログイン"
                    >
                      <svg
                        className="mr-2 h-4 w-4"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                      </svg>
                      Googleでログイン
                    </Button>
                    <Button
                      variant="outline"
                      type="button"
                      className="w-full btn-glass"
                      aria-label="GitHubアカウントでログイン"
                    >
                      <svg
                        className="mr-2 h-4 w-4"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                      </svg>
                      GitHubでログイン
                    </Button>
                  </div>
                </form>
              </TabsContent>

              {/* Register Tab */}
              <TabsContent value="register" className="mt-6">
                <form
                  onSubmit={handleRegister}
                  className="space-y-4"
                  aria-label="新規登録フォーム"
                  noValidate
                >
                  <div className="space-y-2">
                    <Label
                      htmlFor={registerNameId}
                      className="text-body-sm font-medium"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      名前
                      <span className="sr-only">（必須）</span>
                    </Label>
                    <Input
                      id={registerNameId}
                      type="text"
                      placeholder="山田 太郎"
                      value={registerName}
                      onChange={(e) => setRegisterName(e.target.value)}
                      className="input-glass"
                      aria-required="true"
                      aria-invalid={!!registerErrors.name}
                      aria-describedby={registerErrors.name ? registerNameErrorId : undefined}
                      autoComplete="name"
                    />
                    {registerErrors.name && (
                      <p
                        id={registerNameErrorId}
                        className="text-caption"
                        style={{ color: 'var(--status-error)' }}
                        role="alert"
                      >
                        {registerErrors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor={registerEmailId}
                      className="text-body-sm font-medium"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      メールアドレス
                      <span className="sr-only">（必須）</span>
                    </Label>
                    <Input
                      id={registerEmailId}
                      type="email"
                      placeholder="user@example.com"
                      value={registerEmail}
                      onChange={(e) => setRegisterEmail(e.target.value)}
                      className="input-glass"
                      aria-required="true"
                      aria-invalid={!!registerErrors.email}
                      aria-describedby={registerErrors.email ? registerEmailErrorId : undefined}
                      autoComplete="email"
                    />
                    {registerErrors.email && (
                      <p
                        id={registerEmailErrorId}
                        className="text-caption"
                        style={{ color: 'var(--status-error)' }}
                        role="alert"
                      >
                        {registerErrors.email}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor={registerPasswordId}
                      className="text-body-sm font-medium"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      パスワード
                      <span className="sr-only">（必須）</span>
                    </Label>
                    <Input
                      id={registerPasswordId}
                      type="password"
                      value={registerPassword}
                      onChange={(e) => setRegisterPassword(e.target.value)}
                      className="input-glass"
                      aria-required="true"
                      aria-invalid={!!registerErrors.password}
                      aria-describedby={`${registerPasswordId}-hint ${registerErrors.password ? registerPasswordErrorId : ''}`}
                      autoComplete="new-password"
                    />
                    <p
                      id={`${registerPasswordId}-hint`}
                      className="text-caption"
                      style={{ color: 'var(--text-tertiary)' }}
                    >
                      8文字以上、英字と数字を含む
                    </p>
                    {registerErrors.password && (
                      <p
                        id={registerPasswordErrorId}
                        className="text-caption"
                        style={{ color: 'var(--status-error)' }}
                        role="alert"
                      >
                        {registerErrors.password}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor={registerConfirmPasswordId}
                      className="text-body-sm font-medium"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      パスワード確認
                      <span className="sr-only">（必須）</span>
                    </Label>
                    <Input
                      id={registerConfirmPasswordId}
                      type="password"
                      value={registerConfirmPassword}
                      onChange={(e) => setRegisterConfirmPassword(e.target.value)}
                      className="input-glass"
                      aria-required="true"
                      aria-invalid={!!registerErrors.confirmPassword}
                      aria-describedby={registerErrors.confirmPassword ? registerConfirmPasswordErrorId : undefined}
                      autoComplete="new-password"
                    />
                    {registerErrors.confirmPassword && (
                      <p
                        id={registerConfirmPasswordErrorId}
                        className="text-caption"
                        style={{ color: 'var(--status-error)' }}
                        role="alert"
                      >
                        {registerErrors.confirmPassword}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-start gap-3">
                      <Checkbox
                        id={termsId}
                        checked={agreeToTerms}
                        onCheckedChange={(checked) => setAgreeToTerms(checked as boolean)}
                        className="mt-0.5 border-[var(--glass-border)] data-[state=checked]:bg-[var(--accent-blue)] data-[state=checked]:border-[var(--accent-blue)]"
                        aria-required="true"
                        aria-invalid={!!registerErrors.terms}
                        aria-describedby={registerErrors.terms ? termsErrorId : undefined}
                      />
                      <Label
                        htmlFor={termsId}
                        className="text-body-sm font-normal leading-relaxed cursor-pointer"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        <Link
                          href="#"
                          className="underline hover:text-[var(--text-primary)] transition-colors"
                          style={{ color: 'var(--accent-blue)' }}
                        >
                          利用規約
                        </Link>
                        に同意します
                        <span className="sr-only">（必須）</span>
                      </Label>
                    </div>
                    {registerErrors.terms && (
                      <p
                        id={termsErrorId}
                        className="text-caption"
                        style={{ color: 'var(--status-error)' }}
                        role="alert"
                      >
                        {registerErrors.terms}
                      </p>
                    )}
                  </div>

                  <Button type="submit" className="w-full btn-glass-primary">
                    新規登録
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
