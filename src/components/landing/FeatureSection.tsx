import { Network, Church, GraduationCap, Building2 } from "lucide-react";

const features = [
  {
    icon: Network,
    title: "Find your people",
    description:
      "Search by role, skills, and region—then open a profile that reads like a person, not a keyword dump.",
  },
  {
    icon: Church,
    title: "Ministry & mission work",
    description:
      "Volunteer roles, partnerships, and causes where your time matches your convictions.",
  },
  {
    icon: GraduationCap,
    title: "Mentors who’ve done the work",
    description:
      "Connect across generations: ask for advice, offer it, or set up something structured.",
  },
  {
    icon: Building2,
    title: "Start something",
    description:
      "Co-founders, collaborators, and advisors for nonprofits, media, health initiatives, and more.",
  },
];

export function FeatureSection() {
  return (
    <section className="py-24 md:py-32 bg-[var(--surface-hover)]/40">
      <div className="max-w-5xl mx-auto px-5">
        <div className="text-center mb-16">
          <h2 className="text-2xl md:text-4xl font-semibold text-[var(--foreground)] tracking-tight">
            What you can do here
          </h2>
          <p className="mt-6 text-[17px] text-[var(--muted)] max-w-2xl mx-auto leading-relaxed">
            One place to discover people, opportunities, and conversations—without the noise of a generic feed.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="flex gap-5 p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)]/80 [box-shadow:var(--shadow-sm)] hover:[box-shadow:var(--shadow-md)] transition-shadow"
            >
              <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-[var(--primary)]/10 flex items-center justify-center">
                <Icon className="w-5 h-5 text-[var(--primary)]" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-semibold text-[16px] text-[var(--foreground)] mb-2">
                  {title}
                </h3>
                <p className="text-[14px] text-[var(--muted)] leading-[1.55]">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
