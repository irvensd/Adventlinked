import { forwardRef } from "react";
import { cn, transitionInteractive } from "@/lib/utils";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "w-full min-h-[100px] px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[15px] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] leading-relaxed resize-none",
        "focus-visible:outline-none focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/22 focus:border-[var(--primary)] focus-visible:ring-[var(--primary)]/22 focus-visible:border-[var(--primary)]",
        transitionInteractive,
        className
      )}
      {...props}
    />
  )
);
Textarea.displayName = "Textarea";
