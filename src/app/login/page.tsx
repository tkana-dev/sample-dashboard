"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";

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
    <div className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <Link href="/" className="mb-4 text-xl font-bold">
            Sample Dashboard
          </Link>
          <CardTitle>アカウント</CardTitle>
          <CardDescription>ログインまたは新規登録してください</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="login">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">ログイン</TabsTrigger>
              <TabsTrigger value="register">新規登録</TabsTrigger>
            </TabsList>

            {/* Login Tab */}
            <TabsContent value="login">
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="login-email">メールアドレス</Label>
                  <Input
                    id="login-email"
                    type="email"
                    placeholder="user@example.com"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                  />
                  {loginErrors.email && (
                    <p className="text-sm text-destructive">{loginErrors.email}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="login-password">パスワード</Label>
                  <Input
                    id="login-password"
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                  />
                  {loginErrors.password && (
                    <p className="text-sm text-destructive">{loginErrors.password}</p>
                  )}
                </div>
                <div className="text-right">
                  <Link href="#" className="text-sm text-muted-foreground hover:underline">
                    パスワードを忘れた方はこちら
                  </Link>
                </div>
                <Button type="submit" className="w-full">
                  ログイン
                </Button>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <Separator className="w-full" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-background px-2 text-muted-foreground">または</span>
                  </div>
                </div>

                <div className="grid gap-2">
                  <Button variant="outline" type="button" className="w-full">
                    Googleでログイン
                  </Button>
                  <Button variant="outline" type="button" className="w-full">
                    GitHubでログイン
                  </Button>
                </div>
              </form>
            </TabsContent>

            {/* Register Tab */}
            <TabsContent value="register">
              <form onSubmit={handleRegister} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="register-name">名前</Label>
                  <Input
                    id="register-name"
                    type="text"
                    placeholder="テスト 名前"
                    value={registerName}
                    onChange={(e) => setRegisterName(e.target.value)}
                  />
                  {registerErrors.name && (
                    <p className="text-sm text-destructive">{registerErrors.name}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="register-email">メールアドレス</Label>
                  <Input
                    id="register-email"
                    type="email"
                    placeholder="user@example.com"
                    value={registerEmail}
                    onChange={(e) => setRegisterEmail(e.target.value)}
                  />
                  {registerErrors.email && (
                    <p className="text-sm text-destructive">{registerErrors.email}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="register-password">パスワード</Label>
                  <Input
                    id="register-password"
                    type="password"
                    value={registerPassword}
                    onChange={(e) => setRegisterPassword(e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground">
                    8文字以上、英字と数字を含む
                  </p>
                  {registerErrors.password && (
                    <p className="text-sm text-destructive">{registerErrors.password}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="register-confirm-password">パスワード確認</Label>
                  <Input
                    id="register-confirm-password"
                    type="password"
                    value={registerConfirmPassword}
                    onChange={(e) => setRegisterConfirmPassword(e.target.value)}
                  />
                  {registerErrors.confirmPassword && (
                    <p className="text-sm text-destructive">{registerErrors.confirmPassword}</p>
                  )}
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="terms"
                    checked={agreeToTerms}
                    onCheckedChange={(checked) => setAgreeToTerms(checked as boolean)}
                  />
                  <Label htmlFor="terms" className="text-sm font-normal">
                    <Link href="#" className="underline">利用規約</Link>に同意します
                  </Label>
                </div>
                {registerErrors.terms && (
                  <p className="text-sm text-destructive">{registerErrors.terms}</p>
                )}
                <Button type="submit" className="w-full">
                  新規登録
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
