import { cn, transitionInteractive } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
}

export function Card({ className, hover, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-[var(--card)] p-7 border border-[var(--border)]/80",
        "[box-shadow:var(--shadow-sm)]",
        transitionInteractive,
        hover &&
          "hover:bg-[var(--card-hover)] hover:[box-shadow:var(--shadow-md)] hover:border-[var(--border)] cursor-pointer active:scale-[0.998] motion-reduce:active:scale-100",
        className
      )}
      {...props}
    />
  );
}
