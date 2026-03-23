"use client";

import { MapPin, Sparkles } from "lucide-react";
import type { Job } from "@/data/jobs";
import { cn, focusRing, transitionInteractive } from "@/lib/utils";

type Props = {
  jobs: Job[];
  selectedId: string | null;
  onSelect: (id: string) => void;
};

export function FeaturedOpportunities({ jobs, selectedId, onSelect }: Props) {
  if (jobs.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-[var(--accent)]" strokeWidth={1.5} aria-hidden />
        <h2 className="text-[13px] font-semibold text-[var(--muted)] uppercase tracking-wider">
          Featured opportunities
        </h2>
      </div>
      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {jobs.map((job) => {
          const active = selectedId === job.id;
          return (
            <button
              key={job.id}
              type="button"
              onClick={() => onSelect(job.id)}
              className={cn(
                focusRing,
                "text-left rounded-2xl border bg-[var(--card)] p-6 [box-shadow:var(--shadow-sm)]",
                transitionInteractive,
                "hover:[box-shadow:var(--shadow-md)] hover:border-[var(--border)]",
                active
                  ? "border-[var(--primary)]/35 ring-1 ring-[var(--primary)]/15 bg-[var(--primary)]/[0.03]"
                  : "border-[var(--border)]/80"
              )}
            >
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)] mb-2">
                Featured
              </p>
              <p className="font-semibold text-[16px] text-[var(--foreground)] leading-snug tracking-tight line-clamp-2">
                {job.title}
              </p>
              <p className="text-[14px] text-[var(--primary)] font-medium mt-1.5">{job.organization}</p>
              <p className="flex items-center gap-1.5 text-[13px] text-[var(--muted)] mt-2">
                <MapPin className="w-3.5 h-3.5 flex-shrink-0 opacity-80" strokeWidth={1.5} />
                <span className="truncate">{job.location}</span>
              </p>
              {job.highlights && job.highlights.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {job.highlights.slice(0, 2).map((h) => (
                    <span
                      key={h}
                      className="text-[11px] font-medium text-[var(--muted-foreground)] bg-[var(--surface-hover)] px-2 py-0.5 rounded-md border border-[var(--border)]/50"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
