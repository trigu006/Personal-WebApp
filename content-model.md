# Content Model: Personal Portfolio Site

Derived from [PRD.md](PRD.md) — Must-Have features only. Sections listed in the order they appear on the page.

## 1. Navigation
| Field | Description | Constraints |
|---|---|---|
| Nav items | Anchor links to each page section | Exactly 5 items: Home, Résumé, Data, Music, Contact. Label text ≤ 10 characters each. |

## 2. Hero
| Field | Description | Constraints |
|---|---|---|
| Full name | Primary identity on the page | Plain text, 1 line |
| Tagline | One-line summary of who he is / what he does | ≤ 90 characters, single sentence, no period at end (headline style) |
| Intro blurb *(optional)* | 1–2 sentence personal hook bridging data + music | ≤ 220 characters, first-person or neutral, warm/informal tone |
| Background visual | Wood-texture + bay-blue themed background/photo | Design asset, not copy — sourced/created during visual design, not content entry |

## 3. Résumé Section
Derived from `input_docs/R. Trigueros - Résumé.pdf`.

| Field | Description | Constraints |
|---|---|---|
| Section heading | e.g. "Résumé" | ≤ 5 words |
| Intro blurb *(optional)* | Short line framing the walkthrough | ≤ 150 characters |
| Certifications (repeating) | Featured strip of primary certifications, shown above the timeline | Exactly 5 items: PMP, Deloitte Data Scientist Professional, AWS Certified Machine Learning Engineer Associate, SnowPro Core, Tableau Desktop Specialist. Each item: **Icon** (official badge image asset), **Name**, **Issuer**, **Date** |
| Timeline entries (repeating) | One entry per employer, descending date order (most recent first) | Exactly 4 items: JPMorganChase, Deloitte, Bank of America, DISH. Each item: **Employer name**, **Logo** (image asset), **Location**, **Overall date range**, **Roles** (repeating: title + date range), **Highlights** (2–3 curated bullets, ≤ 160 characters each — not verbatim resume bullets) |

## 4. Data Section (Analytics / Science / Engineering)
| Field | Description | Constraints |
|---|---|---|
| Section heading | e.g. "Data" or "What I Build" | ≤ 5 words |
| Career narrative | Short paragraph: background, focus areas, what kind of problems he solves | 2–4 sentences, professional but approachable tone |
| Skills list | Flat list of skills/tools (e.g. Python, SQL, dbt) | 6–12 tags, single words or short phrases, no descriptions |
| Projects (repeating block) | Representative work samples | 2–4 items. Each item: **Title** (≤ 6 words), **Thumbnail** (image asset — a site screenshot, or an icon-style placeholder such as the GitHub mark for a code repo), **Description** (1–2 sentences), **Link** (external URL — GitHub, case study, or PDF) |

## 5. Music Section
| Field | Description | Constraints |
|---|---|---|
| Section heading | e.g. "Music" | ≤ 5 words |
| Intro blurb *(optional)* | Short line on his relationship to music | ≤ 150 characters |
| Songs (table, 1 row per song) | Rendered as a table with three columns | 1–6 rows. Each row: **Song title** (≤ 8 words), **Player** (an embedded iframe widget when a usable embed URL exists for the platform — Spotify/SoundCloud/YouTube — otherwise a fallback link that opens the track's page in a new tab), **Info** (0 or more award/recognition entries, each a logo + short description pair, logo left and description right; description ≤ 100 characters per entry) |

## 6. Contact Section
| Field | Description | Constraints |
|---|---|---|
| Section heading | e.g. "Contact" or "Get in Touch" | ≤ 5 words |
| Prompt line | Short call-to-action inviting contact | ≤ 100 characters |
| Email | `mailto:` link | Single valid email address |
| External profile links (repeating block) | LinkedIn, GitHub, social, etc. | 0–5 items. Each item: **Label**, **URL** |

---

## Gaps Between PRD and Content Model

1. **Section order unspecified** — the PRD doesn't say whether Data or Music comes first. This model puts Data before Music on the assumption that employer/client audiences land first; confirm or reverse.
2. **Hero visual identity is undefined as content** — PRD's Must-Have says "visual identity (wood + bay-blue theme)" but doesn't say if a personal photo is required or if the hero is text/texture only. Needs a decision.
3. **No minimum/maximum counts in the PRD** — number of projects, skills, and music embeds are not specified anywhere; the ranges above are assumptions, not requirements.
4. **Resume/CV download is Should-Have, not Must-Have** — excluded here per your "minimal, Must-Have only" instruction. Flagging so it's not forgotten if it gets prioritized later.
5. **No phone number or location field** — PRD's Must-Have contact requirement only covers email/external links; confirm nothing else (phone, city) is expected.
6. **No tone/length guidance in the PRD itself** — all length/tone constraints above are inferred to fit a concise single-page layout, not sourced from the PRD. Worth a quick gut-check against your actual voice.
7. **Résumé section logo/badge assets are pending** — the 5 certification icons and 4 employer logos in the Résumé section aren't uploaded yet; the section's markup can't be built until they land in `icons/`.
8. **The 5 "Additional Certifications" aren't shown anywhere** — CSPO, Azure Fundamentals, PCAP, SAS Certified Associate, and Six Sigma Black Belt are on the résumé PDF but, per your choice, don't appear in the featured strip or elsewhere on the site. Say the word if you want them surfaced later (e.g. a lighter-weight list below the main 5).
