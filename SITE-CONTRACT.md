# Site Contract: Personal Portfolio Site

Derived from [PRD.md](PRD.md) and [CONTENT-MODEL.md](CONTENT-MODEL.md). Static site: no backend, no database, no authentication. All behaviour below is CSS/JavaScript only, running client-side.

**Assumptions carried forward from open items in the content model** (revisit if wrong): Data section appears before Music section; the Hero uses name + tagline over a textured wood/bay-blue background, with no personal photo required.

---

## 1. Page Structure

| Order | Section | Purpose |
|---|---|---|
| 1 | Navigation | Lets a visitor jump directly to any section without scrolling through the whole page. |
| 2 | Hero | Establishes identity and sets the wood + bay-blue atmosphere the instant the page loads. |
| 3 | Data | Demonstrates professional data analytics/science/engineering capability to employers and clients. |
| 4 | Music | Shows the creative side of his work and gives visitors direct access to listen. |
| 5 | Contact | Gives every visitor — casual or professional — a frictionless way to reach him. |

---

## 2. Content Inventory

### 2.1 Navigation
| Field | Description | Constraints |
|---|---|---|
| Nav items | Anchor links to Hero, Data, Music, Contact | Exactly 4 items; label ≤ 10 characters each |

### 2.2 Hero
| Field | Description | Constraints |
|---|---|---|
| Full name | Primary identity | Plain text, 1 line |
| Tagline | One-line summary of who he is / what he does | ≤ 90 characters, single sentence, no trailing period |
| Intro blurb *(optional)* | 1–2 sentence hook bridging data + music | ≤ 220 characters, warm/informal tone |
| Background visual | Wood-texture + bay-blue themed background | Design asset, not copy |

### 2.3 Data
| Field | Description | Constraints |
|---|---|---|
| Section heading | e.g. "Data" | ≤ 5 words |
| Career narrative | Background, focus areas, kind of problems solved | 2–4 sentences, professional but approachable tone |
| Skills list | Flat list of skills/tools | 6–12 tags, single words or short phrases |
| Projects (repeating) | Representative work samples | 2–4 items; each: Title (≤ 6 words), Description (1–2 sentences), Link (external URL) |

### 2.4 Music
| Field | Description | Constraints |
|---|---|---|
| Section heading | e.g. "Music" | ≤ 5 words |
| Intro blurb *(optional)* | Short line on his relationship to music | ≤ 150 characters |
| Embeds (repeating) | Third-party players (Spotify/SoundCloud/YouTube) | 1–6 items; each: Platform, Embed URL/ID, Caption (≤ 8 words) |

### 2.5 Contact
| Field | Description | Constraints |
|---|---|---|
| Section heading | e.g. "Contact" | ≤ 5 words |
| Prompt line | Short call-to-action inviting contact | ≤ 100 characters |
| Email | `mailto:` link | Single valid email address |
| External profile links (repeating) | LinkedIn, GitHub, social, etc. | 0–5 items; each: Label, URL |

---

## 3. Behaviour Spec

### 3.1 Navigation Behaviour
- Nav bar is fixed/sticky to the top of the viewport at all scroll positions.
- Clicking a nav item scrolls to its target section (anchor-based, via `scroll-behavior: smooth` or JS fallback); no page reload.
- The nav item matching the section currently in view is visually marked active (scrollspy via `IntersectionObserver`, JS only — no network calls).

### 3.2 Scroll Behaviour
- Vertical scroll only; no scroll-snap (continuous, natural scrolling).
- As each section enters the viewport, its content fades/slides in once (opacity 0→1, slight upward translate, ~400–600ms ease-out). Triggers once per element via `IntersectionObserver`; does not re-trigger on scroll-back.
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
- Navigation collapses into a hamburger menu; tapping opens a full-width (or slide-in) overlay listing the same 4 anchor links, closes on link tap or outside-tap.
- Skills tags and project cards reflow from multi-column grid to single column.
- Music embeds stack vertically, full width.
- Hero tagline/name font sizes scale down; background visual crops/repositions for portrait aspect ratio.
- All tap targets (nav items, links, cards) sized ≥ 44×44px.

### 3.5 Transitions & Animations Summary
- Mobile menu open/close: slide or fade, ~250ms ease.
- Section fade/slide-in on first scroll into view, as described in 3.2.
- All hover transitions, as described in 3.3.
- No autoplay animation, no parallax, no animation blocking initial content render (first paint shows real content, not blank/loading state).
