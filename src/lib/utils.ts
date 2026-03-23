import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Keyboard focus ring — matches primary palette; use on buttons & links */
export const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/25 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]";

/** Standard motion for hovers & state changes */
export const transitionInteractive =
  "transition-[color,background-color,border-color,box-shadow,transform,opacity] duration-200 ease-out";

/** Subtle press feedback (pair with motion-reduce override) */
export const pressable = "active:scale-[0.99] motion-reduce:active:scale-100";

/** Stronger press for primary CTAs */
export const pressableStrong = "active:scale-[0.98] motion-reduce:active:scale-100";
