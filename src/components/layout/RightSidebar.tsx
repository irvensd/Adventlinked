"use client";

import Link from "next/link";
import { Calendar } from "lucide-react";
import { mockProfiles } from "@/data/mock-profiles";
import { mockJobs } from "@/data/mock-jobs";
import { events } from "@/data/events";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { cn, focusRing, transitionInteractive } from "@/lib/utils";

const suggestedConnections = mockProfiles.slice(2, 9).filter((p) => p.id !== "user-1").slice(0, 5);
/** Sidebar preview — empty state shows when there’s nothing scheduled */
const upcomingEvents = events.slice(0, 4);
const featuredOpportunities = mockJobs.filter((job) => job.featured).slice(0, 2);

export function RightSidebar() {
  return (
    <aside className="hidden xl:block w-full min-w-0">
      <div className="sticky top-24 space-y-10 xl:space-y-12">
        <div
          className={cn(
            "rounded-2xl bg-[var(--card)] p-7 border border-[var(--border)]/80 [box-shadow:var(--shadow-sm)]",
            transitionInteractive,
            "hover:[box-shadow:var(--shadow-md)]"
          )}
        >
          <h3 className="text-[13px] font-semibold text-[var(--muted)] uppercase tracking-wider mb-6">
            People you may know
          </h3>
          <div className="space-y-5">
            {suggestedConnections.map((p) => (
              <Link
                key={p.id}
                href={`/profile/${p.id}`}
                className={cn(
                  "flex items-center gap-3 py-2 -mx-2 px-2 rounded-xl hover:bg-[var(--surface-hover)]",
                  transitionInteractive,
                  focusRing,
                  "active:opacity-90"
                )}
              >
                <Avatar src={p.avatar} name={p.name} size="sm" className="flex-shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-[14px] truncate">{p.name}</p>
                  <p className="text-[13px] text-[var(--muted)] truncate">{p.headline}</p>
                </div>
                <Button variant="outline" size="sm" className="flex-shrink-0">
                  Connect
                </Button>
              </Link>
            ))}
          </div>
        </div>

        <div
          className={cn(
            "rounded-2xl bg-[var(--card)] p-7 border border-[var(--border)]/80 [box-shadow:var(--shadow-sm)]",
            transitionInteractive,
            "hover:[box-shadow:var(--shadow-md)]"
          )}
        >
          <h3 className="text-[13px] font-semibold text-[var(--muted)] uppercase tracking-wider mb-6">
            On the calendar
          </h3>
          {upcomingEvents.length > 0 ? (
            <div className="space-y-5">
              {upcomingEvents.map((e) => (
                <div key={e.id} className="py-3 border-b border-[var(--border)]/60 last:border-0 last:pb-0">
                  <p className="font-medium text-[14px]">{e.title}</p>
                  <p className="text-[13px] text-[var(--muted)] mt-0.5">{e.date}</p>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={Calendar}
              size="compact"
              title="No events yet"
              description="When we add sessions and meetups, they’ll show up here."
              action={{ label: "Open feed", href: "/feed" }}
              className="py-4"
            />
          )}
        </div>

        {featuredOpportunities.length > 0 && (
          <div
            className={cn(
              "rounded-2xl bg-[var(--card)] p-7 border border-[var(--border)]/80 [box-shadow:var(--shadow-sm)]",
              transitionInteractive,
              "hover:[box-shadow:var(--shadow-md)]"
            )}
          >
            <h3 className="text-[13px] font-semibold text-[var(--muted)] uppercase tracking-wider mb-6">
              Featured roles
            </h3>
            <div className="space-y-5">
              {featuredOpportunities.map((job) => (
                <Link
                  key={job.id}
                  href="/jobs"
                  className={cn(
                    "block rounded-lg -mx-1 px-1 py-0.5",
                    transitionInteractive,
                    focusRing,
                    "hover:bg-[var(--surface-hover)]/80"
                  )}
                >
                  <p className="font-medium text-[14px] text-[var(--primary)] underline-offset-2 hover:underline">
                    {job.title}
                  </p>
                  <p className="text-[13px] text-[var(--muted)] mt-0.5">
                    {job.organization} · {job.location}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
