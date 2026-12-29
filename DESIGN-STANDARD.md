# Design Standard: Personal Portfolio Site

Translates the "hip SF startup office" atmosphere from [PRD.md](PRD.md) into concrete visual decisions. Scope: single light theme (dark mode deferred — Nice-to-Have, not built now). When a visual decision isn't covered here, extend the existing palette/scale rather than introducing a new value.

---

## 1. Colour Palette

| Token | Hex | Role |
|---|---|---|
| `bg-primary` | `#FAF5EC` | Main page background — warm birch-paper cream, not pure white |
| `bg-secondary` | `#EFE4D3` | Alternating section background (e.g. Data vs Music vs Contact) to create rhythm without hard borders |
| `bg-deep-wood` | `#3E2E22` | Hero background base and footer/nav-on-scroll surfaces — espresso-walnut |
| `text-primary` | `#2A2118` | Body copy, headings on light backgrounds — warm near-black, never pure `#000` |
| `text-secondary` | `#6E5D4C` | Captions, labels, metadata, muted supporting text |
| `text-on-dark` | `#F5EFE4` | Text/headings on `bg-deep-wood` surfaces |
| `accent-primary` | `#2B6CA3` | Links, nav active state, buttons, icons — the "bay blue" |
| `accent-deep` | `#1E4F7A` | Hover/active state of accent-primary; always darker, never a different hue |
| `accent-mist` | `#BFD4E3` | Decorative only — tag backgrounds, subtle highlights, chip fills. Never used for text (fails contrast) |
| `border-grain` | `#D9C9AE` | Dividers, card borders, input/embed container outlines |

**Usage rules:**
- Light backgrounds (`bg-primary`, `bg-secondary`) always pair with `text-primary`/`text-secondary`. Dark backgrounds (`bg-deep-wood`) always pair with `text-on-dark`.
- `accent-primary` is the only hue used for interactivity signaling (links, active nav, CTA). Don't introduce a second accent hue for "success" or "warning" states — this site has none.
- `accent-mist` is a fill, never a foreground color — it does not meet text contrast on `bg-primary`.
- Only one dark surface (`bg-deep-wood`) exists site-wide: the Hero and the Footer/Contact close. Don't create a third background tone.

---

## 2. Typography

| Role | Family | Weight | Size (desktop) | Size (mobile) | Line height | Letter spacing |
|---|---|---|---|---|---|---|
| H1 (hero name) | Fraunces | 600 | 3.5rem / 56px | 2.25rem / 36px | 1.1 | -0.02em |
| H2 (section heading) | Fraunces | 600 | 2.25rem / 36px | 1.75rem / 28px | 1.15 | -0.015em |
| H3 (project/music item title) | Fraunces | 500 | 1.5rem / 24px | 1.25rem / 20px | 1.2 | -0.01em |
| Lead (tagline, intro blurbs) | Inter | 400 | 1.25rem / 20px | 1.125rem / 18px | 1.5 | 0 |
| Body | Inter | 400 | 1rem / 16px | 1rem / 16px | 1.6 | 0 |
| Nav / buttons / labels | Inter | 500 | 0.875rem / 14px | 0.875rem / 14px | 1.4 | +0.03em, uppercase |
| Caption / metadata | Inter | 400 | 0.875rem / 14px | 0.8125rem / 13px | 1.4 | 0 |
| Skill tags (chips) | IBM Plex Mono | 500 | 0.8125rem / 13px | 0.8125rem / 13px | 1.3 | +0.02em |

**Rules:**
- **Fraunces** (serif, warm/soft curves) is used for every heading level — it's the only typeface that carries the "crafted wood" warmth. Never use it for body copy or UI chrome.
- **Inter** (sans) handles everything functional: body text, nav, buttons, captions. It's the "clean startup" half of the contrast.
- **IBM Plex Mono** is reserved exclusively for skill tags in the Data section — a deliberate nod to code/data without turning the whole page technical. Don't use it anywhere else (no mono in body or headings).
- Heading weights never exceed 600 (no bold/700+ anywhere) — keeps the tone confident but not shouty.
- Scale ratio between levels is ~1.25 (major third); if a new text role is needed, pick the nearest existing size rather than inventing one.

---

## 3. Spacing

**Base unit: 8px.** Every margin, padding, and gap is a multiple of this unit (with 4px available only for fine adjustments inside compact components like tags).

| Token | Value | Use |
|---|---|---|
| `space-xs` | 4px | Icon-to-label gap, tag internal padding (vertical) |
| `space-sm` | 8px | Tight internal gaps (tag padding horizontal, inline icon spacing) |
| `space-md` | 16px | Default internal padding for small components, gap between related text lines |
| `space-lg` | 24px | Card internal padding; gap between grid items (project cards, music embeds) |
| `space-xl` | 32px | Gap between a section heading and its first content block |
| `space-2xl` | 48px | Section vertical padding on mobile; gap between major content groups |
| `space-3xl` | 64px | Nav height + breathing room above hero content |
| `space-4xl` | 96px | Section vertical padding on desktop (top and bottom of each full section) |

**Layout constants:**
- Max content width: **1120px**, centered.
- Side gutters: **24px** on mobile, **48px** on tablet, auto (centered via max-width) on desktop.
- Nav height: **72px** fixed.
- Grid gap (project cards, skill tags, music embeds): **24px**.
- Card internal padding: **24px** on all sides.

---

## 4. Texture and Atmosphere

- **Grain:** A fine, static (non-animated) noise/grain overlay sits on `bg-deep-wood` surfaces only (Hero, Footer) at **4–6% opacity**. Never applied over `bg-primary`/`bg-secondary` or behind body text — it must never reduce text legibility.
- **Gradient:** The Hero background uses one soft linear gradient, top-to-bottom: `bg-deep-wood` (#3E2E22) at the top easing into a 10–15% tint of `accent-mist` (#BFD4E3) at the bottom — wood desk fading into bay-fog sky. This gradient appears once, in the Hero only; no other section gets a gradient background.
- **Depth:** Cards (project cards, music embed containers) use a soft, warm-tinted shadow — never pure black. Spec: `box-shadow: 0 4px 16px rgba(42, 33, 24, 0.08)`, deepening to `rgba(42, 33, 24, 0.14)` on hover. This reads as an object resting on a desk, not a UI panel floating in space.
- **Blur:** Used once — the nav bar gets `backdrop-filter: blur(8px)` plus a semi-transparent `bg-primary` (85% opacity) once the page has scrolled past the Hero, so content passes beneath it legibly without a hard edge.
- **Corner radius:** 12px on cards and embed containers, 8px on buttons/tags, 0 on the nav bar. Soft, not sharp — but never fully pill-shaped (no 999px radii) except tag chips, which are fully rounded.

---

## 5. Interactions

**Timing scale:**
| Interaction type | Duration | Easing |
|---|---|---|
| Hover state (color, shadow, lift) | 150–200ms | `cubic-bezier(0.4, 0, 0.2, 1)` (ease-in-out) |
| Scroll-reveal entrance (section fade/slide-in) | 400–600ms | `cubic-bezier(0, 0, 0.2, 1)` (ease-out) |
| Mobile nav menu open/close | 250ms | `cubic-bezier(0.4, 0, 0.2, 1)` |

**Hover behaviour (ties to [SITE-CONTRACT.md](SITE-CONTRACT.md) §3.3):**
- Color shifts move toward `accent-primary` → `accent-deep`, never introduce a new hue.
- Lift effects are small: `translateY(-2px)` to `-4px` max — enough to register as responsive, never bouncy.
- No scale-up beyond 1.05x on any element; no elastic/spring/overshoot easing anywhere on the site.

**Emotional quality of movement:** Unhurried and tactile — the pace of someone sliding a mug across a wood desk, not a snappy SaaS dashboard. This rules out: fast (<100ms) mechanical snaps, bounce/elastic curves, autoplay or looping animation, and parallax. Every transition should feel deliberate and settled, reinforcing the calm-but-capable tone of the brand rather than drawing attention to itself.

---

## 6. Timeline (Résumé Section)

- **Line:** 2px solid `border-grain`, vertical, running the full height of the timeline container.
- **Dot:** 14px circle, `accent-primary` fill, with a 3px `bg-primary` ring around it so it reads as punching through the line. One per employer, centered on the line.
- **Employer logo:** shown as a ~40px badge inside the entry's content block (next to the employer name), not in place of the dot — the dot is the permanent marker, so the timeline still renders correctly before logos are uploaded.
- **Certification badges:** ~56px icon, centered, with the name below in Inter 500 / 0.8125rem and issuer + date below that in `text-secondary` / 0.75rem. Five across in a row, `space-lg` gap, wrapping to fewer per row on mobile.
- Entries are single-column (content always to the right of the line) at every viewport width — no left/right alternating layout, consistent with the rest of the site's single-column mobile pattern (see `SITE-CONTRACT.md` §3.4).

---

## 7. Project Thumbnails (Data Section)

- **Photo thumbnail** (site screenshot): fills the card's full width, 16:9 aspect ratio, `object-fit: cover`, 8px corner radius, `space-md` gap below it before the title.
- **Icon thumbnail** (e.g. a GitHub repo with no useful screenshot): same box dimensions, but centered on a solid `bg-deep-wood` fill with the mark in `text-on-dark` at 48px — reads as a deliberate badge, not a missing image.
- Both sit above the card's existing title/description/link, inside the same `.card` padding — no separate container needed.

## 8. Chat Widget

- **Toggle button:** 64px circle, fixed bottom-right (`space-lg` inset from both edges), showing Rudy's headshot (`icons/Chat Bot - Profile.jpeg`) as the avatar, `shadow-card`. Hover lifts to `shadow-card-hover` with a max 1.05x scale (same ceiling as the rest of the site's hover rule).
- **Panel:** 340px wide (full-width minus gutters on mobile), opens just above the toggle button with the same fade + 16px slide-up as other menu transitions (`dur-menu` / `ease-hover`). Header uses `bg-deep-wood` / `text-on-dark` (the site's one dark surface treatment), body is `bg-primary`.
- **Message bubbles:** user messages right-aligned on `accent-primary` / `text-on-dark`; bot messages left-aligned on `bg-secondary` / `text-primary`. 12px corner radius with the "origin" corner (bottom-right for user, bottom-left for bot) reduced to 4px, a common chat-bubble convention that reads as directional without needing a tail graphic.
- **Not a `.reveal` element** — it's a persistent control, not scroll content, so it doesn't fade in with the page.
- **Mobile:** panel expands to fill the viewport minus a small margin, rather than staying a fixed small popover.

---

## Open Items

- Dark mode is intentionally out of scope for this document (per PRD, it's Nice-to-Have). If it's prioritized later, it needs its own palette table — don't retrofit `bg-deep-wood`/`text-on-dark` as a dark-mode base, they're a single-surface treatment, not a full theme.
- Fraunces and IBM Plex Mono are Google Fonts (free, self-hostable); Inter is as well. No licensing blocker, but confirm font-loading strategy (self-hosted vs. Google Fonts CDN) fits the "fast load" Must-Have in the PRD — a CDN font request adds a render-blocking round trip if not handled with `font-display: swap`.
- The Timeline section's certification icons and employer logos are now uploaded, except the Deloitte Data Scientist Professional cert, which still shows the placeholder badge until that one icon is added to `icons/`.
