"use client";

import { useState } from "react";
import { ConnectionCard } from "@/components/network/ConnectionCard";
import { mockProfiles } from "@/data/mock-profiles";
import { Input } from "@/components/ui/Input";
import { Search } from "lucide-react";

const filters = [
  "All",
  "Healthcare",
  "Ministry",
  "Tech",
  "Business",
  "Education",
];

export default function NetworkPage() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = mockProfiles.filter((p) => {
    const matchesSearch =
      !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.headline.toLowerCase().includes(search.toLowerCase()) ||
      p.skills.some((s) => s.toLowerCase().includes(search.toLowerCase()));
    return matchesSearch;
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-[var(--foreground)] tracking-tight">
          People
        </h1>
        <p className="text-[15px] text-[var(--muted)] mt-1">
          Search by name, role, or skill—then open a full profile
        </p>
      </div>

      <div className="space-y-5">
        <div className="relative max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted)]" strokeWidth={1.5} />
          <Input
            placeholder="Name, headline, or skill"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-11"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-[13px] font-medium transition-colors ${
                activeFilter === f
                  ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                  : "text-[var(--muted)] bg-[var(--surface-hover)] hover:text-[var(--foreground)]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {filtered.slice(1).map((profile) => (
          <ConnectionCard key={profile.id} profile={profile} showMutual />
        ))}
      </div>
    </div>
  );
}
