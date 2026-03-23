"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function SignUpPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { signUp, isLoading } = useAuth();
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await signUp(email, password, name);
    router.push("/onboarding");
  }

  return (
    <Card className="w-full max-w-md">
      <h1 className="text-2xl font-semibold text-[var(--foreground)] tracking-tight mb-2">
        Create your account
      </h1>
      <p className="text-[15px] text-[var(--muted)] mb-8">
        One account for your profile, network, and inbox.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-[14px] font-medium mb-2">
            Full name
          </label>
          <Input
            placeholder="Full name as it should appear"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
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
            minLength={8}
          />
        </div>
        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? "Creating account..." : "Create account"}
        </Button>
      </form>

      <p className="mt-8 text-[14px] text-[var(--muted)] text-center">
        Already have an account?{" "}
        <Link href="/sign-in" className="text-[var(--primary)] hover:underline">
          Sign in
        </Link>
      </p>
    </Card>
  );
}
