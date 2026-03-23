/** Shared relative labels for posts and comments (baseline: “today” in user’s locale). */
export function formatRelativeTime(dateStr: string): string {
  const d = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffMins = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

  const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startPost = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const dayDiff = Math.round((startToday.getTime() - startPost.getTime()) / 86400000);

  if (diffMs < 0) {
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  }

  if (dayDiff === 0) {
    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    return `${diffHours}h ago`;
  }
  if (dayDiff === 1) return "Yesterday";
  if (dayDiff > 1 && dayDiff < 7) return `${dayDiff}d ago`;
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}
