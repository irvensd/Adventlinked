import { Users, Briefcase, Heart, Sparkles } from "lucide-react";

const values = [
  {
    icon: Users,
    title: "People who get the overlap",
    description:
      "Faith and career aren’t a contradiction here—share wins, ask honest questions, and skip re-explaining your schedule and priorities every time.",
  },
  {
    icon: Briefcase,
    title: "Roles that fit your values",
    description:
      "Openings and projects from hospitals, schools, ministries, and mission-driven orgs—posted by people in the same ecosystem.",
  },
  {
    icon: Heart,
    title: "Built for real collaboration",
    description:
      "Prayer requests, mentorship, and project tags when you need them—without turning your feed into a bulletin board.",
  },
  {
    icon: Sparkles,
    title: "Room to grow",
    description:
      "Whether you’re hiring, pivoting, or planting something new—there’s space to find partners who’ll actually reply.",
  },
];

export function ValueProposition() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-5">
        <div className="text-center mb-20">
          <h2 className="text-2xl md:text-4xl font-semibold text-[var(--foreground)] tracking-tight">
            Built for how you actually work
          </h2>
          <p className="mt-6 text-[17px] text-[var(--muted)] max-w-2xl mx-auto leading-relaxed">
            AdventLinked is for professionals who want a network that respects both résumés and convictions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="p-8 rounded-2xl bg-[var(--card)] border border-[var(--border)]/80 [box-shadow:var(--shadow-sm)] hover:[box-shadow:var(--shadow-md)] transition-all duration-200"
            >
              <div className="w-12 h-12 rounded-xl bg-[var(--primary)]/10 flex items-center justify-center mb-6">
                <Icon className="w-6 h-6 text-[var(--primary)]" strokeWidth={1.5} />
              </div>
              <h3 className="font-semibold text-[17px] text-[var(--foreground)] mb-3">
                {title}
              </h3>
              <p className="text-[15px] text-[var(--muted)] leading-[1.6]">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
