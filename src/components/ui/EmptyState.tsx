import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { cn, focusRing, transitionInteractive, pressableStrong } from "@/lib/utils";

export type EmptyStateAction =
  | { label: string; href: string }
  | { label: string; onClick: () => void };

type EmptyStateProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: EmptyStateAction;
  secondaryAction?: EmptyStateAction;
  /** Tighter layout for sidebars and narrow panels */
  size?: "default" | "compact";
  className?: string;
};

function PrimaryAction({
  action,
  isCompact,
}: {
  action: EmptyStateAction;
  isCompact: boolean;
}) {
  const className = cn(
    "inline-flex items-center justify-center font-semibold rounded-xl",
    transitionInteractive,
    pressableStrong,
    focusRing,
    "bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)]",
    isCompact ? "h-9 px-4 text-[13px]" : "h-11 px-5 text-[14px]"
  );
  if ("href" in action) {
    return (
      <Link href={action.href} className={className}>
        {action.label}
      </Link>
    );
  }
  return (
    <button type="button" onClick={action.onClick} className={className}>
      {action.label}
    </button>
  );
}

function SecondaryAction({ action }: { action: EmptyStateAction }) {
  const className = cn(
    "text-[13px] font-medium text-[var(--primary)] hover:underline underline-offset-4 rounded-sm",
    transitionInteractive,
    focusRing
  );
  if ("href" in action) {
    return (
      <Link href={action.href} className={className}>
        {action.label}
      </Link>
    );
  }
  return (
    <button type="button" onClick={action.onClick} className={className}>
      {action.label}
    </button>
  );
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  secondaryAction,
  size = "default",
  className,
}: EmptyStateProps) {
  const isCompact = size === "compact";

  return (
    <div
      className={cn(
        "flex flex-col items-center text-center",
        isCompact ? "py-6 px-3" : "py-14 px-6",
        !isCompact && "max-w-md mx-auto",
        className
      )}
    >
      <div
        className={cn(
          "flex items-center justify-center rounded-2xl bg-[var(--primary)]/[0.07] text-[var(--primary)] ring-1 ring-[var(--primary)]/10",
          isCompact ? "h-10 w-10 mb-3" : "h-12 w-12 mb-4"
        )}
        aria-hidden
      >
        <Icon className={isCompact ? "w-5 h-5" : "w-6 h-6"} strokeWidth={1.5} />
      </div>
      <h3
        className={cn(
          "font-semibold text-[var(--foreground)] tracking-tight",
          isCompact ? "text-[14px]" : "text-[17px]"
        )}
      >
        {title}
      </h3>
      <p
        className={cn(
          "text-[var(--muted-foreground)] leading-relaxed mt-1.5",
          isCompact ? "text-[12px]" : "text-[14px]"
        )}
      >
        {description}
      </p>
      {(action || secondaryAction) && (
        <div className={cn("flex flex-col sm:flex-row items-center justify-center gap-3", isCompact ? "mt-4" : "mt-6")}>
          {action && <PrimaryAction action={action} isCompact={isCompact} />}
          {secondaryAction && <SecondaryAction action={secondaryAction} />}
        </div>
      )}
    </div>
  );
}
