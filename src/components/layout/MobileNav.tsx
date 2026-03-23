"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Users, Briefcase, MessageCircle, LayoutGrid } from "lucide-react";
import { cn, focusRing, transitionInteractive } from "@/lib/utils";

const navLinks = [
  { href: "/feed", label: "Feed", icon: Home },
  { href: "/network", label: "Network", icon: Users },
  { href: "/jobs", label: "Jobs", icon: Briefcase },
  { href: "/messages", label: "Messages", icon: MessageCircle },
  { href: "/groups", label: "Groups", icon: LayoutGrid },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-[var(--border)]/60 bg-[var(--surface)]">
      <div className="flex items-center justify-around h-16 px-2 safe-area-pb">
        {navLinks.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex flex-col items-center justify-center flex-1 py-2 rounded-xl min-w-0",
              transitionInteractive,
              focusRing,
              "active:opacity-80 motion-reduce:active:opacity-100",
              pathname === href
                ? "text-[var(--primary)]"
                : "text-[var(--muted)] hover:text-[var(--foreground)]"
            )}
          >
            <Icon className="w-5 h-5" strokeWidth={1.5} />
            <span className="text-[11px] mt-1 font-medium truncate max-w-full">{label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
