# CLAUDE.md

## Project Identity
A single-page static website for Rudy Trigueros that walks visitors through his career in data analytics/science/engineering and his music, in one scroll. It's built to serve two audiences at once — casual visitors getting to know him, and employers/clients evaluating his work — inside a "hip San Francisco startup office" atmosphere: wood tones paired with San Francisco Bay blues.

## Stack
- Static single-page site: **one `index.html` file**, with CSS and JavaScript embedded in it (no separate `.css`/`.js` files). An `/icons` folder holds static image assets (e.g. platform logos) referenced by `<img>` — the "single file" rule covers markup/style/behavior, not images.
- No frameworks, no npm, no build tools. Nothing to install or compile — the HTML file is the deployable artifact.
- No backend, no database, no authentication for the site itself. The one exception is `api/chat.js`, a single Vercel Function powering the chat widget's RAG pipeline — see `CHATBOT-ROADMAP.md`. Everything else is client-side CSS/JS only.

## Supporting Documents
Read these before making the related kind of decision — don't duplicate their content here or re-derive it from scratch.

| Document | Read it when... |
|---|---|
| [PRD.md](PRD.md) | You need the product rationale: personas, feature priority (Must/Should/Nice-to-Have), or success criteria. |
| [CONTENT-MODEL.md](CONTENT-MODEL.md) | You're adding or editing a content field and need its description, format, or length/tone constraint. |
| [SITE-CONTRACT.md](SITE-CONTRACT.md) | You're building page structure or any interactive behavior: section order, nav/scroll behavior, hover states, mobile layout changes. |
| [DESIGN-STANDARD.md](DESIGN-STANDARD.md) | You're making a visual decision: color, typography, spacing, texture/atmosphere effects, or transition timing/easing. |
| [CHATBOT-ROADMAP.md](CHATBOT-ROADMAP.md) | You're working on the chat widget, `api/chat.js`, `data/resume-chunks.json`, or `prompts/system-prompt.js` — covers the RAG architecture, model choices, and error-handling approach. |
