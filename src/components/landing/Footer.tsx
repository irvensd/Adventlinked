import Link from "next/link";

const links = [
  { href: "/feed", label: "Feed" },
  { href: "/network", label: "Network" },
  { href: "/jobs", label: "Jobs" },
  { href: "/groups", label: "Groups" },
];

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)]/60 py-14 mt-auto">
      <div className="max-w-6xl mx-auto px-5 flex flex-col md:flex-row items-center justify-between gap-6">
        <Link href="/" className="font-semibold text-[15px] text-[var(--primary)]">
          AdventLinked
        </Link>
        <nav className="flex gap-8">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="text-[14px] text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="max-w-6xl mx-auto px-5 mt-6 text-center md:text-left">
        <p className="text-[13px] text-[var(--muted-foreground)]">
          © {new Date().getFullYear()} AdventLinked · Professional network for the Adventist community
        </p>
      </div>
    </footer>
  );
}
