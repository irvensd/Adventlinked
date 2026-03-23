import Link from "next/link";
import { MapPin, Briefcase, GraduationCap, Heart, Link2, Pencil } from "lucide-react";
import { mockProfiles } from "@/data/mock-profiles";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const profile = mockProfiles.find((p) => p.id === id);
  const isOwnProfile = profile?.id === "user-1";

  if (!profile) {
    return (
      <div className="text-center py-24">
        <p className="text-[15px] text-[var(--muted)]">We couldn’t find that profile.</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Header */}
      <div className="rounded-2xl overflow-hidden border border-[var(--border)]/80 [box-shadow:var(--shadow-sm)]">
        <div className="h-36 md:h-40 bg-gradient-to-br from-[var(--primary)]/15 via-[var(--primary)]/8 to-[var(--secondary)]/20" />
        <div className="bg-[var(--card)] px-6 pb-8 -mt-14 relative">
          <Avatar
            src={profile.avatar}
            name={profile.name}
            size="lg"
            className="border-4 border-[var(--card)] w-28 h-28"
          />
          <div className="mt-6 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6">
            <div>
              <h1 className="text-2xl font-semibold text-[var(--foreground)] tracking-tight">
                {profile.name}
              </h1>
              <p className="text-[15px] text-[var(--primary)] mt-1 font-medium">
                {profile.headline}
              </p>
              <div className="flex items-center gap-2 mt-3 text-[14px] text-[var(--muted)]">
                <MapPin className="w-4 h-4 flex-shrink-0" strokeWidth={1.5} />
                {profile.location}
              </div>
              <p className="text-[13px] text-[var(--muted-foreground)] mt-1">
                {profile.connectionCount} connections
              </p>
            </div>
            <div className="flex gap-2">
              {isOwnProfile ? (
                <Link href="/profile/edit">
                  <Button variant="outline" className="gap-2">
                    <Pencil className="w-4 h-4" strokeWidth={1.5} />
                    Edit profile
                  </Button>
                </Link>
              ) : (
                <>
                  <Button>Connect</Button>
                  <Button variant="outline">Message</Button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Sections */}
      {profile.about && (
        <section>
          <h2 className="text-[13px] font-semibold text-[var(--muted)] uppercase tracking-wider mb-3">About</h2>
          <div className="rounded-2xl bg-[var(--card)] p-6 border border-[var(--border)]/80 [box-shadow:var(--shadow-sm)]">
            <p className="text-[15px] text-[var(--foreground)] leading-[1.65]">
              {profile.about}
            </p>
          </div>
        </section>
      )}

      {profile.experience.length > 0 && (
        <section>
          <h2 className="text-[13px] font-semibold text-[var(--muted)] uppercase tracking-wider mb-3">Experience</h2>
          <div className="rounded-2xl bg-[var(--card)] p-6 border border-[var(--border)]/80 [box-shadow:var(--shadow-sm)] space-y-6">
            {profile.experience.map((exp) => (
              <div key={exp.id} className="pb-6 last:pb-0 border-b border-[var(--border)]/60 last:border-0">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <p className="font-medium text-[var(--foreground)] text-[15px]">{exp.title}</p>
                    <p className="text-[14px] text-[var(--primary)] mt-0.5">{exp.organization}{exp.location ? ` · ${exp.location}` : ""}</p>
                    <p className="text-[13px] text-[var(--muted)] mt-1">
                      {exp.startDate}{exp.current ? " — Present" : exp.endDate ? ` — ${exp.endDate}` : ""}
                    </p>
                  </div>
                  <Badge variant="secondary">{exp.type}</Badge>
                </div>
                {exp.description && (
                  <p className="text-[14px] text-[var(--muted)] mt-3 leading-relaxed">{exp.description}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {profile.education.length > 0 && (
        <section>
          <h2 className="text-[13px] font-semibold text-[var(--muted)] uppercase tracking-wider mb-3">Education</h2>
          <div className="rounded-2xl bg-[var(--card)] p-6 border border-[var(--border)]/80 [box-shadow:var(--shadow-sm)] space-y-5">
            {profile.education.map((edu) => (
              <div key={edu.id}>
                <p className="font-medium text-[var(--foreground)] text-[15px]">{edu.degree}{edu.field ? `, ${edu.field}` : ""}</p>
                <p className="text-[14px] text-[var(--primary)] mt-0.5">{edu.school}</p>
                <p className="text-[13px] text-[var(--muted)] mt-1">{edu.startYear}{edu.endYear ? ` — ${edu.endYear}` : ""}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {profile.ministry.length > 0 && (
        <section>
          <h2 className="text-[13px] font-semibold text-[var(--muted)] uppercase tracking-wider mb-3">Ministry</h2>
          <div className="rounded-2xl bg-[var(--card)] p-6 border border-[var(--border)]/80 [box-shadow:var(--shadow-sm)] space-y-4">
            {profile.ministry.map((m) => (
              <div key={m.id}>
                <p className="font-medium text-[var(--foreground)] text-[15px]">{m.role}</p>
                <p className="text-[14px] text-[var(--primary)]">{m.organization}</p>
                {m.current && <Badge variant="accent" className="mt-2">Current</Badge>}
              </div>
            ))}
          </div>
        </section>
      )}

      {profile.skills.length > 0 && (
        <section>
          <h2 className="text-[13px] font-semibold text-[var(--muted)] uppercase tracking-wider mb-3">Skills</h2>
          <div className="rounded-2xl bg-[var(--card)] p-6 border border-[var(--border)]/80 [box-shadow:var(--shadow-sm)]">
            <div className="flex flex-wrap gap-2">
              {profile.skills.map((skill) => (
                <Badge key={skill} variant="default">{skill}</Badge>
              ))}
            </div>
          </div>
        </section>
      )}

      {profile.projects && profile.projects.length > 0 && (
        <section>
          <h2 className="text-[13px] font-semibold text-[var(--muted)] uppercase tracking-wider mb-3">Projects</h2>
          <div className="rounded-2xl bg-[var(--card)] p-6 border border-[var(--border)]/80 [box-shadow:var(--shadow-sm)] space-y-4">
            {profile.projects.map((proj, i) => (
              <div key={i}>
                <p className="font-medium text-[var(--foreground)] text-[15px]">
                  {proj.name}
                  {proj.url && (
                    <a href={`https://${proj.url}`} target="_blank" rel="noopener noreferrer" className="text-[var(--primary)] text-[14px] ml-2 hover:underline">
                      {proj.url}
                    </a>
                  )}
                </p>
                {proj.description && <p className="text-[14px] text-[var(--muted)] mt-1">{proj.description}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {profile.mutualConnections && profile.mutualConnections.length > 0 && (
        <section>
          <h2 className="text-[13px] font-semibold text-[var(--muted)] uppercase tracking-wider mb-3">You both know</h2>
          <div className="rounded-2xl bg-[var(--card)] p-6 border border-[var(--border)]/80 [box-shadow:var(--shadow-sm)]">
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              {profile.mutualConnections.map((name) => (
                <span key={name} className="text-[14px] text-[var(--primary)] hover:underline cursor-pointer">
                  {name}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
