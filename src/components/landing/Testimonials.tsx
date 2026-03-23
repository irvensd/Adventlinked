import { testimonials } from "@/data/mock-testimonials";
import { Avatar } from "@/components/ui/Avatar";

export function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-[var(--surface-hover)]/40">
      <div className="max-w-5xl mx-auto px-5">
        <div className="text-center mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-[var(--foreground)] tracking-tight">
            From the community
          </h2>
          <p className="mt-4 text-[17px] text-[var(--muted)] max-w-xl mx-auto leading-relaxed">
            Short notes from people who’ve used the network to hire, be hired, and collaborate.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="rounded-2xl bg-[var(--card)] p-8 border border-[var(--border)]/80 [box-shadow:var(--shadow-sm)]"
            >
              <p className="text-[16px] text-[var(--foreground)] leading-[1.65] italic">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-4">
                <Avatar src={t.avatar} name={t.author} size="sm" />
                <div>
                  <p className="font-semibold text-[15px]">{t.author}</p>
                  <p className="text-[13px] text-[var(--muted)]">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
