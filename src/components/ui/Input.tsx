import { forwardRef } from "react";
import { cn, transitionInteractive } from "@/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "h-11 w-full px-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[15px] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)]",
        "focus-visible:outline-none focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/22 focus:border-[var(--primary)] focus-visible:ring-[var(--primary)]/22 focus-visible:border-[var(--primary)]",
        transitionInteractive,
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";
