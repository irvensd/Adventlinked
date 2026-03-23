"use client";

import { Bell } from "lucide-react";
import Link from "next/link";
import { EmptyState } from "@/components/ui/EmptyState";

export default function NotificationsPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-[var(--foreground)] tracking-tight">Notifications</h1>
        <p className="text-[15px] text-[var(--muted)] mt-1">
          Mentions, invites, and activity that involves you
        </p>
      </div>

      <div className="rounded-2xl border border-[var(--border)]/70 bg-[var(--card)] [box-shadow:var(--shadow-sm)] min-h-[320px] flex items-center justify-center">
        <EmptyState
          icon={Bell}
          title="Nothing new"
          description="When someone tags you, sends an invite, or follows up on a thread, it’ll land here."
          action={{ label: "Open feed", href: "/feed" }}
          secondaryAction={{ label: "Browse people", href: "/network" }}
        />
      </div>

      <p className="text-center text-[12px] text-[var(--muted-foreground)] mt-8">
        Email digests and frequency—coming soon in{" "}
        <Link href="/profile/edit" className="text-[var(--primary)] font-medium hover:underline underline-offset-2">
          profile settings
        </Link>
        .
      </p>
    </div>
  );
}
