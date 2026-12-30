# Chatbot (Phase 2 — Implemented)

A conversational Q&A chatbot over Rudy's résumé content, so a visitor can ask questions ("what's his experience with Snowflake?") instead of reading the whole page. It lives as a floating widget, bottom-right, using Rudy's headshot (`icons/Chat Bot - Profile.jpeg`) as its avatar.

## Goal
Retrieval-augmented generation (RAG) over the résumé, answering visitor questions in natural language.

## Data source
`data/resume-chunks.json` — a hand-maintained array of `{ id, section, text }` chunks covering summary, education, each of the 5 primary certifications, the additional certifications (combined), skills, each employer (with roles and a fuller set of highlights than the public timeline shows — every fact in the underlying résumé PDF, not just the curated subset on the page), awards, and Rudy's music (artist name and his released songs with their chart recognitions, mirroring the page's Music section). When the résumé or music content changes, edit this file directly, then run `/refresh-embeddings`. There's no PDF re-parsing step — this JSON file is the single source of truth for what the bot can talk about.

## Embedding & retrieval
Both the original Ollama idea and the originally-planned local `transformers.js` (MiniLM) approach were dropped once OpenRouter added its own unified `/embeddings` endpoint — using it means one vendor, one API key, and no ML runtime bundled into the Vercel Function (no model weights to download, no cold-start risk, no bundle-size concerns).

- `scripts/build-embeddings.mjs` (dependency-free, Node 18+, run locally) reads `data/resume-chunks.json`, embeds every chunk via OpenRouter's `/embeddings` endpoint with `openai/text-embedding-3-small`, and writes `data/resume-embeddings.json` — the chunks plus their vectors, committed to the repo as a static file.
- At query time, `api/chat.js` embeds the visitor's question with the same model and computes in-memory cosine similarity against the stored vectors (plain JS, ~16 vectors — trivial), taking the top 4. No database, no external vector store.

## Generation
`api/chat.js` injects the top-k chunks into a prompt (system prompt from `prompts/system-prompt.js`, plus up to the last 6 messages of conversation history) and calls OpenRouter's chat completions API with `google/gemini-2.5-flash-lite` — cheap, large context, and reliable at staying on-script for a grounded-answer/refuse-off-topic system prompt. The `OPENROUTER_API_KEY` lives only as a Vercel-encrypted environment variable, read server-side inside the Function — never exposed client-side.

## Error handling
Any failure anywhere in the embed-retrieve-generate chain (401, 429, 500, network error, missing key, malformed response) is caught, logged server-side with `console.error` for debugging, and answered with a fixed fallback reply: *"I'm currently taking a break, but I'll get back to you shortly."* The frontend always gets a normal-looking response — it never has to special-case a server error. The widget's own `fetch` call has the same fallback for network failures that never reach the Function at all.

## Frontend
A floating circular button (bottom-right, using the headshot as its avatar) opens a chat panel styled with the site's existing design tokens. See `DESIGN-STANDARD.md` §7 for the visual spec and `SITE-CONTRACT.md` for open/close/keyboard behavior. Conversation history is kept client-side only, in memory, and resets on page reload — no localStorage, consistent with the site's no-persistence stance.

## Contact info
The system prompt instructs the bot to never recite Rudy's email or phone number directly, even if asked — it always points visitors to the Contact section instead. This reduces scraping/spam surface, since the bot's answers aren't rate-limited the way a human reading the page is.

## Known follow-ups (not yet built)
- No server-side rate limiting — would need persistent storage, which is out of scope for this static-site-plus-one-Function architecture. The practical guardrail for now is a monthly spend cap set in the OpenRouter dashboard.
- Responses are not streamed (single JSON reply per request).
- Retrieval is brute-force cosine similarity over all chunks — fine at this corpus size (~16 chunks); would need revisiting if the corpus grew substantially.
