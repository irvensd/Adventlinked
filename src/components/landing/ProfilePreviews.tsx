"use client";

import Link from "next/link";
import { mockProfiles } from "@/data/mock-profiles";
import { Avatar } from "@/components/ui/Avatar";

const previewProfiles = mockProfiles.slice(0, 4);

export function ProfilePreviews() {
  return (
    <section className="py-20 md:py-28 overflow-hidden">
      <div className="max-w-5xl mx-auto px-5">
        <div className="text-center mb-14">
          <h2 className="text-2xl md:text-3xl font-semibold text-[var(--foreground)] tracking-tight">
            Who you&apos;ll find
          </h2>
          <p className="mt-4 text-[16px] text-[var(--muted)] max-w-xl mx-auto">
            Operators, clinicians, pastors, builders—profiles with context, not just titles.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {previewProfiles.map((p, i) => (
            <Link
              key={p.id}
              href={`/profile/${p.id}`}
              className={`group rounded-2xl bg-[var(--card)] p-6 border border-[var(--border)]/80 [box-shadow:var(--shadow-sm)] hover:[box-shadow:var(--shadow-md)] transition-all duration-200 ${i % 2 === 0 ? "lg:-mt-4" : "lg:mt-4"}`}
            >
              <Avatar src={p.avatar} name={p.name} size="lg" className="mb-4 group-hover:opacity-90 transition-opacity" />
              <h3 className="font-semibold text-[15px] text-[var(--foreground)] group-hover:text-[var(--primary)] transition-colors">
                {p.name}
              </h3>
              <p className="text-[13px] text-[var(--muted)] mt-1 line-clamp-2">{p.headline}</p>
              {p.isMentor && (
                <span className="inline-block mt-3 text-[11px] font-medium text-[var(--primary)] bg-[var(--primary)]/8 px-2 py-0.5 rounded-md">
                  Open to mentoring
                </span>
              )}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
