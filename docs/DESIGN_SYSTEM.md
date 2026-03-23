# AdventLinked — UI Design System

A minimal, premium design system that feels warm, trustworthy, faith-aligned, and modern—without clichés or visual noise.

---

## 1. Color Palette

### Principles
- **Trust over trend** — Steady, professional hues
- **Warmth without saccharine** — Soft neutrals and earthy accents
- **Calm confidence** — Deep greens, muted golds, warm whites

### Light Mode

| Token | Hex | Usage |
|-------|-----|-------|
| **primary** | `#1a3d2f` | Primary actions, links, active states, brand |
| **primary-hover** | `#0f2922` | Hover state for primary elements |
| **secondary** | `#d4b896` | Soft backgrounds, avatar fallbacks, subtle accents |
| **accent** | `#b8860b` | Highlights, badges, emphasis (muted gold) |
| **accent-foreground** | `#ffffff` | Text on accent backgrounds |
| **background** | `#faf9f7` | Page background (warm off-white) |
| **surface** | `#ffffff` | Cards, modals, elevated surfaces |
| **surface-hover** | `#f5f4f2` | Hover state for interactive surfaces |
| **foreground** | `#1a1a1a` | Primary text |
| **muted** | `#6b7280` | Secondary text, labels |
| **muted-foreground** | `#9ca3af` | Tertiary text |
| **border** | `#e5e7eb` | Borders, dividers, outlines |
| **card** | `#ffffff` | Card background |
| **card-hover** | `#fafaf9` | Card hover state |

### Dark Mode

| Token | Hex | Notes |
|-------|-----|-------|
| **background** | `#0f1419` | Deep, soft black |
| **surface** | `#1a1f26` | Elevated surfaces |
| **surface-hover** | `#242b33` | Interactive hover |
| **foreground** | `#f3f4f6` | Primary text |
| **primary** | `#2d5a4a` | Slightly lighter for visibility |
| **primary-hover** | `#3d7a68` | Hover |
| **accent** | `#c9a227` | Warmer gold for contrast |
| **border** | `#2d3748` | Subtle borders |

### Semantic Colors
- **Success:** `primary` (green)
- **Warning/Highlight:** `accent` (gold)
- **Error:** Use `#b91c1c` (red) sparingly—reserve for errors only
- **Link:** `primary`; hover: slightly lighter

---

## 2. Typography Scale

### Font Stack
- **Primary:** Geist Sans — clean, modern, excellent readability
- **Fallback:** `system-ui, -apple-system, sans-serif`

### Type Scale (4px base)

| Name | Size | Line height | Weight | Usage |
|------|------|------------|-------|-------|
| **display** | 36–48px | 1.1 | 700 | Hero headlines only |
| **h1** | 28–32px | 1.2 | 600–700 | Page titles |
| **h2** | 22–24px | 1.3 | 600 | Section headers |
| **h3** | 18–20px | 1.4 | 600 | Card titles, subsections |
| **body-lg** | 18px | 1.5 | 400 | Large body, intro text |
| **body** | 16px | 1.5 | 400 | Default body text |
| **body-sm** | 14px | 1.5 | 400 | Secondary content |
| **caption** | 12px | 1.4 | 400 | Labels, meta, timestamps |
| **overline** | 11px | 1.3 | 500 | Category labels, caps |

### Guidelines
- **Maximum line length:** ~65ch for body text
- **Headings:** Use sentence case; avoid all caps except overline
- **Hierarchy:** One h1 per page; clear step-down for h2, h3
- **Readability:** Body never below 14px

---

## 3. Spacing System

### Base Unit: 4px

| Token | Value | Usage |
|-------|-------|-------|
| **1** | 4px | Tight gaps, icon padding |
| **2** | 8px | Inline spacing |
| **3** | 12px | Related elements |
| **4** | 16px | Default gap |
| **5** | 20px | Card internal padding |
| **6** | 24px | Section spacing |
| **8** | 32px | Large gaps |
| **10** | 40px | Section breaks |
| **12** | 48px | Major sections |
| **16** | 64px | Hero/marketing sections |

### Layout Rules
- **Card padding:** 20px (5) or 24px (6)
- **Page horizontal padding:** 16px mobile, 24px tablet, 32px desktop
- **Vertical rhythm:** 24px between sections; 16px between related blocks

---

## 4. Button Styles

### Variants

| Variant | Background | Text | Use case |
|---------|-----------|------|----------|
| **Primary** | `primary` | white | Main CTAs, submit |
| **Secondary** | `secondary` | `secondary-foreground` | Soft actions |
| **Outline** | transparent | `foreground` | Secondary actions, cancel |
| **Ghost** | transparent | `foreground` | Tertiary, inline actions |
| **Link** | transparent | `primary` | Text links with underline on hover |

### Sizes

| Size | Height | Padding | Font |
|------|--------|---------|------|
| **sm** | 32px | 12px 16px | 14px |
| **md** | 40px | 16px 20px | 14px |
| **lg** | 48px | 20px 24px | 16px |

### States
- **Default:** Base styles
- **Hover:** Slight darkening or opacity change; primary uses `primary-hover`
- **Active:** `scale(0.98)` for tactile feedback
- **Disabled:** 50% opacity, no pointer events
- **Focus:** 2px ring using `primary` at 30% opacity

### Corner Radius
- **sm:** 6px
- **md:** 10px
- **lg:** 14px

---

## 5. Card Styles

### Base Card
- **Background:** `surface` / `card`
- **Border:** 1px `border`, or soft shadow
- **Radius:** 12–14px (`lg`)
- **Padding:** 20–24px
- **Shadow:** `0 1px 3px rgba(0,0,0,0.06)` at rest

### Card Variants

| Variant | Use case |
|---------|----------|
| **Default** | General content blocks |
| **Hover** | Clickable cards (profile, job, group)—shadow increases, background shifts to `card-hover` |
| **Elevated** | Modals, dropdowns—deeper shadow |

### Hover Behavior (interactive cards)
- Shadow: `0 4px 12px rgba(0,0,0,0.08)`
- Border: optional subtle `primary` tint
- Transition: 200ms ease

---

## 6. Form Inputs

### Text Input / Textarea
- **Height:** 40px (input), min 80px (textarea)
- **Padding:** 12px 16px
- **Border:** 1px `border`
- **Radius:** 10px
- **Background:** `surface`
- **Focus:** 2px ring `primary` at 30%; border color `primary`

### Placeholder
- Color: `muted` or `muted-foreground`
- Never rely on placeholder alone for labels

### Label
- **Position:** Above input
- **Size:** 14px
- **Weight:** 500
- **Spacing:** 6–8px below label

### Error State
- Border: red
- Helper text below in red, 12px

### Checkbox / Radio
- Use native with custom styling or design system component
- Size: 18–20px
- Color: `primary` when checked

---

## 7. Navigation Patterns

### Top Navbar
- **Height:** 56px
- **Background:** `surface` with optional subtle backdrop blur
- **Border:** Bottom 1px `border`
- **Sticky:** Yes, top-0, z-50
- **Content:** Logo left; nav links center/right; user/theme right

### Nav Links
- **Inactive:** `muted`; hover: `foreground` + `surface-hover` background
- **Active:** `primary` text + `primary/10` background
- **Spacing:** 8px vertical padding, 12px horizontal
- **Radius:** 8px for hit area

### Sidebar (Left)
- **Width:** 256px desktop
- **Sticky:** When scrolling
- **Content:** Profile summary card, optional nav shortcuts
- **Collapsed on mobile:** Hidden; use bottom nav instead

### Bottom Nav (Mobile)
- **Height:** 56px
- **Icons + labels:** 5 items max
- **Active:** `primary`; inactive: `muted`
- **Background:** `surface` with blur
- **Fixed:** Bottom, safe-area aware

---

## 8. Profile Card Patterns

### Connection Card (Network)
- **Layout:** Vertical, centered
- **Avatar:** 56px, top
- **Name:** 16px semibold
- **Headline:** 14px muted, 2-line clamp
- **Location:** 12px muted
- **Actions:** Connect + Message, full width
- **Skills:** 3 tags max, 12px, `secondary` badge
- **Card:** Interactive (hover), padding 20px

### Profile Header (Full Profile)
- **Cover:** 128–160px gradient (`primary/20` → `secondary/30`)
- **Avatar:** Overlapping cover, 96px, 4px border `card`
- **Name:** 24–28px bold
- **Headline:** 16px `primary`
- **Meta:** Location, connection count, 14px muted
- **Actions:** Right-aligned on desktop, stacked on mobile

### Sidebar Profile Summary
- **Avatar:** 56px
- **Name:** 14px semibold
- **Headline:** 12px muted, clamp 1–2 lines
- **Connection count:** 12px muted
- **Link:** Entire card clickable

---

## 9. Feed Post Patterns

### Post Card
- **Background:** `card`
- **Border:** 1px `border`
- **Radius:** 12px
- **Padding:** 20px
- **Shadow:** Subtle at rest; slightly increased on hover

### Post Header
- **Avatar:** 40px, left
- **Name:** 14px semibold, link
- **Headline:** 12px muted
- **Timestamp:** 12px muted
- **Spacing:** 12px between avatar and text block

### Post Content
- **Body:** 16px, line-height 1.5
- **Max lines:** Unclamped; full content visible
- **Image:** Optional, 16:9 or 4:3, rounded 8px

### Post Actions
- **Layout:** Row, spaced evenly or right-aligned
- **Items:** Like, Comment, Share
- **Style:** Icon + label, 14px, `muted` default; `primary` when active
- **Hit area:** Min 44px tap target on mobile

### Post Composer
- **Avatar:** 40px left
- **Textarea:** Placeholder “Share an update…”
- **Height:** Min 80px, max ~200px
- **Submit:** Primary button, right-aligned

---

## 10. Mobile Responsive Behavior

### Breakpoints
- **sm:** 640px
- **md:** 768px
- **lg:** 1024px
- **xl:** 1280px

### Layout Shifts
| Viewport | Feed | Network | Jobs | Messages |
|----------|------|---------|------|----------|
| **&lt; 768px** | Single column; no sidebars | Single column | List stacks above detail | Full-screen list or chat |
| **768–1024px** | Center + optional left sidebar | 2 columns | Sidebar + list or list + detail | Side-by-side if space |
| **&gt; 1024px** | 3 columns | 3 columns | 3 columns | Side-by-side |

### Mobile-Specific
- **Touch targets:** Min 44×44px
- **Bottom nav:** Visible on app routes &lt; 768px
- **Top nav:** Simplified; hamburger or condensed links as needed
- **Cards:** Full width; padding 16px
- **Modals/Sheets:** Full-screen or bottom sheet on mobile
- **Typography:** No size reduction; maintain 16px body minimum

### Hide/Show Rules
- **Left sidebar:** Hidden &lt; lg
- **Right sidebar:** Hidden &lt; xl
- **Desktop nav links:** Hidden &lt; md; use bottom nav

---

## Quick Reference

```
Colors:    primary #1a3d2f | secondary #d4b896 | accent #b8860b
Spacing:   4px base → 4, 8, 12, 16, 24, 32, 48, 64
Radius:    sm 6px | md 10px | lg 14px
Shadows:   sm 0 1px 3px | md 0 4px 12px | lg 0 8px 24px
Transitions: 200ms ease
```
