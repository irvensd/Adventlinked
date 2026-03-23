/**
 * Subtle indicator that the product is running with sample / demo data.
 * Shown at the top of the authenticated app shell.
 */
export function DemoModeBanner() {
  return (
    <div className="border-b border-[var(--border)]/50 bg-[var(--surface)]">
      <div className="max-w-7xl mx-auto px-5 py-1.5">
        <p
          role="status"
          aria-live="polite"
          className="text-center sm:text-left text-[11px] sm:text-[12px] leading-snug text-[var(--muted)]"
        >
          <span className="text-[var(--foreground)]/80">Demo · Sample data</span>{" "}
          <span className="text-[var(--muted-foreground)] hidden md:inline">
            You’re signed in as a preview account.
          </span>
        </p>
      </div>
    </div>
  );
}
