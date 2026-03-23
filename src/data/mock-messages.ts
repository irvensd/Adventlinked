import type { Profile } from "@/data/users";
import { users } from "@/data/users";

export type Message = {
  id: string;
  senderId: string;
  content: string;
  createdAt: string;
  read: boolean;
};

/** Participant shown in list + thread header — aligned with users table */
export type ConversationParticipant = {
  id: string;
  name: string;
  avatar?: string;
  headline: string;
  location: string;
  connectionCount: number;
  /** Short line for contact panel */
  about?: string;
  mutualConnections?: string[];
};

export type Conversation = {
  id: string;
  participant: ConversationParticipant;
  lastMessage: string;
  lastMessageAt: string;
  unread: number;
  messages: Message[];
};

function participantFromUser(u: Profile, extra?: Partial<ConversationParticipant>): ConversationParticipant {
  return {
    id: u.id,
    name: u.name,
    avatar: u.avatar,
    headline: u.headline,
    location: u.location,
    connectionCount: u.connectionCount,
    about: u.about,
    mutualConnections: u.mutualConnections,
    ...extra,
  };
}

const james = users.find((u) => u.id === "user-2")!;
const rachel = users.find((u) => u.id === "user-5")!;
const david = users.find((u) => u.id === "user-4")!;
const elena = users.find((u) => u.id === "user-3")!;
const caleb = users.find((u) => u.id === "user-7")!;

/**
 * Demo threads — varied tone, length, and realistic timestamps (March 2025).
 */
export const mockConversations: Conversation[] = [
  {
    id: "conv-1",
    participant: participantFromUser(james, {
      mutualConnections: ["Elena Rodriguez", "Rachel Okonkwo", "Lydia Park", "Micah Brown"],
    }),
    lastMessage: "Sent you a calendar invite for Thursday 2pm PT — let me know if you want a different slot.",
    lastMessageAt: "2025-03-23T18:22:00Z",
    unread: 0,
    messages: [
      {
        id: "m1-1",
        senderId: "user-1",
        content:
          "Hi James — I saw your post on the donor CRM pilot. Our church office is still juggling spreadsheets and we’re trying to prioritize tools for this year. Open to a short call if you have bandwidth.",
        createdAt: "2025-03-21T15:08:00Z",
        read: true,
      },
      {
        id: "m1-2",
        senderId: "user-2",
        content: "Hi Sarah — thanks for reaching out. Yes, happy to chat. Are mornings generally better for you?",
        createdAt: "2025-03-21T16:41:00Z",
        read: true,
      },
      {
        id: "m1-3",
        senderId: "user-1",
        content: "Mornings work. Tuesday or Wednesday before 11am PT?",
        createdAt: "2025-03-21T17:02:00Z",
        read: true,
      },
      {
        id: "m1-4",
        senderId: "user-2",
        content:
          "Wednesday 10:30 works on my side. I’ll keep it to 25 minutes — we can cover scope, security basics, and what a pilot would look like for a single campus.",
        createdAt: "2025-03-21T17:18:00Z",
        read: true,
      },
      {
        id: "m1-5",
        senderId: "user-1",
        content: "Perfect. I’ll pull our office manager in for the last few minutes if that’s OK.",
        createdAt: "2025-03-21T17:21:00Z",
        read: true,
      },
      {
        id: "m1-6",
        senderId: "user-2",
        content: "Sounds good.",
        createdAt: "2025-03-21T17:22:00Z",
        read: true,
      },
      {
        id: "m1-7",
        senderId: "user-2",
        content:
          "Following up from yesterday — here’s the one-pager on data residency and backup. No pressure to read tonight.\n\nShort version: exports are encrypted at rest, role-based access is mandatory, and we can start with read-only church staff accounts.",
        createdAt: "2025-03-22T14:05:00Z",
        read: true,
      },
      {
        id: "m1-8",
        senderId: "user-1",
        content:
          "This is super clear — thank you. I shared it with our clerk and we’re aligned on starting read-only.\n\nOne question: do you support SSO with Google Workspace down the road, or is that roadmap only?",
        createdAt: "2025-03-22T19:33:00Z",
        read: true,
      },
      {
        id: "m1-9",
        senderId: "user-2",
        content:
          "SSO is on the roadmap for Q3. For now, Google OAuth sign-in is in beta — I can flag your org if you want early access after the pilot kickoff.",
        createdAt: "2025-03-23T09:12:00Z",
        read: true,
      },
      {
        id: "m1-10",
        senderId: "user-1",
        content: "Yes please — flag us. And thanks again for the thorough doc.",
        createdAt: "2025-03-23T09:28:00Z",
        read: true,
      },
      {
        id: "m1-11",
        senderId: "user-2",
        content:
          "Sent you a calendar invite for Thursday 2pm PT — let me know if you want a different slot.",
        createdAt: "2025-03-23T18:22:00Z",
        read: true,
      },
    ],
  },
  {
    id: "conv-2",
    participant: participantFromUser(rachel, {
      mutualConnections: ["James Chen", "Elena Rodriguez", "Naomi Baptiste"],
    }),
    lastMessage: "I'll draft a one-page scope for the fair and share by Friday. Excited about this.",
    lastMessageAt: "2025-03-23T11:45:00Z",
    unread: 1,
    messages: [
      {
        id: "m2-1",
        senderId: "user-5",
        content:
          "Sarah — your leadership summit recap was exactly the kind of honest framing our team needed. We’re exploring a spring screening day with local clinics and I’d value your read on volunteer flow.",
        createdAt: "2025-03-20T13:20:00Z",
        read: true,
      },
      {
        id: "m2-2",
        senderId: "user-1",
        content:
          "Rachel, thank you — that means a lot. For screening days, the bottleneck is almost always intake + privacy signage. Happy to share a checklist we used last year.",
        createdAt: "2025-03-20T18:02:00Z",
        read: true,
      },
      {
        id: "m2-3",
        senderId: "user-5",
        content: "Would love that checklist when you have a moment. No rush.",
        createdAt: "2025-03-20T18:09:00Z",
        read: true,
      },
      {
        id: "m2-4",
        senderId: "user-1",
        content: "Sent via email just now — PDF + editable doc.",
        createdAt: "2025-03-20T18:45:00Z",
        read: true,
      },
      {
        id: "m2-5",
        senderId: "user-5",
        content:
          "Got it — this is gold. Quick question: did you use a single registration table or split by station?",
        createdAt: "2025-03-22T10:11:00Z",
        read: true,
      },
      {
        id: "m2-6",
        senderId: "user-1",
        content:
          "Single table for registration, then split flow by station with color-coded lanyards. Reduced confusion for first-time guests.",
        createdAt: "2025-03-22T11:30:00Z",
        read: true,
      },
      {
        id: "m2-7",
        senderId: "user-5",
        content:
          "I'll draft a one-page scope for the fair and share by Friday. Excited about this.",
        createdAt: "2025-03-23T11:45:00Z",
        read: false,
      },
    ],
  },
  {
    id: "conv-3",
    participant: participantFromUser(elena, {
      mutualConnections: ["Rachel Okonkwo", "Micah Brown", "James Chen"],
    }),
    lastMessage: "Let’s loop in your worship pastor when we’re a bit further along — I’ll hold the mentoring thread on my side for now.",
    lastMessageAt: "2025-03-22T21:00:00Z",
    unread: 0,
    messages: [
      {
        id: "m3-1",
        senderId: "user-3",
        content:
          "Sarah — I’m putting together a small cohort for first-time lead pastors (urban contexts). Your name came up from two colleagues. Would you be open to a 15-min intro call next week?",
        createdAt: "2025-03-19T14:00:00Z",
        read: true,
      },
      {
        id: "m3-2",
        senderId: "user-1",
        content:
          "Elena, honored to be considered. Yes — Tuesday or Thursday afternoon ET works. I can also share a short bio if helpful for the cohort framing.",
        createdAt: "2025-03-19T16:22:00Z",
        read: true,
      },
      {
        id: "m3-3",
        senderId: "user-3",
        content: "Tuesday 3pm ET. Bio optional but welcome — 2–3 sentences is plenty.",
        createdAt: "2025-03-19T16:45:00Z",
        read: true,
      },
      {
        id: "m3-4",
        senderId: "user-1",
        content:
          "Booked. I’ll send the bio tomorrow AM.\n\nContext: most of my recent mentoring has been with ops leaders crossing into people management — happy to stay in that lane or broaden if the cohort needs it.",
        createdAt: "2025-03-19T17:01:00Z",
        read: true,
      },
      {
        id: "m3-5",
        senderId: "user-3",
        content:
          "Let’s loop in your worship pastor when we’re a bit further along — I’ll hold the mentoring thread on my side for now.",
        createdAt: "2025-03-22T21:00:00Z",
        read: true,
      },
    ],
  },
  {
    id: "conv-4",
    participant: participantFromUser(david, {
      mutualConnections: ["Ariel Santiago", "Rebekah Tran"],
    }),
    lastMessage: "Perfect — intro email coming today.",
    lastMessageAt: "2025-03-18T16:40:00Z",
    unread: 0,
    messages: [
      {
        id: "m4-1",
        senderId: "user-1",
        content:
          "David — quick ask. A former colleague is pivoting into nonprofit media (story-driven fundraising). Any chance you’d be open to a 20-min conversation? No pressure if timing’s bad.",
        createdAt: "2025-03-18T14:12:00Z",
        read: true,
      },
      {
        id: "m4-2",
        senderId: "user-4",
        content: "Happy to. Send a LinkedIn or portfolio link and I’ll take a look this week.",
        createdAt: "2025-03-18T15:02:00Z",
        read: true,
      },
      {
        id: "m4-3",
        senderId: "user-1",
        content: "Here you go — link in my next message. Appreciate you.",
        createdAt: "2025-03-18T15:30:00Z",
        read: true,
      },
      {
        id: "m4-4",
        senderId: "user-4",
        content: "Perfect — intro email coming today.",
        createdAt: "2025-03-18T16:40:00Z",
        read: true,
      },
    ],
  },
  {
    id: "conv-5",
    participant: participantFromUser(caleb, {
      mutualConnections: ["Jordan Lee", "Lydia Park"],
    }),
    lastMessage: "Sounds good — I'll send a Loom walkthrough tonight.",
    lastMessageAt: "2025-03-17T22:15:00Z",
    unread: 0,
    messages: [
      {
        id: "m5-1",
        senderId: "user-7",
        content: "Hey Sarah — loved your comment on design systems in ministry tools. We're sketching a small pattern library for volunteer-facing flows — mind if I bounce one screen?",
        createdAt: "2025-03-17T19:00:00Z",
        read: true,
      },
      {
        id: "m5-2",
        senderId: "user-1",
        content: "Of course — send it over.",
        createdAt: "2025-03-17T19:44:00Z",
        read: true,
      },
      {
        id: "m5-3",
        senderId: "user-7",
        content:
          "Here’s the rough flow: signup → waiver → role selection. Main worry is cognitive load for older volunteers.\n\nIf anything feels heavy, call it out — we can split into two sessions.",
        createdAt: "2025-03-17T20:30:00Z",
        read: true,
      },
      {
        id: "m5-4",
        senderId: "user-1",
        content: "Two sessions might be worth it for 65+ cohort. Otherwise the flow reads clean.",
        createdAt: "2025-03-17T21:05:00Z",
        read: true,
      },
      {
        id: "m5-5",
        senderId: "user-7",
        content: "Sounds good — I'll send a Loom walkthrough tonight.",
        createdAt: "2025-03-17T22:15:00Z",
        read: true,
      },
    ],
  },
];
