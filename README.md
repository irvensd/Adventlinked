# AdventLinked

A faith-centered professional networking platform for Seventh-day Adventist Christians. Connect with professionals, discover opportunities, and build meaningful connections rooted in shared values.

## Features

- **Landing page** — Hero, value proposition, feature sections, CTA
- **Auth flow** — Sign in, sign up, multi-step onboarding
- **Feed** — Post composer, community posts, reactions, comments
- **Profiles** — Experience, education, ministry, skills, projects
- **Network** — Discover people, filters, connection cards
- **Jobs** — Faith-aligned opportunities, filters, detail panel
- **Messages** — Two-panel messaging with conversation list
- **Groups** — Community groups, join/leave, discover

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Lucide React icons
- Mock data (no backend)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Sign in with any email/password to explore the app.

## Demo Flow

1. Visit the landing page
2. Click **Get started** or **Sign in**
3. Create an account (any email/password) or sign in
4. Complete onboarding (optional steps)
5. Explore feed, network, jobs, messages, and groups

## Project Structure

```
src/
├── app/
│   ├── (auth)/        # sign-in, sign-up, onboarding
│   ├── (app)/         # feed, network, jobs, messages, groups, profile
│   └── (marketing)/   # landing page
├── components/
│   ├── feed/
│   ├── landing/
│   ├── layout/
│   ├── network/
│   └── ui/
├── contexts/
├── data/              # mock JSON-like data
└── lib/
```
