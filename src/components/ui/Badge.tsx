import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "secondary" | "accent";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-md text-[12px] font-medium tracking-tight",
        variant === "default" && "bg-[var(--primary)]/8 text-[var(--primary)]",
        variant === "secondary" && "bg-[var(--secondary)]/60 text-[var(--muted)]",
        variant === "accent" && "bg-[var(--accent)]/12 text-[var(--accent)]",
        className
      )}
      {...props}
    />
  );
}
