"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { signIn, isLoading, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated) router.replace("/feed");
  }, [isAuthenticated, router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await signIn(email, password);
    router.push("/feed");
  }

  async function handleDemoLogin() {
    await signIn("demo@adventlinked.com", "demo123");
    router.push("/feed");
  }

  return (
    <Card className="w-full max-w-md">
      <h1 className="text-2xl font-semibold text-[var(--foreground)] tracking-tight mb-2">
        Welcome back
      </h1>
      <p className="text-[15px] text-[var(--muted)] mb-8">
        Use your email or try the demo below.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-[14px] font-medium mb-2">
            Email
          </label>
          <Input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block text-[14px] font-medium mb-2">
            Password
          </label>
          <Input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? "Signing in..." : "Sign in"}
        </Button>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[var(--border)]" />
          </div>
          <div className="relative flex justify-center">
            <span className="bg-[var(--card)] px-3 text-[13px] text-[var(--muted)]">
              or
            </span>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={handleDemoLogin}
          disabled={isLoading}
        >
          Open demo
        </Button>
      </form>

      <p className="mt-8 text-[14px] text-[var(--muted)] text-center">
        Don&apos;t have an account?{" "}
        <Link href="/sign-up" className="text-[var(--primary)] hover:underline">
          Create one
        </Link>
      </p>
    </Card>
  );
}
