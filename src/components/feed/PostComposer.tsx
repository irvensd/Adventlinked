"use client";

import { useState } from "react";
import { PenLine, Heart, Briefcase, Users } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Textarea";
import { type PostType } from "@/data/mock-posts";
import { cn, focusRing, pressableStrong, transitionInteractive } from "@/lib/utils";

const postTypes: { type: PostType; label: string; icon: typeof PenLine }[] = [
  { type: "standard", label: "Post", icon: PenLine },
  { type: "prayer", label: "Prayer", icon: Heart },
  { type: "opportunity", label: "Opportunity", icon: Briefcase },
  { type: "collaboration", label: "Collab", icon: Users },
];

const placeholders: Record<PostType, string> = {
  standard: "What’s on your mind—project, lesson learned, or question for the room?",
  prayer: "What would you like others to hold in prayer? (Keep it as specific as you’re comfortable sharing.)",
  opportunity: "Role, contract, or opening—include org, location, and how to get in touch.",
  collaboration: "What are you building, and what role or skill would move it forward?",
};

export function PostComposer() {
  const { user } = useAuth();
  const [content, setContent] = useState("");
  const [postType, setPostType] = useState<PostType>("standard");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!content.trim()) return;
    setContent("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "rounded-2xl bg-[var(--card)] p-7 md:p-8 border border-[var(--border)]/70 [box-shadow:var(--shadow-md)] ring-1 ring-[var(--border)]/40",
        transitionInteractive,
        "hover:[box-shadow:var(--shadow-lg)] hover:ring-[var(--border)]/55"
      )}
    >
      <div className="flex gap-6">
        <Avatar src={user?.avatar} name={user?.name ?? ""} size="md" className="flex-shrink-0" />
        <div className="flex-1 min-w-0 space-y-6">
          <div className="flex gap-2 overflow-x-auto pb-1 -mx-1">
            {postTypes.map(({ type, label, icon: Icon }) => (
              <button
                key={type}
                type="button"
                onClick={() => setPostType(type)}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-2 rounded-lg text-[13px] font-medium whitespace-nowrap",
                  transitionInteractive,
                  focusRing,
                  pressableStrong,
                  postType === type
                    ? "bg-[var(--primary)]/10 text-[var(--primary)]"
                    : "text-[var(--muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)]"
                )}
              >
                <Icon className="w-4 h-4" strokeWidth={1.5} />
                {label}
              </button>
            ))}
          </div>
          <Textarea
            placeholder={placeholders[postType]}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={3}
            className="min-h-[100px] border-0 bg-[var(--surface-hover)] rounded-xl focus:ring-2 focus:ring-[var(--primary)]/18 focus-visible:ring-[var(--primary)]/18"
          />
          <div className="flex justify-end pt-2">
            <Button type="submit" size="sm" disabled={!content.trim()}>
              Share
            </Button>
          </div>
        </div>
      </div>
    </form>
  );
}
