"use client";

import { Suspense, useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { MapPin, Bookmark, Search, Briefcase } from "lucide-react";
import { mockJobs } from "@/data/mock-jobs";
import type { Job, JobRegion } from "@/data/jobs";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { EmptyState } from "@/components/ui/EmptyState";
import { FeaturedOpportunities } from "@/components/jobs/FeaturedOpportunities";
import { cn, focusRing, transitionInteractive } from "@/lib/utils";
import { formatRelativeTime } from "@/lib/format-relative-time";
import {
  SAVED_JOBS_STORAGE_KEY,
  notifySavedJobsChanged,
} from "@/lib/saved-jobs-storage";

const categories = [
  "All",
  "Ministry",
  "Healthcare",
  "Tech",
  "Education",
  "Business",
  "Collaboration",
  "Other",
] as const;

const types = [
  "All",
  "Full-time",
  "Part-time",
  "Volunteer",
  "Contract",
  "Internship",
  "Collaboration",
] as const;

const regions: { value: "All" | JobRegion; label: string }[] = [
  { value: "All", label: "All locations" },
  { value: "remote", label: "Remote" },
  { value: "west", label: "West" },
  { value: "east", label: "East" },
  { value: "south", label: "South" },
  { value: "midwest", label: "Midwest" },
  { value: "mountain", label: "Mountain" },
  { value: "international", label: "International" },
];

function loadSavedIds(): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = localStorage.getItem(SAVED_JOBS_STORAGE_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw) as string[];
    return new Set(Array.isArray(arr) ? arr : []);
  } catch {
    return new Set();
  }
}

function formatJobType(type: string): string {
  return type
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function formatJobCategory(category: string): string {
  return category.charAt(0).toUpperCase() + category.slice(1);
}

function JobsPageContent() {
  const searchParams = useSearchParams();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>("All");
  const [type, setType] = useState<string>("All");
  const [region, setRegion] = useState<"All" | JobRegion>("All");
  const [selectedId, setSelectedId] = useState<string | null>(mockJobs[0]?.id ?? null);
  const [jobsTab, setJobsTab] = useState<"browse" | "saved">("browse");
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    setSavedIds(loadSavedIds());
  }, []);

  useEffect(() => {
    const tab = searchParams.get("tab");
    if (tab === "saved") {
      setJobsTab("saved");
      setSelectedId(null);
    }
  }, [searchParams]);

  function toggleSave(jobId: string) {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(jobId)) next.delete(jobId);
      else next.add(jobId);
      try {
        localStorage.setItem(SAVED_JOBS_STORAGE_KEY, JSON.stringify([...next]));
        notifySavedJobsChanged();
      } catch {
        /* ignore */
      }
      return next;
    });
  }

  const browseFiltered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return mockJobs.filter((j) => {
      const matchSearch =
        !q ||
        j.title.toLowerCase().includes(q) ||
        j.organization.toLowerCase().includes(q) ||
        j.description.toLowerCase().includes(q) ||
        j.location.toLowerCase().includes(q) ||
        j.highlights?.some((h) => h.toLowerCase().includes(q));
      const matchCategory =
        category === "All" || j.category === category.toLowerCase();
      const matchType = type === "All" || j.type === type.toLowerCase();
      const matchRegion = region === "All" || j.region === region;
      return matchSearch && matchCategory && matchType && matchRegion;
    });
  }, [search, category, type, region]);

  const featuredInBrowse = useMemo(
    () => browseFiltered.filter((j) => j.featured).slice(0, 3),
    [browseFiltered]
  );

  const savedJobsList = useMemo(() => {
    return mockJobs.filter((j) => savedIds.has(j.id));
  }, [savedIds]);

  const filtered = jobsTab === "saved" ? savedJobsList : browseFiltered;

  const selected = useMemo(() => {
    if (!selectedId) return filtered[0] ?? undefined;
    const found = filtered.find((j) => j.id === selectedId);
    return found ?? filtered[0];
  }, [selectedId, filtered]);

  const noBrowseResults = jobsTab === "browse" && browseFiltered.length === 0;
  const noSaved = jobsTab === "saved" && savedIds.size === 0;

  const activeFilterCount = useMemo(() => {
    let n = 0;
    if (search.trim()) n++;
    if (category !== "All") n++;
    if (type !== "All") n++;
    if (region !== "All") n++;
    return n;
  }, [search, category, type, region]);

  function clearFilters() {
    setSearch("");
    setCategory("All");
    setType("All");
    setRegion("All");
  }

  return (
    <div className="w-full min-w-0">
      <header className="mb-10 md:mb-12">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="text-[13px] font-semibold text-[var(--muted)] uppercase tracking-wider mb-2">
              Grow beyond your network
            </p>
            <h1 className="text-2xl sm:text-[1.75rem] font-semibold text-[var(--foreground)] tracking-tight">
              Jobs & opportunities
            </h1>
            <p className="text-[15px] text-[var(--muted)] mt-2 max-w-2xl leading-relaxed">
              Faith-aligned roles, ministry openings, and collaboration for entrepreneurs and professionals—curated
              for AdventLinked.
            </p>
          </div>
          {jobsTab === "browse" && browseFiltered.length > 0 && (
            <div className="flex items-center gap-2 text-[13px] text-[var(--muted)] shrink-0">
              <span className="inline-flex h-2 w-2 rounded-full bg-[var(--accent)]/90 animate-pulse" aria-hidden />
              <span>
                <span className="font-medium text-[var(--foreground)]">{browseFiltered.length}</span>{" "}
                {browseFiltered.length === 1 ? "role" : "roles"} match
                {activeFilterCount > 0 ? " your filters" : ""}
              </span>
            </div>
          )}
        </div>
      </header>

      {jobsTab === "browse" && featuredInBrowse.length > 0 && (
        <div className="mb-10 md:mb-12">
          <FeaturedOpportunities
            jobs={featuredInBrowse}
            selectedId={selected?.id ?? null}
            onSelect={(id) => setSelectedId(id)}
          />
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="lg:w-56 flex-shrink-0 space-y-5">
          <div className="relative">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted)]"
              strokeWidth={1.5}
            />
            <Input
              placeholder="Search roles, orgs, or keywords"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-11"
            />
          </div>
          <div className="flex rounded-xl border border-[var(--border)]/70 p-1 bg-[var(--surface-hover)]/40">
            <button
              type="button"
              onClick={() => {
                setJobsTab("browse");
                setSelectedId(mockJobs[0]?.id ?? null);
              }}
              className={cn(
                focusRing,
                "flex-1 py-2 rounded-lg text-[13px] font-medium transition-colors",
                jobsTab === "browse"
                  ? "bg-[var(--card)] text-[var(--foreground)] shadow-sm"
                  : "text-[var(--muted)] hover:text-[var(--foreground)]"
              )}
            >
              Browse
            </button>
            <button
              type="button"
              onClick={() => {
                setJobsTab("saved");
                setSelectedId(null);
              }}
              className={cn(
                focusRing,
                "flex-1 py-2 rounded-lg text-[13px] font-medium transition-colors",
                jobsTab === "saved"
                  ? "bg-[var(--card)] text-[var(--foreground)] shadow-sm"
                  : "text-[var(--muted)] hover:text-[var(--foreground)]"
              )}
            >
              Saved
            </button>
          </div>
          <div>
            <h3 className="text-[13px] font-semibold text-[var(--muted)] uppercase tracking-wider mb-2">Category</h3>
            <div className="space-y-0.5">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  className={cn(
                    focusRing,
                    "block w-full text-left px-3 py-2 rounded-lg text-[14px] transition-colors",
                    category === c
                      ? "text-[var(--primary)] bg-[var(--primary)]/8 font-medium"
                      : "text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface-hover)]"
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-[13px] font-semibold text-[var(--muted)] uppercase tracking-wider mb-2">Location</h3>
            <div className="space-y-0.5 max-h-[220px] overflow-y-auto pr-1">
              {regions.map((r) => (
                <button
                  key={r.value}
                  type="button"
                  onClick={() => setRegion(r.value)}
                  className={cn(
                    focusRing,
                    "block w-full text-left px-3 py-2 rounded-lg text-[14px] transition-colors",
                    region === r.value
                      ? "text-[var(--primary)] bg-[var(--primary)]/8 font-medium"
                      : "text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface-hover)]"
                  )}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-[13px] font-semibold text-[var(--muted)] uppercase tracking-wider mb-2">Type</h3>
            <div className="space-y-0.5">
              {types.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setType(t)}
                  className={cn(
                    focusRing,
                    "block w-full text-left px-3 py-2 rounded-lg text-[14px] transition-colors",
                    type === t
                      ? "text-[var(--primary)] bg-[var(--primary)]/8 font-medium"
                      : "text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface-hover)]"
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <div className="flex-1 flex flex-col lg:flex-row gap-6 min-w-0">
          {noSaved ? (
            <div className="flex-1 rounded-2xl border border-[var(--border)]/70 bg-[var(--card)] [box-shadow:var(--shadow-sm)] min-h-[420px] flex items-center justify-center">
              <EmptyState
                icon={Bookmark}
                title="No saved roles yet"
                description="Save listings to compare orgs and revisit before you apply."
                action={{
                  label: "Browse all roles",
                  onClick: () => {
                    setJobsTab("browse");
                    setSelectedId(mockJobs[0]?.id ?? null);
                  },
                }}
                secondaryAction={{ label: "Open feed", href: "/feed" }}
              />
            </div>
          ) : noBrowseResults ? (
            <div className="flex-1 rounded-2xl border border-[var(--border)]/70 bg-[var(--card)] [box-shadow:var(--shadow-sm)] min-h-[420px] flex items-center justify-center">
              <EmptyState
                icon={Search}
                title="No matches"
                description="Try another location or category—or reset filters to see everything."
                action={{
                  label: "Clear filters",
                  onClick: clearFilters,
                }}
              />
            </div>
          ) : (
            <>
              <div className="lg:w-72 flex-shrink-0 space-y-3 max-h-[calc(100vh-10rem)] overflow-y-auto pr-2">
                {filtered.map((job) => (
                  <JobListRow
                    key={job.id}
                    job={job}
                    active={selected?.id === job.id}
                    onSelect={() => setSelectedId(job.id)}
                  />
                ))}
              </div>

              {selected && (
                <JobDetailPanel
                  job={selected}
                  saved={savedIds.has(selected.id)}
                  onToggleSave={() => toggleSave(selected.id)}
                />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function JobListRow({
  job,
  active,
  onSelect,
}: {
  job: Job;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        focusRing,
        "w-full text-left p-4 rounded-2xl transition-all duration-200 relative border [box-shadow:var(--shadow-sm)]",
        transitionInteractive,
        active
          ? "bg-[var(--primary)]/[0.05] border-[var(--primary)]/25 ring-1 ring-[var(--primary)]/10"
          : "bg-[var(--card)] border-[var(--border)]/70 hover:[box-shadow:var(--shadow-md)] hover:border-[var(--border)]/90",
        job.featured && !active && "border-l-[3px] border-l-[var(--accent)]/80"
      )}
    >
      {job.featured && (
        <span className="absolute top-3.5 right-3.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)]">
          Featured
        </span>
      )}
      <p className="font-semibold text-[15px] text-[var(--foreground)] tracking-tight line-clamp-2 pr-14">{job.title}</p>
      <p className="text-[14px] text-[var(--primary)] font-medium truncate mt-0.5">{job.organization}</p>
      <p className="flex items-center gap-1.5 text-[13px] text-[var(--muted)] mt-2">
        <MapPin className="w-3.5 h-3.5 flex-shrink-0 opacity-85" strokeWidth={1.5} />
        <span className="truncate">{job.location}</span>
      </p>
      {job.highlights && job.highlights.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-2.5">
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
      <div className="flex gap-1.5 mt-3 flex-wrap">
        <Badge variant="secondary">{formatJobType(job.type)}</Badge>
        <Badge variant="accent">{formatJobCategory(job.category)}</Badge>
      </div>
    </button>
  );
}

function JobDetailPanel({
  job,
  saved,
  onToggleSave,
}: {
  job: Job;
  saved: boolean;
  onToggleSave: () => void;
}) {
  return (
    <div className="flex-1 min-w-0 rounded-2xl bg-[var(--card)] p-6 sm:p-8 border border-[var(--border)]/70 [box-shadow:var(--shadow-sm)] transition-[box-shadow] duration-200">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-xl font-semibold text-[var(--foreground)] tracking-tight">{job.title}</h2>
            {job.featured && (
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)] bg-[var(--accent)]/10 px-2 py-0.5 rounded-md">
                Featured
              </span>
            )}
          </div>
          <p className="text-[15px] text-[var(--primary)] font-medium mt-1">{job.organization}</p>
          <div className="flex flex-wrap gap-2 mt-3">
            <Badge variant="default">{formatJobType(job.type)}</Badge>
            <Badge variant="accent">{formatJobCategory(job.category)}</Badge>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onToggleSave}
            className={cn(
              focusRing,
              "h-10 px-4 rounded-xl border text-[14px] font-medium transition-colors inline-flex items-center gap-2",
              saved
                ? "border-[var(--primary)]/40 bg-[var(--primary)]/[0.08] text-[var(--primary)]"
                : "border-[var(--border)] hover:bg-[var(--surface-hover)]"
            )}
          >
            <Bookmark className={cn("w-4 h-4", saved && "fill-[var(--primary)]/20")} strokeWidth={1.5} />
            {saved ? "Saved" : "Save"}
          </button>
          <button
            type="button"
            className={cn(
              focusRing,
              "h-10 px-5 rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)] text-[14px] font-medium hover:bg-[var(--primary-hover)] transition-colors"
            )}
          >
            Apply
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-5 text-[14px] text-[var(--muted)]">
        <span className="inline-flex items-center gap-2">
          <MapPin className="w-4 h-4 flex-shrink-0" strokeWidth={1.5} />
          {job.location}
        </span>
        <span className="text-[var(--border)] hidden sm:inline" aria-hidden>
          ·
        </span>
        <span>Posted {formatRelativeTime(job.postedAt)}</span>
        {job.applicants !== undefined && (
          <>
            <span className="text-[var(--border)] hidden sm:inline" aria-hidden>
              ·
            </span>
            <span>{job.applicants} applicants</span>
          </>
        )}
      </div>

      {job.highlights && job.highlights.length > 0 && (
        <div className="mt-6">
          <h3 className="text-[13px] font-semibold text-[var(--muted)] uppercase tracking-wider mb-2">Highlights</h3>
          <div className="flex flex-wrap gap-2">
            {job.highlights.map((h) => (
              <span
                key={h}
                className="text-[13px] font-medium text-[var(--foreground)] bg-[var(--surface-hover)] px-3 py-1.5 rounded-lg border border-[var(--border)]/60"
              >
                {h}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="mt-8 pt-6 border-t border-[var(--border)]/60">
        <div className="flex items-start gap-3 mb-4">
          <Briefcase className="w-5 h-5 text-[var(--muted)] mt-0.5 flex-shrink-0" strokeWidth={1.5} />
          <div>
            <h3 className="text-[13px] font-semibold text-[var(--muted)] uppercase tracking-wider mb-1">About the role</h3>
            <p className="text-[13px] text-[var(--muted)]">Listed by {job.postedBy}</p>
          </div>
        </div>
        <p className="text-[15px] text-[var(--foreground)] leading-[1.65] whitespace-pre-wrap">{job.description}</p>
      </div>
    </div>
  );
}

function JobsPageFallback() {
  return (
    <div className="w-full min-w-0 animate-pulse space-y-8" aria-hidden>
      <div className="h-20 rounded-2xl bg-[var(--surface-hover)]" />
      <div className="h-[480px] rounded-2xl bg-[var(--surface-hover)]" />
    </div>
  );
}

export default function JobsPage() {
  return (
    <Suspense fallback={<JobsPageFallback />}>
      <JobsPageContent />
    </Suspense>
  );
}
