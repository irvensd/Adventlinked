"use client";

import { useEffect, type ReactNode } from "react";

/**
 * Keeps the app in light mode only: strips `dark` from <html> on load
 * (e.g. after a previous session or system preference).
 *
 * Dark mode UI is disabled for now — restore full theme switching by
 * reintroducing the previous ThemeProvider + Navbar toggle if needed.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    document.documentElement.classList.remove("dark");
    try {
      localStorage.removeItem("adventlinked-theme");
    } catch {
      /* ignore */
    }
  }, []);

  return <>{children}</>;
}
