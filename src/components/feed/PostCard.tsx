"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ThumbsUp,
  MessageCircle,
  Heart,
  Sparkles,
  ChevronDown,
  HandHeart,
} from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { cn, focusRing, pressableStrong, transitionInteractive } from "@/lib/utils";
import { formatRelativeTime } from "@/lib/format-relative-time";
import { type Post } from "@/data/mock-posts";

type ReactionType = "like" | "celebrate" | "support" | "pray";

const postTypeLabels: Record<string, string> = {
  standard: "Update",
  prayer: "Prayer",
  opportunity: "Opening",
  collaboration: "Collaboration",
};

/** Shorter badge copy for prayer — calmer than “Prayer request” in the pill */
const prayerBadgeLabel = "Prayer";

export function PostCard({ post }: { post: Post }) {
  const [reactions, setReactions] = useState(post.reactions);
  const [userReaction, setUserReaction] = useState<ReactionType | undefined>(post.userReaction);
  const [commentsOpen, setCommentsOpen] = useState(false);

  const previewComments = post.comments ?? [];
  const hasCommentThread = post.commentCount > 0 || previewComments.length > 0;

  function toggleComments() {
    if (!hasCommentThread) return;
    setCommentsOpen((open) => !open);
  }

  const totalReactions =
    (reactions.like ?? 0) + (reactions.celebrate ?? 0) + (reactions.support ?? 0) + (reactions.pray ?? 0);

  function handleReaction(type: ReactionType) {
    if (userReaction === type) {
      setUserReaction(undefined);
      setReactions((r) => ({ ...r, [type]: Math.max(0, (r[type] ?? 0) - 1) }));
    } else {
      if (userReaction) {
        setReactions((r) => ({ ...r, [userReaction]: Math.max(0, (r[userReaction] ?? 0) - 1) }));
      }
      setUserReaction(type);
      setReactions((r) => ({ ...r, [type]: (r[type] ?? 0) + 1 }));
    }
  }

  const isPrayer = post.type === "prayer";

  return (
    <article
      className={cn(
        "rounded-2xl bg-[var(--card)] p-7 sm:p-8 border [box-shadow:var(--shadow-sm)]",
        "transition-[box-shadow,border-color,background-color] duration-200 ease-out",
        "border-[var(--border)]/70",
        !isPrayer && "hover:[box-shadow:var(--shadow-md)] hover:border-[var(--border)]/90",
        isPrayer &&
          cn(
            "border-[var(--primary)]/22 bg-gradient-to-b from-[var(--primary)]/[0.06] via-[var(--card)] to-[var(--card)]",
            "shadow-[0_0_0_1px_rgba(26,61,47,0.06),var(--shadow-sm)]",
            "ring-1 ring-inset ring-[var(--primary)]/[0.07]"
          )
      )}
    >
      {/* Post type row — prayer uses softer badge + optional accent */}
      <div
        className={cn(
          "flex flex-wrap items-center gap-2 mb-7",
          isPrayer &&
            "rounded-xl border border-[var(--primary)]/10 bg-[var(--primary)]/[0.035] px-3 py-2.5"
        )}
      >
        <span
          className={cn(
            "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em]",
            post.type === "prayer" &&
              "gap-1.5 border-[var(--primary)]/16 bg-[var(--primary)]/[0.05] text-[var(--primary)] font-medium normal-case tracking-normal px-2.5 py-1 text-[11px]",
            post.type === "opportunity" &&
              "border-[var(--accent)]/25 bg-[var(--accent)]/10 text-[var(--accent)]",
            post.type === "collaboration" &&
              "border-[var(--border)]/80 bg-[var(--surface-hover)]/80 text-[var(--muted-foreground)]",
            post.type === "standard" &&
              "border-[var(--border)]/70 bg-[var(--surface-hover)]/50 text-[var(--muted-foreground)]"
          )}
        >
          {post.type === "prayer" ? (
            <>
              <Heart
                className="w-3.5 h-3.5 text-[var(--primary)]/85 shrink-0"
                strokeWidth={2}
                aria-hidden
              />
              {prayerBadgeLabel}
            </>
          ) : (
            (postTypeLabels[post.type] ?? post.type)
          )}
        </span>
        {post.authorIsMentor && (
          <span className="inline-flex items-center gap-1 rounded-full border border-[var(--primary)]/20 bg-[var(--primary)]/[0.06] px-2 py-0.5 text-[10px] font-medium text-[var(--primary)]">
            <Sparkles className="w-3 h-3 shrink-0 opacity-90" strokeWidth={2} />
            Mentor
          </span>
        )}
      </div>

      {/* Author block — name primary; role & time de-emphasized */}
      <header className="flex gap-4 sm:gap-5">
        <Link href={`/profile/${post.authorId}`} className="flex-shrink-0 self-start">
          <Avatar
            src={post.authorAvatar}
            name={post.authorName}
            size="md"
            className={cn(
              "hover:opacity-90 transition-opacity ring-2",
              isPrayer ? "ring-[var(--primary)]/18" : "ring-[var(--border)]/30"
            )}
          />
        </Link>
        <div className="min-w-0 flex-1 pt-0.5">
          <Link href={`/profile/${post.authorId}`} className="group block">
            <span className="text-[17px] font-semibold tracking-tight text-[var(--foreground)] group-hover:text-[var(--primary)] transition-colors">
              {post.authorName}
            </span>
          </Link>
          <p className="mt-1 text-[13px] font-normal leading-snug text-[var(--muted-foreground)]">
            {post.authorHeadline}
          </p>
          <p className="mt-1.5 text-[11px] font-medium tabular-nums text-[var(--muted-foreground)]/70">
            {formatRelativeTime(post.createdAt)}
          </p>
        </div>
      </header>

      <div
        className={cn(
          "my-8 h-px w-full",
          isPrayer
            ? "bg-gradient-to-r from-transparent via-[var(--primary)]/18 to-transparent"
            : "bg-[var(--border)]/35"
        )}
        aria-hidden
      />

      <div className="text-[15px] text-[var(--foreground)] leading-[1.75] tracking-[-0.01em] whitespace-pre-wrap [overflow-wrap:anywhere]">
        {post.content}
      </div>

      {post.collaborationTags && post.collaborationTags.length > 0 && (
        <div className="mt-8 flex flex-wrap gap-2">
          {post.collaborationTags.map((tag) => (
            <span
              key={tag}
              className={cn(
                "inline-flex items-center rounded-md border px-2.5 py-1 text-[11px] font-medium",
                isPrayer
                  ? "border-[var(--primary)]/14 bg-[var(--primary)]/[0.04] text-[var(--muted-foreground)]"
                  : "border-[var(--border)]/50 bg-[var(--surface-hover)]/40 text-[var(--muted-foreground)]"
              )}
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {post.imageUrl && (
        <div className="mt-8 rounded-xl overflow-hidden bg-[var(--surface-hover)] aspect-video ring-1 ring-[var(--border)]/30" />
      )}

      <div
        className={cn(
          "mt-9 flex items-center justify-between gap-4 flex-wrap border-t pt-7",
          isPrayer ? "border-[var(--primary)]/12" : "border-[var(--border)]/45"
        )}
      >
        <div className="flex items-center gap-4 text-[12px] font-medium text-[var(--muted-foreground)]">
          {totalReactions > 0 && (
            <span>
              {totalReactions}{" "}
              {isPrayer
                ? totalReactions === 1
                  ? "response"
                  : "responses"
                : totalReactions === 1
                  ? "reaction"
                  : "reactions"}
            </span>
          )}
          {post.commentCount > 0 && (
            <button
              type="button"
              onClick={toggleComments}
              className={cn(
                "inline-flex items-center gap-1 rounded-md px-1 -mx-1 py-0.5",
                transitionInteractive,
                focusRing,
                pressableStrong,
                "hover:text-[var(--foreground)]",
                commentsOpen && "text-[var(--primary)]"
              )}
              aria-expanded={commentsOpen}
              aria-controls={`comments-${post.id}`}
            >
              {post.commentCount} {post.commentCount === 1 ? "comment" : "comments"}
              <ChevronDown
                className={cn(
                  "w-3.5 h-3.5 opacity-70 transition-transform duration-200",
                  commentsOpen && "rotate-180"
                )}
                aria-hidden
              />
            </button>
          )}
        </div>
        <div className="flex items-center gap-0.5 flex-wrap sm:gap-1">
          {isPrayer ? (
            <>
              {/* Prayer: Support-first; no Like — aligns with care-oriented responses */}
              <button
                type="button"
                onClick={() => handleReaction("support")}
                className={cn(
                  "flex items-center gap-2 px-3.5 py-2 rounded-xl text-[13px] font-semibold",
                  transitionInteractive,
                  focusRing,
                  pressableStrong,
                  userReaction === "support"
                    ? "text-[var(--primary)] bg-[var(--primary)]/12 ring-1 ring-[var(--primary)]/25"
                    : "text-[var(--foreground)]/90 bg-[var(--primary)]/[0.06] hover:bg-[var(--primary)]/10 border border-[var(--primary)]/15"
                )}
              >
                <HandHeart className="w-4 h-4 shrink-0" strokeWidth={2} />
                Support
              </button>
              <button
                type="button"
                onClick={() => handleReaction("pray")}
                className={cn(
                  "flex items-center gap-2 px-3 py-2 rounded-xl text-[13px] font-medium",
                  transitionInteractive,
                  focusRing,
                  pressableStrong,
                  userReaction === "pray"
                    ? "text-[var(--primary)] bg-[var(--primary)]/10"
                    : "text-[var(--muted-foreground)] hover:text-[var(--primary)] hover:bg-[var(--primary)]/[0.06]"
                )}
              >
                <Heart className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                Pray
              </button>
              <button
                type="button"
                onClick={toggleComments}
                disabled={!hasCommentThread}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-2 rounded-xl text-[13px] font-medium",
                  transitionInteractive,
                  focusRing,
                  pressableStrong,
                  hasCommentThread
                    ? cn(
                        "text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--surface-hover)]",
                        commentsOpen && "text-[var(--primary)] bg-[var(--primary)]/8"
                      )
                    : "text-[var(--muted-foreground)]/50 cursor-not-allowed"
                )}
                aria-expanded={commentsOpen}
                aria-controls={hasCommentThread ? `comments-${post.id}` : undefined}
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                Comment
                <ChevronDown
                  className={cn(
                    "w-4 h-4 opacity-70 transition-transform duration-200",
                    commentsOpen && "rotate-180"
                  )}
                  aria-hidden
                />
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => handleReaction("like")}
                className={cn(
                  "flex items-center gap-2 px-3 py-2 rounded-lg text-[13px] font-medium",
                  transitionInteractive,
                  focusRing,
                  pressableStrong,
                  userReaction === "like"
                    ? "text-[var(--primary)] bg-[var(--primary)]/8"
                    : "text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface-hover)]"
                )}
              >
                <ThumbsUp className="w-4 h-4" strokeWidth={1.5} />
                Like
              </button>
              <button
                type="button"
                onClick={() => handleReaction("support")}
                className={cn(
                  "flex items-center gap-2 px-3 py-2 rounded-lg text-[13px] font-medium",
                  transitionInteractive,
                  focusRing,
                  pressableStrong,
                  userReaction === "support"
                    ? "text-[var(--primary)] bg-[var(--primary)]/8"
                    : "text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface-hover)]"
                )}
              >
                <HandHeart className="w-4 h-4" strokeWidth={1.5} />
                Support
              </button>
              <button
                type="button"
                onClick={toggleComments}
                disabled={!hasCommentThread}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-2 rounded-lg text-[13px] font-medium",
                  transitionInteractive,
                  focusRing,
                  pressableStrong,
                  hasCommentThread
                    ? cn(
                        "text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface-hover)]",
                        commentsOpen && "text-[var(--primary)] bg-[var(--primary)]/8"
                      )
                    : "text-[var(--muted)]/50 cursor-not-allowed"
                )}
                aria-expanded={commentsOpen}
                aria-controls={hasCommentThread ? `comments-${post.id}` : undefined}
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                Comment
                <ChevronDown
                  className={cn(
                    "w-4 h-4 opacity-70 transition-transform duration-200",
                    commentsOpen && "rotate-180"
                  )}
                  aria-hidden
                />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Collapsible comment thread — hidden until Comment / count is toggled */}
      {commentsOpen && hasCommentThread && (
        <div
          id={`comments-${post.id}`}
          className={cn(
            "mt-7 border-t pt-7",
            isPrayer ? "border-[var(--primary)]/12" : "border-[var(--border)]/40"
          )}
          role="region"
          aria-label="Comments"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--muted-foreground)] mb-5">
            Comments
          </p>
          {previewComments.length > 0 ? (
            <>
              <ul className="space-y-4">
                {previewComments.map((c) => (
                  <li key={c.id} className="flex gap-3">
                    <Link
                      href={`/profile/${c.authorId}`}
                      className="flex-shrink-0 pt-0.5"
                    >
                      <Avatar
                        src={c.authorAvatar}
                        name={c.authorName}
                        size="sm"
                        className="opacity-90 hover:opacity-100 transition-opacity"
                      />
                    </Link>
                    <div className="min-w-0 flex-1 rounded-xl border border-[var(--border)]/40 bg-[var(--surface-hover)]/35 px-3 py-2.5">
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <Link
                          href={`/profile/${c.authorId}`}
                          className="text-[13px] font-medium text-[var(--foreground)]/90 hover:text-[var(--primary)] transition-colors"
                        >
                          {c.authorName}
                        </Link>
                        <span className="text-[11px] text-[var(--muted-foreground)] tabular-nums">
                          · {formatRelativeTime(c.createdAt)}
                        </span>
                      </div>
                      <p className="text-[11px] text-[var(--muted)] leading-snug mt-0.5">
                        {c.authorHeadline}
                      </p>
                      <p className="mt-2 text-[13px] text-[var(--foreground)]/85 leading-relaxed whitespace-pre-wrap">
                        {c.content}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
              {post.commentCount > previewComments.length && (
                <button
                  type="button"
                  className="mt-3 text-[12px] font-medium text-[var(--primary)] hover:underline underline-offset-2"
                >
                  View all {post.commentCount} comments
                </button>
              )}
            </>
          ) : (
            <p className="text-[13px] text-[var(--muted)] py-2">
              No preview yet — join the conversation.
            </p>
          )}
        </div>
      )}
    </article>
  );
}
