# Site Contract: Personal Portfolio Site

Derived from [PRD.md](PRD.md) and [CONTENT-MODEL.md](CONTENT-MODEL.md). Static site: no backend, no database, no authentication, with one scoped exception — the chat widget (§2.7/§3.6) calls a single Vercel Function (`api/chat.js`); see [CHATBOT-ROADMAP.md](CHATBOT-ROADMAP.md). Everything else below is CSS/JavaScript only, running client-side.

**Assumptions carried forward from open items in the content model** (revisit if wrong): Data section appears before Music section; the Hero uses name + tagline over a textured wood/bay-blue background, with no personal photo required.

---

## 1. Page Structure

| Order | Section | Purpose |
|---|---|---|
| 1 | Navigation | Lets a visitor jump directly to any section without scrolling through the whole page. |
| 2 | Hero | Establishes identity and sets the wood + bay-blue atmosphere the instant the page loads. |
| 3 | Résumé | Gives a scannable, chronological walkthrough of his experience so employers can verify it without leaving the page. |
| 4 | Data | Demonstrates professional data analytics/science/engineering capability to employers and clients. |
| 5 | Music | Shows the creative side of his work and gives visitors direct access to listen. |
| 6 | Contact | Gives every visitor — casual or professional — a frictionless way to reach him. |

---

## 2. Content Inventory

### 2.1 Navigation
| Field | Description | Constraints |
|---|---|---|
| Nav items | Anchor links to Hero, Résumé, Data, Music, Contact | Exactly 5 items; label ≤ 10 characters each |

### 2.2 Hero
| Field | Description | Constraints |
|---|---|---|
| Full name | Primary identity | Plain text, 1 line |
| Tagline | One-line summary of who he is / what he does | ≤ 90 characters, single sentence, no trailing period |
| Intro blurb *(optional)* | 1–2 sentence hook bridging data + music | ≤ 220 characters, warm/informal tone |
| Background visual | Wood-texture + bay-blue themed background | Design asset, not copy |

### 2.3 Résumé
| Field | Description | Constraints |
|---|---|---|
| Section heading | e.g. "Résumé" | ≤ 5 words |
| Intro blurb *(optional)* | Short line framing the walkthrough | ≤ 150 characters |
| Certifications (repeating) | Featured strip above the timeline | Exactly 5 items; each: Icon (badge image), Name, Issuer, Date |
| Timeline entries (repeating) | One per employer, most recent first | Exactly 4 items; each: Employer name, Logo (image), Location, Overall date range, Roles (repeating: title + date range), Highlights (2–3 curated bullets, ≤ 160 characters each) |

### 2.4 Data
| Field | Description | Constraints |
|---|---|---|
| Section heading | e.g. "Data" | ≤ 5 words |
| Career narrative | Background, focus areas, kind of problems solved | 2–4 sentences, professional but approachable tone |
| Skills list | Flat list of skills/tools | 6–12 tags, single words or short phrases |
| Projects (repeating) | Representative work samples | 2–4 items; each: Title (≤ 6 words), Thumbnail (image), Description (1–2 sentences), Link (external URL) |

### 2.5 Music
| Field | Description | Constraints |
|---|---|---|
| Section heading | e.g. "Music" | ≤ 5 words |
| Intro blurb *(optional)* | Short line on his relationship to music | ≤ 150 characters |
| Songs (table, repeating) | Rendered as a table: Song / Player / Info columns | 1–6 rows; each: Song title (≤ 8 words), Player (embedded iframe when available, otherwise a fallback link), Info (0+ award entries, each a logo + description pair) |

### 2.6 Contact
| Field | Description | Constraints |
|---|---|---|
| Section heading | e.g. "Contact" | ≤ 5 words |
| Prompt line | Short call-to-action inviting contact | ≤ 100 characters |
| Email | `mailto:` link | Single valid email address |
| External profile links (repeating) | LinkedIn, GitHub, social, etc. | 0–5 items; each: Label, URL |

### 2.7 Chat Widget
| Field | Description | Constraints |
|---|---|---|
| Avatar | Rudy's headshot, used on both the toggle button and the panel header | `icons/Chat Bot - Profile.jpeg` |
| Greeting message | First bot message shown when the panel opens | 1 short sentence, fixed/static (not generated) |
| Conversation | User/bot message exchange | Not page content — generated at runtime via `api/chat.js`; see `CHATBOT-ROADMAP.md` |

---

## 3. Behaviour Spec

### 3.1 Navigation Behaviour
- Nav bar is fixed/sticky to the top of the viewport at all scroll positions.
- Clicking a nav item scrolls to its target section (anchor-based, via `scroll-behavior: smooth` or JS fallback); no page reload.
- The nav item matching the section currently in view is visually marked active (scrollspy via `IntersectionObserver`, JS only — no network calls).

### 3.2 Scroll Behaviour
- Vertical scroll only; no scroll-snap (continuous, natural scrolling).
- As each section enters the viewport, its content fades/slides in once (opacity 0→1, slight upward translate, ~400–600ms ease-out). Triggers once per element via `IntersectionObserver`; does not re-trigger on scroll-back.
- Each Résumé timeline entry gets this same treatment individually, triggering as it scrolls into view — safe here since entries are `div`s, not table rows (the Music table's rows use a single wrapper-level reveal instead, since CSS transforms don't apply to `table-row` boxes).
- Users with `prefers-reduced-motion: reduce` see no scroll-triggered animation — content renders in its final state immediately.

### 3.3 Hover States by Element Type
| Element | Hover behaviour |
|---|---|
| Nav links | Underline or color shift to bay-blue accent; ~150ms ease |
| Project cards | Slight lift (`translateY(-2px)`–`-4px`) + shadow increase; ~200ms ease |
| Music embed items | Border or background tint shift to bay-blue accent; ~150ms ease |
| Contact links / social icons | Color shift to bay-blue accent; icon may scale ~1.05x; ~150ms ease |
| Any clickable element | `cursor: pointer` |

### 3.4 Mobile Layout Changes (breakpoint: ~768px)
- Navigation collapses into a hamburger menu; tapping opens a full-width (or slide-in) overlay listing the same 5 anchor links, closes on link tap or outside-tap.
- Skills tags and project cards reflow from multi-column grid to single column.
- Music embeds stack vertically, full width.
- The Résumé timeline's vertical line and dots shift to the left edge of the viewport, with entry content occupying the full width to the right — consistent with the site's single-column mobile pattern elsewhere.
- Hero tagline/name font sizes scale down; background visual crops/repositions for portrait aspect ratio.
- All tap targets (nav items, links, cards) sized ≥ 44×44px.

### 3.5 Transitions & Animations Summary
- Mobile menu open/close: slide or fade, ~250ms ease.
- Section fade/slide-in on first scroll into view, as described in 3.2.
- All hover transitions, as described in 3.3.
- No autoplay animation, no parallax, no animation blocking initial content render (first paint shows real content, not blank/loading state).

### 3.6 Chat Widget Behaviour
- The toggle button is present on every section, fixed bottom-right, always on top (`z-index` above the nav).
- Clicking the toggle opens the panel (fade + slide-up, ~250ms, same timing as the mobile menu); clicking it again, clicking the panel's close button, or pressing `Escape` closes it.
- Opening the panel moves focus into the message input; closing it returns focus to the toggle button, so keyboard users never lose their place.
- Sending a message appends it to the log immediately, shows a pending placeholder for the bot's reply, then replaces that placeholder once the response arrives — never a blank/frozen state while waiting.
- The send control is disabled while a request is in flight, to prevent double-sends.
- Any failure (server error, network failure) renders as a normal-looking bot message with a fixed fallback line — there is no distinct "error" UI state.
- Conversation history lives only in page memory; it is not persisted and resets on reload.
