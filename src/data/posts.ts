import { POST_COMMENTS_BY_ID } from "./post-comments";

export type PostType = "standard" | "prayer" | "collaboration" | "opportunity";

export type Comment = {
  id: string;
  authorId: string;
  authorName: string;
  /** Role / title — shown under the commenter’s name */
  authorHeadline: string;
  authorAvatar?: string;
  content: string;
  createdAt: string;
};

export type Post = {
  id: string;
  type: PostType;
  authorId: string;
  authorName: string;
  authorHeadline: string;
  authorAvatar?: string;
  authorIsMentor?: boolean;
  content: string;
  createdAt: string;
  imageUrl?: string;
  reactions: { like: number; celebrate: number; support: number; pray: number };
  userReaction?: "like" | "celebrate" | "support" | "pray";
  commentCount: number;
  collaborationTags?: string[];
  comments?: Comment[];
};

const avatar = (seed: string) =>
  `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(seed)}&backgroundColor=1a3d2f&textColor=ffffff`;

/** Newest first — timestamps align with feed “relative time” display (Mar 23, 2026 baseline). */
const rawPosts: Post[] = [
  {
    id: "post-1",
    type: "standard",
    authorId: "user-7",
    authorName: "Caleb Mensah",
    authorHeadline: "Product Designer | Faith-Driven SaaS",
    authorAvatar: avatar("Caleb Mensah"),
    content:
      "Shipped v2 of our Sabbath-mode scheduling flow today. Sounds small, but watching beta users actually *relax* when they toggle it off Friday evening—worth every pixel argument we had in Figma.",
    createdAt: "2026-03-23T14:22:00Z",
    reactions: { like: 47, celebrate: 19, support: 11, pray: 0 },
    commentCount: 14,
    collaborationTags: ["Product", "Tech"],
  },
  {
    id: "post-2",
    type: "standard",
    authorId: "user-5",
    authorName: "Rachel Okonkwo",
    authorHeadline: "Nurse Practitioner | Preventive Care Advocate",
    authorAvatar: avatar("Rachel Okonkwo"),
    authorIsMentor: true,
    content:
      "Officially stepping into a clinical educator role next month. Terrified and grateful in the same breath. If you made a similar leap from direct care to teaching—what’s one thing you wish you’d known week one?",
    createdAt: "2026-03-23T13:10:00Z",
    reactions: { like: 112, celebrate: 54, support: 33, pray: 6 },
    commentCount: 31,
    collaborationTags: ["Healthcare", "Education"],
  },
  {
    id: "post-3",
    type: "prayer",
    authorId: "user-15",
    authorName: "Samuel Okafor",
    authorHeadline: "Operations Manager | Community Services",
    authorAvatar: avatar("Samuel Okafor"),
    content:
      "Heavy week at the warehouse—one of our long-time volunteers lost their housing. Please pray for wisdom as we connect them with resources without burning out our small team. God knows the details.",
    createdAt: "2026-03-23T11:45:00Z",
    reactions: { like: 14, celebrate: 2, support: 41, pray: 67 },
    commentCount: 19,
    collaborationTags: ["Ministry", "Community"],
  },
  {
    id: "post-4",
    type: "collaboration",
    authorId: "user-2",
    authorName: "James Chen",
    authorHeadline: "Senior Software Engineer | ADRA Digital",
    authorAvatar: avatar("James Chen"),
    content:
      "Looking for 1–2 TypeScript devs for a 6-week volunteer spike on accessibility fixes for our donor portal. Async-friendly; we’ll pair on Fridays if time zones overlap. DM me if you want the brief.",
    createdAt: "2026-03-23T10:08:00Z",
    reactions: { like: 38, celebrate: 8, support: 22, pray: 0 },
    commentCount: 17,
    collaborationTags: ["Tech", "Accessibility"],
  },
  {
    id: "post-5",
    type: "standard",
    authorId: "user-3",
    authorName: "Elena Rodriguez",
    authorHeadline: "Pastor | Urban Ministry Leadership",
    authorAvatar: avatar("Elena Rodriguez"),
    authorIsMentor: true,
    content:
      "Yesterday someone told me they’d stopped praying because life felt ‘too loud.’ We sat on the steps after service and didn’t fix anything—just named the noise. Sometimes ministry is holding silence together until hope shows up again.",
    createdAt: "2026-03-23T08:30:00Z",
    reactions: { like: 203, celebrate: 41, support: 58, pray: 24 },
    commentCount: 52,
    collaborationTags: ["Ministry"],
  },
  {
    id: "post-6",
    type: "opportunity",
    authorId: "user-4",
    authorName: "David Thompson",
    authorHeadline: "Founder & CEO | Pathway Media",
    authorAvatar: avatar("David Thompson"),
    content:
      "We’re hiring a senior motion designer (remote-friendly, US hours). Portfolio > pedigree. Bonus if you’ve told stories for churches or nonprofits and know how to edit to emotion, not just aesthetics.",
    createdAt: "2026-03-22T19:40:00Z",
    reactions: { like: 89, celebrate: 31, support: 14, pray: 0 },
    commentCount: 23,
    collaborationTags: ["Entrepreneurship", "Product"],
  },
  {
    id: "post-7",
    type: "standard",
    authorId: "user-16",
    authorName: "Rebekah Tran",
    authorHeadline: "Founder | Sabbath Table (Food Startup)",
    authorAvatar: avatar("Rebekah Tran"),
    content:
      "Q4 numbers: not glamorous, but we crossed break-even on our catering arm. \n\nStill losing sleep over supply chain, still saying grace before every tasting. Startup math is weird; gratitude isn’t.",
    createdAt: "2026-03-22T17:15:00Z",
    reactions: { like: 156, celebrate: 72, support: 28, pray: 5 },
    commentCount: 21,
    collaborationTags: ["Entrepreneurship"],
  },
  {
    id: "post-8",
    type: "standard",
    authorId: "user-14",
    authorName: "Miriam Ortega",
    authorHeadline: "Higher Ed Recruiter | Student Success",
    authorAvatar: avatar("Miriam Ortega"),
    content:
      "Hot take: the best ‘sales’ email I sent this year was two sentences and honest about cost of attendance. Families are exhausted by polish. Clarity builds trust faster than hype.",
    createdAt: "2026-03-22T15:02:00Z",
    reactions: { like: 64, celebrate: 12, support: 19, pray: 0 },
    commentCount: 11,
    collaborationTags: ["Education"],
  },
  {
    id: "post-9",
    type: "prayer",
    authorId: "user-8",
    authorName: "Lydia Park",
    authorHeadline: "Data Analyst | Public Health Programs",
    authorAvatar: avatar("Lydia Park"),
    content:
      "Prayer request: my mom’s surgery got moved up to Thursday. I’m oscillating between spreadsheets and Psalm 23. Would love prayers for the surgical team and for peace for our family in the waiting room.",
    createdAt: "2026-03-22T12:28:00Z",
    reactions: { like: 9, celebrate: 1, support: 52, pray: 94 },
    commentCount: 27,
    collaborationTags: ["Healthcare"],
  },
  {
    id: "post-10",
    type: "collaboration",
    authorId: "user-12",
    authorName: "Ariel Santiago",
    authorHeadline: "Content Strategist | Faith Media",
    authorAvatar: avatar("Ariel Santiago"),
    content:
      "Who wants to co-write a short series on ‘faith and burnout’ for young professionals? I can handle structure and interviews; need a therapist or chaplain co-author for clinical credibility. Split byline, paid stipend.",
    createdAt: "2026-03-22T10:55:00Z",
    reactions: { like: 41, celebrate: 14, support: 26, pray: 1 },
    commentCount: 16,
    collaborationTags: ["Ministry", "Product"],
  },
  {
    id: "post-11",
    type: "standard",
    authorId: "user-1",
    authorName: "Sarah Mitchell",
    authorHeadline: "Healthcare Administrator | Adventist Health System",
    authorAvatar: avatar("Sarah Mitchell"),
    authorIsMentor: true,
    content:
      "I’m looking for a mentor who’s led multi-site clinic rollouts—especially around change management when physicians are skeptical. 30 min coffee Zoom, my treat (digital gift card). Serious replies only.",
    createdAt: "2026-03-22T09:12:00Z",
    reactions: { like: 28, celebrate: 6, support: 44, pray: 2 },
    commentCount: 13,
    collaborationTags: ["Healthcare"],
  },
  {
    id: "post-12",
    type: "standard",
    authorId: "user-13",
    authorName: "Jordan Lee",
    authorHeadline: "Cybersecurity Engineer | Mission IT",
    authorAvatar: avatar("Jordan Lee"),
    content:
      "Ran a tabletop exercise with three churches last night. Phishing simulation caught way more clicks than anyone expected—humbly, including me. We’re updating training, not shaming people. Security is a culture thing.",
    createdAt: "2026-03-21T21:44:00Z",
    reactions: { like: 71, celebrate: 18, support: 24, pray: 0 },
    commentCount: 18,
    collaborationTags: ["Tech"],
  },
  {
    id: "post-13",
    type: "opportunity",
    authorId: "user-2",
    authorName: "James Chen",
    authorHeadline: "Senior Software Engineer | ADRA Digital",
    authorAvatar: avatar("James Chen"),
    content:
      "Contract opening: part-time DevOps engineer to help us harden staging environments before year-end giving season. ~10 hrs/week through November. Stack: AWS, Terraform, GitHub Actions.",
    createdAt: "2026-03-21T18:20:00Z",
    reactions: { like: 55, celebrate: 9, support: 17, pray: 0 },
    commentCount: 9,
    collaborationTags: ["Tech"],
  },
  {
    id: "post-14",
    type: "standard",
    authorId: "user-6",
    authorName: "Naomi Baptiste",
    authorHeadline: "School Principal | K-12 Education Leader",
    authorAvatar: avatar("Naomi Baptiste"),
    content:
      "Unpopular opinion: we don’t need more ‘inspirational’ posters in the hallway. We need substitute teachers who feel respected, paid on time, and briefed. Culture shows up in operations, not slogans.",
    createdAt: "2026-03-21T16:08:00Z",
    reactions: { like: 134, celebrate: 22, support: 61, pray: 3 },
    commentCount: 41,
    collaborationTags: ["Education"],
  },
  {
    id: "post-15",
    type: "prayer",
    authorId: "user-11",
    authorName: "Micah Brown",
    authorHeadline: "Church Planting Coach | North American Division",
    authorAvatar: avatar("Micah Brown"),
    authorIsMentor: true,
    content:
      "Please pray for a planter family we’re walking with—unexpected zoning issue could delay their launch by months. They’re holding hope, but I can see the fatigue. God, make a way or give rest.",
    createdAt: "2026-03-21T14:33:00Z",
    reactions: { like: 22, celebrate: 5, support: 36, pray: 81 },
    commentCount: 24,
    collaborationTags: ["Ministry"],
  },
  {
    id: "post-16",
    type: "collaboration",
    authorId: "user-9",
    authorName: "Benjamin Adeyemi",
    authorHeadline: "Finance Director | Nonprofit Operations",
    authorAvatar: avatar("Benjamin Adeyemi"),
    content:
      "Hosting a free 90-min workshop next Tuesday: ‘Board-ready budgets without the panic.’ Limited to 25 orgs—first come. Bring your messiest spreadsheet; we’ll normalize the chaos together.",
    createdAt: "2026-03-21T12:00:00Z",
    reactions: { like: 49, celebrate: 11, support: 19, pray: 0 },
    commentCount: 22,
    collaborationTags: ["Entrepreneurship", "Education"],
  },
  {
    id: "post-17",
    type: "standard",
    authorId: "user-10",
    authorName: "Grace Kim",
    authorHeadline: "Physical Therapist | Lifestyle Medicine",
    authorAvatar: avatar("Grace Kim"),
    content:
      "Tiny win: patient who couldn’t get off the floor without help last month walked into clinic today with a cane *and* jokes. I’m not crying, you’re crying. Healthcare is holy when nobody’s watching.",
    createdAt: "2026-03-21T10:17:00Z",
    reactions: { like: 188, celebrate: 63, support: 29, pray: 8 },
    commentCount: 35,
    collaborationTags: ["Healthcare"],
  },
  {
    id: "post-18",
    type: "standard",
    authorId: "user-4",
    authorName: "David Thompson",
    authorHeadline: "Founder & CEO | Pathway Media",
    authorAvatar: avatar("David Thompson"),
    content:
      "We lost a pitch we’d poured three weeks into. Team was gutted. I bought tacos, we debriefed without blame, and someone said, ‘At least our reel is sharper.’ That’s the culture I’m trying to build. Onward.",
    createdAt: "2026-03-20T20:50:00Z",
    reactions: { like: 92, celebrate: 17, support: 41, pray: 2 },
    commentCount: 15,
    collaborationTags: ["Entrepreneurship"],
  },
  {
    id: "post-19",
    type: "opportunity",
    authorId: "user-14",
    authorName: "Miriam Ortega",
    authorHeadline: "Higher Ed Recruiter | Student Success",
    authorAvatar: avatar("Miriam Ortega"),
    content:
      "Our department is hiring a remote admissions coordinator (bilingual English/Spanish strongly preferred). Great foot in the door if you care about first-gen students and can handle CRMs without throwing your laptop.",
    createdAt: "2026-03-20T17:22:00Z",
    reactions: { like: 44, celebrate: 10, support: 15, pray: 0 },
    commentCount: 12,
    collaborationTags: ["Education"],
  },
  {
    id: "post-20",
    type: "standard",
    authorId: "user-7",
    authorName: "Caleb Mensah",
    authorHeadline: "Product Designer | Faith-Driven SaaS",
    authorAvatar: avatar("Caleb Mensah"),
    content:
      "Mentorship ask: I’m a lead IC being asked to ‘think more strategically’ without a clear rubric. For those who made designer → strategy jumps: what did you actually *do* differently in your first 90 days? Books welcome, stories preferred.",
    createdAt: "2026-03-20T15:05:00Z",
    reactions: { like: 67, celebrate: 14, support: 38, pray: 0 },
    commentCount: 29,
    collaborationTags: ["Product"],
  },
  {
    id: "post-21",
    type: "prayer",
    authorId: "user-6",
    authorName: "Naomi Baptiste",
    authorHeadline: "School Principal | K-12 Education Leader",
    authorAvatar: avatar("Naomi Baptiste"),
    content:
      "Cover our teachers in prayer—state testing week is here, nerves are high, and several are navigating personal grief on top of it. Strength for them, gentleness for the kids, patience for us admins.",
    createdAt: "2026-03-20T12:41:00Z",
    reactions: { like: 17, celebrate: 4, support: 47, pray: 102 },
    commentCount: 33,
    collaborationTags: ["Education", "Ministry"],
  },
  {
    id: "post-22",
    type: "collaboration",
    authorId: "user-11",
    authorName: "Micah Brown",
    authorHeadline: "Church Planting Coach | North American Division",
    authorAvatar: avatar("Micah Brown"),
    authorIsMentor: true,
    content:
      "Forming a peer learning group for bi-vocational planters (6 sessions, virtual). If you’re working a day job + leading evenings/weekends, you’re not alone. DM for calendar link—cap at 12 so we go deep.",
    createdAt: "2026-03-20T09:18:00Z",
    reactions: { like: 36, celebrate: 15, support: 28, pray: 3 },
    commentCount: 14,
    collaborationTags: ["Ministry"],
  },
  {
    id: "post-23",
    type: "standard",
    authorId: "user-9",
    authorName: "Benjamin Adeyemi",
    authorHeadline: "Finance Director | Nonprofit Operations",
    authorAvatar: avatar("Benjamin Adeyemi"),
    content:
      "Auditors left yesterday. Clean opinion. I’m going to eat a full lunch today instead of answering emails through it. Stewardship includes resting like the books are actually closed.",
    createdAt: "2026-03-19T19:33:00Z",
    reactions: { like: 121, celebrate: 48, support: 22, pray: 1 },
    commentCount: 19,
    collaborationTags: ["Entrepreneurship"],
  },
  {
    id: "post-24",
    type: "standard",
    authorId: "user-1",
    authorName: "Sarah Mitchell",
    authorHeadline: "Healthcare Administrator | Adventist Health System",
    authorAvatar: avatar("Sarah Mitchell"),
    authorIsMentor: true,
    content:
      "Reflection from last Sabbath: watched a nurse pray quietly with a family before a hard conversation. No KPI captures that. If your leadership dashboard doesn’t have room for dignity, widen the dashboard.",
    createdAt: "2026-03-19T16:47:00Z",
    reactions: { like: 95, celebrate: 27, support: 33, pray: 11 },
    commentCount: 17,
    collaborationTags: ["Healthcare", "Ministry"],
  },
  {
    id: "post-25",
    type: "opportunity",
    authorId: "user-16",
    authorName: "Rebekah Tran",
    authorHeadline: "Founder | Sabbath Table (Food Startup)",
    authorAvatar: avatar("Rebekah Tran"),
    content:
      "Summer fellowship (paid): 2 spots for college students interested in food systems + faith-rooted business. 10 weeks, Bay Area hybrid, stipend + housing help. Applications close Apr 4—link in comments.",
    createdAt: "2026-03-19T14:12:00Z",
    reactions: { like: 58, celebrate: 24, support: 19, pray: 2 },
    commentCount: 20,
    collaborationTags: ["Entrepreneurship", "Education"],
  },
  {
    id: "post-26",
    type: "collaboration",
    authorId: "user-3",
    authorName: "Elena Rodriguez",
    authorHeadline: "Pastor | Urban Ministry Leadership",
    authorAvatar: avatar("Elena Rodriguez"),
    authorIsMentor: true,
    content:
      "Seeking a worship leader / musician willing to consult on bilingual liturgy for a new evening service. Paid project; need someone who understands both reverence and neighborhood context. References required.",
    createdAt: "2026-03-19T11:28:00Z",
    reactions: { like: 31, celebrate: 8, support: 14, pray: 1 },
    commentCount: 8,
    collaborationTags: ["Ministry"],
  },
  {
    id: "post-27",
    type: "standard",
    authorId: "user-5",
    authorName: "Rachel Okonkwo",
    authorHeadline: "Nurse Practitioner | Preventive Care Advocate",
    authorAvatar: avatar("Rachel Okonkwo"),
    authorIsMentor: true,
    content:
      "Short one: we screened 118 people at a community fair last weekend. 14 flagged for follow-up hypertension. None of that shows up in a LinkedIn headline, but it’s why I do this work.",
    createdAt: "2026-03-18T18:55:00Z",
    reactions: { like: 142, celebrate: 39, support: 27, pray: 6 },
    commentCount: 12,
    collaborationTags: ["Healthcare"],
  },
  {
    id: "post-28",
    type: "standard",
    authorId: "user-15",
    authorName: "Samuel Okafor",
    authorHeadline: "Operations Manager | Community Services",
    authorAvatar: avatar("Samuel Okafor"),
    content:
      "Our mobile pantry served 214 families yesterday—record for March. Also: three volunteers stayed late to sweep without being asked. Leadership isn’t always a title; sometimes it’s a broom.",
    createdAt: "2026-03-18T15:20:00Z",
    reactions: { like: 76, celebrate: 29, support: 35, pray: 4 },
    commentCount: 16,
    collaborationTags: ["Ministry"],
  },
  {
    id: "post-29",
    type: "standard",
    authorId: "user-12",
    authorName: "Ariel Santiago",
    authorHeadline: "Content Strategist | Faith Media",
    authorAvatar: avatar("Ariel Santiago"),
    content:
      "Reposting this from our team retreat—someone said, ‘We don’t need more content; we need more courage to be boring on strategy.’ Ouch. True. Saying no to shiny ideas is a skill.",
    createdAt: "2026-03-14T13:45:00Z",
    reactions: { like: 52, celebrate: 11, support: 14, pray: 0 },
    commentCount: 7,
    collaborationTags: ["Product", "Tech"],
  },
  {
    id: "post-30",
    type: "prayer",
    authorId: "user-13",
    authorName: "Jordan Lee",
    authorHeadline: "Cybersecurity Engineer | Mission IT",
    authorAvatar: avatar("Jordan Lee"),
    content:
      "Throwback to two weeks ago—asking prayer for a clean bill of health after a scare. Update: tests came back clear. Thank you for carrying us in prayer; this community is real.",
    createdAt: "2026-03-09T17:00:00Z",
    reactions: { like: 19, celebrate: 41, support: 62, pray: 28 },
    commentCount: 45,
    collaborationTags: ["Healthcare", "Ministry"],
  },
];

function attachComments(list: Post[]): Post[] {
  return list.map((p) => {
    const seeds = POST_COMMENTS_BY_ID[p.id];
    if (!seeds?.length) return p;
    const comments: Comment[] = seeds.map((c) => ({
      ...c,
      authorAvatar: avatar(c.authorName),
    }));
    return { ...p, comments };
  });
}

/** Posts with optional `comments` preview threads merged from `post-comments.ts`. */
export const posts: Post[] = attachComments(rawPosts);

export const mockPosts = posts;
