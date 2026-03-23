"use client";

import Link from "next/link";
import { Sparkles } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { type Profile } from "@/data/mock-profiles";

export function ConnectionCard({
  profile,
  showMutual,
}: {
  profile: Profile;
  showMutual?: boolean;
}) {
  return (
    <div className="rounded-2xl bg-[var(--card)] p-6 border border-[var(--border)]/80 [box-shadow:var(--shadow-sm)] transition-[box-shadow,border-color,transform] duration-200 ease-out hover:[box-shadow:var(--shadow-md)] hover:border-[var(--border)] active:scale-[0.998] motion-reduce:active:scale-100 group relative">
      {profile.isPromoted && (
        <span className="absolute top-4 right-4 flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)] bg-[var(--accent)]/10 px-2 py-0.5 rounded-md">
          <Sparkles className="w-3 h-3" strokeWidth={2} />
          Spotlight
        </span>
      )}
      <Link href={`/profile/${profile.id}`} className="block">
        <div className="flex flex-col items-center text-center">
          <Avatar
            src={profile.avatar}
            name={profile.name}
            size="lg"
            className="mb-4 group-hover:opacity-90 transition-opacity"
          />
          <h3 className="font-semibold text-[15px] text-[var(--foreground)] group-hover:text-[var(--primary)] transition-colors">
            {profile.name}
          </h3>
          <p className="text-[14px] text-[var(--muted)] mt-1 line-clamp-2 leading-snug">
            {profile.headline}
          </p>
          <p className="text-[13px] text-[var(--muted-foreground)] mt-2">
            {profile.location}
          </p>
          {showMutual && profile.mutualConnections && profile.mutualConnections.length > 0 && (
            <p className="text-[13px] text-[var(--primary)] mt-2 font-medium">
              {profile.mutualConnections.length} mutual connections
            </p>
          )}
        </div>
      </Link>
      <div className="mt-5 flex gap-2">
        <Button size="sm" className="flex-1">Connect</Button>
        <Button variant="outline" size="sm">Message</Button>
      </div>
      {profile.skills.length > 0 && (
        <div className="mt-5 pt-4 border-t border-[var(--border)]/60 flex flex-wrap gap-1.5 justify-center">
          {profile.skills.slice(0, 3).map((skill) => (
            <span key={skill} className="text-[12px] text-[var(--muted)] px-2 py-0.5 rounded-md bg-[var(--surface-hover)]">
              {skill}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
