"use client";

import { useState } from "react";
import { Users } from "lucide-react";
import { mockGroups } from "@/data/mock-groups";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";

export default function GroupsPage() {
  const [joined, setJoined] = useState<Set<string>>(new Set());

  const joinedGroups = mockGroups.filter((g) => joined.has(g.id));
  const otherGroups = mockGroups.filter((g) => !joined.has(g.id));

  function toggleJoin(id: string) {
    setJoined((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-semibold text-[var(--foreground)] tracking-tight">
          Groups
        </h1>
        <p className="text-[15px] text-[var(--muted)] mt-1">
          Communities by industry, calling, and interest
        </p>
      </div>

      <section>
          <h2 className="text-[13px] font-semibold text-[var(--muted)] uppercase tracking-wider mb-4">
          Your memberships
        </h2>
        {joinedGroups.length > 0 ? (
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {joinedGroups.map((group) => (
              <div
                key={group.id}
                className="rounded-2xl bg-[var(--card)] p-6 border border-[var(--border)]/80 [box-shadow:var(--shadow-sm)] hover:[box-shadow:var(--shadow-md)] transition-[box-shadow,border-color] duration-200 ease-out"
              >
                <div className="flex flex-col gap-4">
                  <div>
                    <h3 className="font-semibold text-[15px] text-[var(--foreground)]">
                      {group.name}
                    </h3>
                    <p className="text-[14px] text-[var(--muted)] mt-1 line-clamp-2 leading-snug">
                      {group.description}
                    </p>
                    <p className="text-[13px] text-[var(--muted-foreground)] mt-3">
                      {group.memberCount.toLocaleString()} members · {group.category}
                    </p>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => toggleJoin(group.id)}>
                    Leave
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[var(--border)]/70 bg-[var(--card)] [box-shadow:var(--shadow-sm)] min-h-[280px] flex items-center justify-center px-4">
            <EmptyState
              icon={Users}
              title="No groups yet"
              description="Join a group to follow threads, share files, and meet people in your lane."
              action={{ label: "See communities", href: "#discover" }}
              secondaryAction={{ label: "Back to feed", href: "/feed" }}
            />
          </div>
        )}
      </section>

      <section id="discover">
        <h2 className="text-[13px] font-semibold text-[var(--muted)] uppercase tracking-wider mb-4">
          Explore
        </h2>
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {otherGroups.map((group) => (
            <div
              key={group.id}
              className="rounded-2xl bg-[var(--card)] p-6 border border-[var(--border)]/80 [box-shadow:var(--shadow-sm)] hover:[box-shadow:var(--shadow-md)] transition-[box-shadow,border-color] duration-200 ease-out"
            >
              <div className="flex flex-col gap-4">
                <div>
                  <h3 className="font-semibold text-[15px] text-[var(--foreground)]">
                    {group.name}
                  </h3>
                  <p className="text-[14px] text-[var(--muted)] mt-1 line-clamp-2 leading-snug">
                    {group.description}
                  </p>
                  <p className="text-[13px] text-[var(--muted-foreground)] mt-3">
                    {group.memberCount.toLocaleString()} members · {group.category}
                  </p>
                </div>
                <Button size="sm" onClick={() => toggleJoin(group.id)}>
                  Join
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
