# AdventLinked — Planning Documents

## 1. Sitemap

```
/                           → Landing page (public)
├── /sign-in                → Sign in (public)
├── /sign-up                → Create account (public)
├── /onboarding             → Onboarding flow (auth required)
│
├── /feed                   → Main feed/dashboard (auth)
├── /profile/[id]           → User profile (auth)
├── /profile/edit           → Edit own profile (auth)
│
├── /network                → Discover/Network page (auth)
│
├── /jobs                   → Jobs & opportunities (auth)
├── /jobs/[id]              → Job detail (auth)
│
├── /messages               → Messaging inbox (auth)
├── /messages/[id]          → Conversation (auth)
│
└── /groups                 → Groups/community (auth)
    └── /groups/[id]        → Group detail (auth)
```

**Auth gates:** Landing, sign-in, sign-up are public. All other routes require authentication (simulated with mock auth state).

---

## 2. Component Architecture

### App Shell
- `AppShell` — Main layout wrapper (navbar + sidebar when logged in)
- `Navbar` — Top navigation, logo, search, user menu, dark mode toggle
- `Sidebar` — Left sidebar for feed (profile summary, nav links)
- `RightSidebar` — Optional right column (suggestions, events)

### Shared / Design System
- `Button` — Primary, secondary, ghost variants
- `Card` — Base card with subtle shadow, rounded corners
- `Avatar` — User avatar with fallback
- `Badge` — Tags, labels, status
- `Input`, `Textarea` — Form controls
- `Skeleton` — Loading states
- `EmptyState` — Empty state illustrations
- `ThemeProvider` — Dark mode context

### Feature Components
- **Landing:** `Hero`, `ValueProposition`, `FeatureSection`, `CTASection`, `Footer`
- **Auth:** `SignInForm`, `SignUpForm`, `OnboardingWizard`
- **Feed:** `PostComposer`, `PostCard`, `ReactionBar`, `CommentList`
- **Profile:** `ProfileHeader`, `ProfileSection`, `ExperienceCard`, `SkillTag`
- **Network:** `ConnectionCard`, `FilterSidebar`, `PeopleGrid`
- **Jobs:** `JobCard`, `JobFilters`, `JobDetailPanel`
- **Messaging:** `ConversationList`, `ChatWindow`, `MessageBubble`
- **Groups:** `GroupCard`, `GroupGrid`, `JoinedGroupsList`

### Layout Patterns
- **Single column** — Landing, auth
- **Three column** — Feed (sidebar | feed | right sidebar)
- **Two column** — Network, jobs, groups (main + detail/sidebar)
- **Split panel** — Messaging (list | chat)

---

## 3. Design System Summary

### Typography
- **Font:** Geist Sans (modern, readable) or DM Sans for warmth
- **Headings:** Semibold to Bold, clear hierarchy
- **Body:** Regular, 16px base, 1.5 line-height
- **Small:** 14px for secondary text

### Colors (Light Mode)
| Token       | Value           | Usage                    |
|------------|-----------------|--------------------------|
| primary    | #1a3d2f (forest)| Buttons, links, accents  |
| primary-dark| #0f2922        | Primary hover            |
| secondary  | #d4b896 (beige) | Soft backgrounds         |
| accent     | #b8860b (muted gold)| Highlights, badges   |
| background | #faf9f7        | Page background          |
| surface    | #ffffff         | Cards, modals            |
| muted      | #6b7280         | Secondary text           |
| border     | #e5e7eb         | Dividers, borders        |

### Colors (Dark Mode)
| Token       | Value           |
|------------|-----------------|
| primary    | #2d5a4a         |
| background | #0f1419         |
| surface    | #1a1f26         |
| muted      | #9ca3af         |
| border     | #2d3748         |

### Spacing
- Base unit: 4px
- Scale: 4, 8, 12, 16, 24, 32, 48, 64
- Section padding: 24px–48px
- Card padding: 20px–24px

### Border Radius
- sm: 6px
- md: 10px
- lg: 14px
- full: 9999px (avatars, pills)

### Shadows
- sm: subtle elevation
- md: cards at rest
- lg: modals, dropdowns

### Micro-interactions
- Button hover: slight scale (1.02) or brightness
- Card hover: subtle lift (shadow increase)
- Link underline: smooth transition
- Theme toggle: smooth crossfade
