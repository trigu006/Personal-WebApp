# Product Requirements Document: Personal Portfolio Site

## 1. Vision
A single-page static site that tells the story of Rudy Trigueros's career and creative life in one scroll — grounded in data work and expressed through music — so that anyone, from a curious visitor to a hiring manager, leaves knowing who he is and how to reach him. The site should feel like stepping into a warm, wood-toned SF startup office with a view of the bay: professional but human, technical but not sterile.

## 2. User Personas
- **The Curious Visitor** — a friend, acquaintance, or social-media follower who wants a quick, personable overview of who this person is and what they do.
- **The Hiring Manager / Recruiter** — evaluating data analytics/science/engineering skills; needs fast access to experience, skills, and a way to make contact.
- **The Prospective Client / Collaborator** — looking to contract data or music services; wants proof of capability and a low-friction way to reach out.

## 3. Feature List

### Must-Have (static-site constraints: no backend, no database, no auth)
- Single scrollable page with clear navigation/anchor links to each section
- Hero section with name, short tagline, and visual identity (wood + bay-blue theme)
- Résumé section: featured certifications strip plus a chronological, employer-by-employer timeline built from his résumé
- Data section: career narrative, skills, and representative projects (static text/images, optionally linking to external case studies, GitHub, or PDFs)
- Music section: embedded players via third-party platforms (e.g., Spotify, SoundCloud, YouTube embeds) — no self-hosted audio backend needed
- Contact section with `mailto:` link and/or links to external profiles (LinkedIn, GitHub, social) — no contact form requiring server processing
- Responsive layout (mobile, tablet, desktop)
- Fast load time (static HTML/CSS/JS, optimized images, no build-blocking dependencies)

### Should-Have
- Smooth scroll / subtle section transition animations
- Downloadable resume/CV (static PDF link)
- Light SEO basics (meta tags, Open Graph tags for link previews)
- Favicon and custom tab title matching brand

### Nice-to-Have
- Dark/light mode toggle
- Subtle parallax or hover micro-interactions on project/music cards
- Simple analytics via a privacy-friendly static-compatible script (e.g., Plausible/Umami snippet)
- Easter egg or playful detail tying data + music themes together
- AI chatbot (RAG over résumé content, LLM via OpenRouter) — implemented; see `CHATBOT-ROADMAP.md`

## 4. Technical Constraints
- Must be fully static: HTML/CSS/JS only, deployable to any static host (e.g., GitHub Pages, Netlify, Vercel static)
- No backend server, no database, no user authentication
- No server-side form processing — contact must use `mailto:` or third-party form services (if a form is ever added) or external links
- Music playback relies on third-party embeds, not self-hosted media infrastructure
- Must work without JavaScript for core content (progressive enhancement) where feasible
- Phase 2 exception: the RAG chatbot introduces one minimal serverless backend route (`api/chat.js`, a Vercel Function, for retrieval + OpenRouter calls) scoped to that one feature only — the rest of the site stays fully static with no backend

## 5. Design Standard (Summary)
The visual language evokes a hip San Francisco startup office: warm wood-grain textures and surfaces, paired with cool bay-blue accents reflecting the water and fog. Typography is clean and modern, contrasted against organic, tactile backgrounds (desk textures, coffee-mug accents) to keep the technical content feeling approachable. The overall tone is polished but informal — credible enough for a recruiter, warm enough for a friend.

## 6. Success Criteria
- A visitor can understand the person's professional background and listen to/access their music within one scroll, no clicks required to see both sections
- A hiring manager/client can find contact information within 10 seconds of landing on the page
- The site loads in under 2 seconds on a standard broadband connection
- The site renders correctly on the latest versions of Chrome, Safari, and Firefox, on both mobile and desktop
- The design is recognizable as "SF startup / wood + bay-blue" by a first-time viewer without explanation
