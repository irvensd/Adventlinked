"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Users,
  Briefcase,
  MessageCircle,
  LayoutGrid,
  Sun,
  Moon,
  Bell,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { cn, focusRing, transitionInteractive, pressable } from "@/lib/utils";

const navLinks = [
  { href: "/feed", label: "Feed", icon: Home },
  { href: "/network", label: "Network", icon: Users },
  { href: "/jobs", label: "Jobs", icon: Briefcase },
  { href: "/messages", label: "Messages", icon: MessageCircle },
  { href: "/groups", label: "Groups", icon: LayoutGrid },
];

export function Navbar() {
  const pathname = usePathname();
  const { user, signOut } = useAuth();
  const { theme, resolvedTheme, setTheme } = useTheme();

  return (
    <header className="border-b border-[var(--border)]/60 bg-[var(--surface)]">
      <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">
        <Link
          href="/"
          className={cn(
            "font-semibold text-[17px] tracking-tight rounded-lg -ml-1 px-1",
            transitionInteractive,
            focusRing
          )}
        >
          <span className="text-[var(--primary)]">AdventLinked</span>
        </Link>

        <nav className="hidden md:flex items-center gap-0.5">
          {navLinks.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 rounded-xl text-[14px] font-medium",
                transitionInteractive,
                focusRing,
                pressable,
                pathname === href
                  ? "text-[var(--primary)] bg-[var(--primary)]/8"
                  : "text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface-hover)]"
              )}
            >
              <Icon className="w-[18px] h-[18px]" strokeWidth={1.5} />
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <Link
            href="/notifications"
            className={cn(
              "p-2.5 rounded-xl",
              transitionInteractive,
              focusRing,
              pressable,
              pathname === "/notifications" && "bg-[var(--primary)]/8 text-[var(--primary)]",
              pathname !== "/notifications" && "hover:bg-[var(--surface-hover)]"
            )}
            aria-label="Notifications"
          >
            <Bell className="w-[18px] h-[18px] text-[var(--muted)]" strokeWidth={1.5} />
          </Link>
          <button
            type="button"
            onClick={() =>
              setTheme(theme === "system" ? "light" : theme === "light" ? "dark" : "system")
            }
            className={cn(
              "p-2.5 rounded-xl hover:bg-[var(--surface-hover)]",
              transitionInteractive,
              focusRing,
              pressable
            )}
            aria-label="Toggle theme"
          >
            {resolvedTheme === "dark" ? (
              <Sun className="w-[18px] h-[18px] text-[var(--muted)]" strokeWidth={1.5} />
            ) : (
              <Moon className="w-[18px] h-[18px] text-[var(--muted)]" strokeWidth={1.5} />
            )}
          </button>

          {user ? (
            <div className="flex items-center gap-3">
              <Link
                href={`/profile/${user.id}`}
                className={cn(
                  "flex items-center gap-2.5 min-w-0 rounded-xl py-1 pr-1 -mr-1",
                  transitionInteractive,
                  focusRing,
                  "hover:opacity-90 active:opacity-80"
                )}
              >
                <Avatar src={user.avatar} name={user.name} size="sm" />
                <span className="hidden sm:inline text-[14px] font-medium truncate">
                  {user.name}
                </span>
              </Link>
              <Button variant="ghost" size="sm" onClick={signOut} className="text-[var(--muted)]">
                Sign out
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/sign-in">
                <Button variant="ghost" size="sm">Sign in</Button>
              </Link>
              <Link href="/sign-up">
                <Button variant="primary" size="sm">Get started</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
