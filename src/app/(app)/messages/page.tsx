"use client";

import { MessageCircle } from "lucide-react";
import { mockConversations } from "@/data/mock-messages";
import { EmptyState } from "@/components/ui/EmptyState";
import { MessagesExperience } from "@/components/messages/MessagesExperience";

export default function MessagesPage() {
  if (mockConversations.length === 0) {
    return (
      <div className="rounded-2xl border border-[var(--border)]/70 bg-[var(--card)] [box-shadow:var(--shadow-sm)] min-h-[420px] flex items-center justify-center px-4">
        <EmptyState
          icon={MessageCircle}
          title="Inbox is empty"
          description="Start from someone’s profile, or wait for a reply when they message you first."
          action={{ label: "Find people", href: "/network" }}
          secondaryAction={{ label: "Open feed", href: "/feed" }}
        />
      </div>
    );
  }

  return (
    <div className="w-full min-w-0">
      <MessagesExperience conversations={mockConversations} />
    </div>
  );
}
