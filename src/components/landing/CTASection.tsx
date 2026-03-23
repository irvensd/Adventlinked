import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function CTASection() {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)]/10 via-transparent to-[var(--secondary)]/10" />
      <div className="relative max-w-3xl mx-auto px-5 text-center">
        <h2 className="text-3xl md:text-4xl font-semibold text-[var(--foreground)] tracking-tight">
          Set up your profile
        </h2>
        <p className="mt-6 text-[18px] text-[var(--muted)] leading-relaxed">
          Free to join. Takes about a minute. No card required.
        </p>
        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/sign-up">
            <Button size="lg" className="gap-2 group h-14 px-8 text-[16px] font-semibold">
              Get started
              <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
