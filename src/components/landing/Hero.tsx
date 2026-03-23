"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)]/8 via-transparent to-[var(--secondary)]/15" />
      <div className="relative max-w-4xl mx-auto px-5 pt-20 pb-20 md:pt-28 md:pb-28 lg:pt-32 lg:pb-32 text-center">
        <p className="text-[13px] font-semibold uppercase tracking-widest text-[var(--primary)] mb-6">
          Professional network · Seventh-day Adventist community
        </p>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-[var(--foreground)] leading-[1.08]">
          Your work and your faith,{" "}
          <span className="text-[var(--primary)]">in one place.</span>
        </h1>
        <p className="mt-8 text-[18px] md:text-[20px] text-[var(--muted)] max-w-2xl mx-auto leading-[1.6]">
          Connect with people who care about excellence and mission—whether you&apos;re in healthcare,
          ministry, tech, education, or building something new.
        </p>
        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/sign-up">
            <Button size="lg" className="gap-2 group h-14 px-8 text-[16px] font-semibold">
              Create account
              <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
            </Button>
          </Link>
          <Link href="/sign-in">
            <Button variant="outline" size="lg" className="h-14 px-8 text-[16px]">
              Sign in
            </Button>
          </Link>
        </div>
        <p className="mt-8 text-[15px] text-[var(--muted)]">
          Curious?{" "}
          <Link href="/sign-in" className="text-[var(--primary)] hover:underline font-semibold">
            Open the demo
          </Link>
        </p>
      </div>
    </section>
  );
}
