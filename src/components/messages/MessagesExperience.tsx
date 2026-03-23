"use client";

import { Fragment, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { MapPin, Send, ArrowLeft } from "lucide-react";
import type { Conversation, Message } from "@/data/mock-messages";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { cn, focusRing, transitionInteractive, pressableStrong } from "@/lib/utils";
import {
  formatConversationListTime,
  formatDaySeparator,
  formatMessageTime,
  getLocalDayKey,
} from "@/lib/format-message-time";

const CURRENT_USER_ID = "user-1";

function DayDivider({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-4 py-6" role="separator">
      <div className="flex-1 h-px bg-[var(--border)]/70" />
      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted-foreground)] tabular-nums">
        {label}
      </span>
      <div className="flex-1 h-px bg-[var(--border)]/70" />
    </div>
  );
}

function MessageBubble({ msg, isOwn }: { msg: Message; isOwn: boolean }) {
  return (
    <div className={cn("flex w-full", isOwn ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[min(100%,520px)] rounded-2xl px-4 py-3 shadow-sm",
          transitionInteractive,
          isOwn
            ? "bg-[var(--primary)] text-[var(--primary-foreground)] rounded-br-md"
            : "bg-[var(--surface-hover)] text-[var(--foreground)] rounded-bl-md border border-[var(--border)]/50"
        )}
      >
        <p className="text-[14px] leading-[1.6] whitespace-pre-wrap [overflow-wrap:anywhere]">{msg.content}</p>
        <p
          className={cn(
            "text-[11px] mt-2 tabular-nums font-medium",
            isOwn ? "text-[var(--primary-foreground)]/75" : "text-[var(--muted-foreground)]"
          )}
        >
          {formatMessageTime(msg.createdAt)}
        </p>
      </div>
    </div>
  );
}

function ContactPanel({ conversation }: { conversation: Conversation }) {
  const p = conversation.participant;
  const mutual = p.mutualConnections?.slice(0, 4) ?? [];

  return (
    <aside className="hidden 2xl:flex w-[280px] shrink-0 flex-col border-l border-[var(--border)]/60 bg-[var(--card)]">
      <div className="p-6 border-b border-[var(--border)]/50">
        <div className="flex flex-col items-center text-center">
          <Avatar src={p.avatar} name={p.name} size="lg" />
          <h3 className="mt-4 font-semibold text-[16px] text-[var(--foreground)] tracking-tight">{p.name}</h3>
          <p className="text-[13px] text-[var(--muted)] mt-1.5 leading-snug px-1">{p.headline}</p>
          <p className="flex items-center justify-center gap-1.5 text-[12px] text-[var(--muted-foreground)] mt-3">
            <MapPin className="w-3.5 h-3.5 flex-shrink-0 opacity-80" strokeWidth={1.5} />
            {p.location}
          </p>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {p.about && (
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)] mb-2">About</p>
            <p className="text-[13px] text-[var(--foreground)]/90 leading-relaxed">{p.about}</p>
          </div>
        )}
        <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)] mb-2">Reach</p>
          <p className="text-[13px] text-[var(--foreground)]">
            <span className="font-semibold tabular-nums">{p.connectionCount.toLocaleString()}</span>
            <span className="text-[var(--muted)]"> connections</span>
          </p>
        </div>
        {mutual.length > 0 && (
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)] mb-2">
              You both know
            </p>
            <ul className="space-y-2">
              {mutual.map((name) => (
                <li key={name} className="text-[13px] text-[var(--foreground)]/90">
                  {name}
                </li>
              ))}
            </ul>
          </div>
        )}
        <Link href={`/profile/${p.id}`} className="block pt-2">
          <Button variant="outline" size="sm" className="w-full">
            Full profile
          </Button>
        </Link>
      </div>
    </aside>
  );
}

export function MessagesExperience({ conversations }: { conversations: Conversation[] }) {
  const sorted = useMemo(
    () => [...conversations].sort((a, b) => new Date(b.lastMessageAt).getTime() - new Date(a.lastMessageAt).getTime()),
    [conversations]
  );

  const [activeId, setActiveId] = useState<string | null>(sorted[0]?.id ?? null);
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState("");
  const [mobileFocus, setMobileFocus] = useState<"list" | "thread">("list");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sorted;
    return sorted.filter(
      (c) =>
        c.participant.name.toLowerCase().includes(q) ||
        c.lastMessage.toLowerCase().includes(q)
    );
  }, [sorted, query]);

  const active = useMemo(
    () => filtered.find((c) => c.id === activeId) ?? filtered[0],
    [filtered, activeId]
  );

  useEffect(() => {
    if (filtered.length === 0) return;
    if (!activeId || !filtered.some((c) => c.id === activeId)) {
      setActiveId(filtered[0]!.id);
    }
  }, [filtered, activeId]);

  function selectConversation(id: string) {
    setActiveId(id);
    setMobileFocus("thread");
  }

  return (
    <div
      className={cn(
        "flex flex-col md:flex-row rounded-2xl border border-[var(--border)]/80 bg-[var(--card)] overflow-hidden [box-shadow:var(--shadow-sm)]",
        "h-[min(720px,calc(100vh-11rem))] min-h-[480px] md:min-h-[560px] md:h-[calc(100vh-11rem)]"
      )}
    >
      {/* Left — conversations */}
      <aside
        className={cn(
          "flex flex-col shrink-0 border-b md:border-b-0 md:border-r border-[var(--border)]/60 bg-[var(--background)]/40",
          "w-full md:w-[min(100%,320px)] lg:w-[340px]",
          "md:flex",
          mobileFocus === "thread" ? "max-md:hidden" : "max-md:flex",
          "max-h-[42vh] md:max-h-none md:min-h-0"
        )}
      >
        <div className="p-4 md:p-5 border-b border-[var(--border)]/50 flex-shrink-0">
          <div className="flex items-center justify-between gap-3 md:justify-start">
            <h1 className="font-semibold text-[16px] text-[var(--foreground)] tracking-tight">Messages</h1>
          </div>
          <Input
            placeholder="Search people or threads"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="mt-3 h-10 text-[14px]"
            aria-label="Search conversations"
          />
        </div>
        <div className="flex-1 overflow-y-auto min-h-0">
          {filtered.length === 0 ? (
            <p className="text-[13px] text-[var(--muted)] px-5 py-8 text-center">No matches</p>
          ) : (
            filtered.map((conv) => {
              const isActive = active?.id === conv.id;
              return (
                <button
                  key={conv.id}
                  type="button"
                  onClick={() => selectConversation(conv.id)}
                  className={cn(
                    "w-full flex items-start gap-3 px-4 md:px-5 py-3.5 text-left border-b border-[var(--border)]/40 last:border-0",
                    transitionInteractive,
                    focusRing,
                    isActive
                      ? "bg-[var(--primary)]/[0.07] ring-1 ring-inset ring-[var(--primary)]/12"
                      : "hover:bg-[var(--surface-hover)]/80"
                  )}
                >
                  <div className="relative flex-shrink-0 mt-0.5">
                    <Avatar src={conv.participant.avatar} name={conv.participant.name} size="sm" />
                    {conv.unread > 0 && (
                      <span
                        className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[var(--primary)] text-[var(--primary-foreground)] text-[10px] font-semibold flex items-center justify-center"
                        aria-label={`${conv.unread} unread`}
                      >
                        {conv.unread > 9 ? "9+" : conv.unread}
                      </span>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="font-semibold text-[14px] text-[var(--foreground)] truncate">{conv.participant.name}</p>
                      <time
                        className="text-[11px] text-[var(--muted-foreground)] tabular-nums flex-shrink-0"
                        dateTime={conv.lastMessageAt}
                      >
                        {formatConversationListTime(conv.lastMessageAt)}
                      </time>
                    </div>
                    <p
                      className={cn(
                        "text-[13px] mt-0.5 line-clamp-2 leading-snug",
                        conv.unread > 0 ? "text-[var(--foreground)]/90 font-medium" : "text-[var(--muted)]"
                      )}
                    >
                      {conv.lastMessage}
                    </p>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </aside>

      {/* Center — thread */}
      <div
        className={cn(
          "flex-1 flex flex-col min-w-0 min-h-0 bg-[var(--card)]",
          "md:flex",
          mobileFocus === "list" ? "max-md:hidden" : "max-md:flex"
        )}
      >
        {!active && (
          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
            <p className="text-[15px] font-medium text-[var(--foreground)]">No conversations match</p>
            <p className="text-[13px] text-[var(--muted)] mt-2">Try a different search.</p>
          </div>
        )}
        {active && (
          <>
            <header className="flex-shrink-0 px-4 md:px-6 py-4 border-b border-[var(--border)]/60 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileFocus("list")}
                className={cn(
                  "md:hidden p-2 -ml-2 rounded-xl text-[var(--muted)] hover:bg-[var(--surface-hover)]",
                  transitionInteractive,
                  focusRing
                )}
                aria-label="Back to conversations"
              >
                <ArrowLeft className="w-5 h-5" strokeWidth={1.5} />
              </button>
              <Link href={`/profile/${active.participant.id}`} className={cn("flex items-center gap-3 min-w-0 group", focusRing, "rounded-xl -m-1 p-1")}>
                <Avatar src={active.participant.avatar} name={active.participant.name} size="sm" />
                <div className="min-w-0 text-left">
                  <p className="font-semibold text-[15px] text-[var(--foreground)] truncate group-hover:text-[var(--primary)] transition-colors">
                    {active.participant.name}
                  </p>
                  <p className="text-[13px] text-[var(--muted)] truncate">{active.participant.headline}</p>
                </div>
              </Link>
            </header>

            <div className="flex-1 overflow-y-auto px-4 md:px-8 py-6 min-h-0">
              {active.messages.map((msg, i) => {
                const prev = active.messages[i - 1];
                const showDay =
                  i === 0 || (prev && getLocalDayKey(prev.createdAt) !== getLocalDayKey(msg.createdAt));
                const isOwn = msg.senderId === CURRENT_USER_ID;
                return (
                  <Fragment key={msg.id}>
                    {showDay && <DayDivider label={formatDaySeparator(msg.createdAt)} />}
                    <div className={showDay ? "pt-0" : "pt-3"}>
                      <MessageBubble msg={msg} isOwn={isOwn} />
                    </div>
                  </Fragment>
                );
              })}
            </div>

            <footer className="flex-shrink-0 px-4 md:px-6 py-4 border-t border-[var(--border)]/60 bg-[var(--background)]/30">
              <div className="flex gap-2 items-end">
                <Input
                  placeholder="Message"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  className="flex-1 min-w-0 h-11 text-[14px]"
                  aria-label="Message"
                />
                <button
                  type="button"
                  disabled={!draft.trim()}
                  className={cn(
                    "h-11 w-11 rounded-xl flex items-center justify-center flex-shrink-0 disabled:opacity-35 disabled:pointer-events-none",
                    "bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)]",
                    transitionInteractive,
                    focusRing,
                    pressableStrong
                  )}
                  aria-label="Send message"
                >
                  <Send className="w-[18px] h-[18px]" strokeWidth={1.5} />
                </button>
              </div>
              <p className="text-[11px] text-[var(--muted-foreground)] mt-2.5 text-center md:text-left">
                Demo — outgoing messages aren’t delivered.
              </p>
            </footer>
          </>
        )}
      </div>

      {active && <ContactPanel conversation={active} />}
    </div>
  );
}
