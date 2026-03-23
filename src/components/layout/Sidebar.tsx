"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  User,
  SquarePen,
  Users,
  Bookmark,
  ChevronRight,
  type LucideIcon,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { Avatar } from "@/components/ui/Avatar";
import { mockProfiles } from "@/data/mock-profiles";
import { posts } from "@/data/posts";
import {
  loadSavedJobIds,
  subscribeSavedJobsChanged,
} from "@/lib/saved-jobs-storage";
import { cn, focusRing, transitionInteractive } from "@/lib/utils";

function countPostsByAuthor(authorId: string) {
  return posts.filter((p) => p.authorId === authorId).length;
}

const sectionTitle = "text-[13px] font-semibold text-[var(--muted)] uppercase tracking-wider";

export function Sidebar() {
  const { user } = useAuth();
  const profile = user ? mockProfiles.find((p) => p.id === user.id) : null;
  const [savedJobsCount, setSavedJobsCount] = useState(0);

  useEffect(() => {
    function sync() {
      setSavedJobsCount(loadSavedJobIds().size);
    }
    sync();
    return subscribeSavedJobsChanged(sync);
  }, []);

  const postCount = user ? countPostsByAuthor(user.id) : 0;
  const connectionCount = profile?.connectionCount ?? 0;

  const interestTags = useMemo(() => {
    if (profile?.focusAreas?.length) return profile.focusAreas.slice(0, 5);
    if (profile?.skills?.length) return profile.skills.slice(0, 5);
    return ["Ministry", "Community", "Leadership", "Faith & work"];
  }, [profile]);

  if (!user) return null;

  return (
    <aside className="hidden lg:block w-full min-w-0 max-w-[260px]">
      <div className="sticky top-24 space-y-5">
        <div
          className={cn(
            "rounded-2xl bg-[var(--card)] p-7 border border-[var(--border)]/80 [box-shadow:var(--shadow-sm)]",
            transitionInteractive,
            "hover:[box-shadow:var(--shadow-md)] hover:border-[var(--border)]"
          )}
        >
          {/* Profile */}
          <Link
            href={`/profile/${user.id}`}
            className={cn("block group rounded-xl -m-1 p-1", focusRing, transitionInteractive)}
          >
            <div className="flex items-start gap-4">
              <Avatar
                src={profile?.avatar ?? user.avatar}
                name={user.name}
                size="lg"
                className="flex-shrink-0 group-hover:opacity-90 transition-opacity duration-200"
              />
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-[15px] text-[var(--foreground)] truncate group-hover:text-[var(--primary)] transition-colors">
                  {profile?.name ?? user.name}
                </p>
                <p className="text-[13px] text-[var(--muted)] truncate mt-0.5 leading-snug">
                  {profile?.headline ?? "AdventLinked member"}
                </p>
              </div>
            </div>
          </Link>

          {/* Quick actions */}
          <div className="pt-7 mt-7 border-t border-[var(--border)]/60">
            <h2 className={cn(sectionTitle, "mb-3")}>Quick actions</h2>
            <nav className="space-y-0.5" aria-label="Quick actions">
              <QuickAction href={`/profile/${user.id}`} icon={User} label="View profile" />
              <QuickAction href="/profile/edit" icon={SquarePen} label="Edit profile" />
              <QuickAction href="/network" icon={Users} label="My network" />
              <QuickAction href="/jobs?tab=saved" icon={Bookmark} label="Saved opportunities" />
            </nav>
          </div>

          {/* Activity */}
          <div className="pt-7 mt-7 border-t border-[var(--border)]/60">
            <h2 className={cn(sectionTitle, "mb-3")}>Your activity</h2>
            <div
              className={cn(
                "flex rounded-xl border border-[var(--border)]/50 bg-[var(--surface-hover)]/35 p-2.5 gap-0",
                "divide-x divide-[var(--border)]/45"
              )}
            >
              <ActivityStat value={postCount} label="Posts" />
              <ActivityStat value={connectionCount} label="Network" />
              <ActivityStat value={savedJobsCount} label="Saved" />
            </div>
          </div>

          {/* Interests */}
          <div className="pt-7 mt-7 border-t border-[var(--border)]/60">
            <h2 className={cn(sectionTitle, "mb-3")}>Your interests</h2>
            <ul className="flex flex-wrap gap-1.5" aria-label="Focus areas">
              {interestTags.map((tag) => (
                <li key={tag}>
                  <span
                    className={cn(
                      "inline-block text-[12px] font-medium tracking-tight",
                      "px-2.5 py-1 rounded-md",
                      "border border-[var(--border)]/70 bg-[var(--background)]/40 text-[var(--foreground)]"
                    )}
                  >
                    {tag}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </aside>
  );
}

function QuickAction({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: LucideIcon;
  label: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        focusRing,
        "group flex items-center gap-3 w-full rounded-xl px-3 py-2.5 -mx-0.5",
        "text-[14px] font-medium text-[var(--foreground)]",
        transitionInteractive,
        "hover:bg-[var(--surface-hover)]"
      )}
    >
      <Icon className="w-[17px] h-[17px] text-[var(--muted)] flex-shrink-0" strokeWidth={1.5} aria-hidden />
      <span className="flex-1 text-left min-w-0">{label}</span>
      <ChevronRight
        className="w-4 h-4 text-[var(--muted-foreground)] opacity-0 group-hover:opacity-70 transition-opacity flex-shrink-0"
        strokeWidth={1.5}
        aria-hidden
      />
    </Link>
  );
}

function ActivityStat({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-1 min-w-0 flex-col items-center justify-center text-center px-1.5 py-1">
      <p className="text-[17px] font-semibold text-[var(--foreground)] tabular-nums leading-none tracking-tight">
        {value}
      </p>
      <p
        className={cn(
          "mt-1.5 w-full max-w-full text-[10px] font-medium leading-snug text-[var(--muted)]",
          "break-words [overflow-wrap:anywhere] hyphens-auto"
        )}
      >
        {label}
      </p>
    </div>
  );
}
