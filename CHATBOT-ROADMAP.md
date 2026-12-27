# Chatbot Roadmap (Phase 2 — Plan Only, Not Yet Implemented)

A conversational Q&A chatbot over Rudy's résumé content, so a visitor can ask questions ("what's his experience with Snowflake?") instead of reading the whole page. This document is a plan for a future build — no code exists yet, and nothing here should be assumed to be live.

## Goal
Retrieval-augmented generation (RAG) over the résumé, answering visitor questions in natural language.

## Data source
`input_docs/R. Trigueros - Résumé.pdf`, chunked by section: education, certifications, each employer (one chunk per role within an employer), skills, and awards.

## Embedding & retrieval
Ollama was the original idea, but it's a poor fit here: it wants a persistent server with a model loaded in memory, which clashes with Vercel Functions' ephemeral, cold-start execution model — and it's overkill for a corpus this small (one résumé, on the order of 30-50 chunks).

Planned approach instead:
- Precompute chunk embeddings once, offline, using a small model: `Xenova/all-MiniLM-L6-v2` via the `@huggingface/transformers` package's `feature-extraction` pipeline (mean-pooled, normalized).
- Store the chunks + their vectors as a static JSON file checked into the repo (no database, no external vector store needed at this scale).
- At query time, a single Vercel Function embeds the visitor's question with the same model and computes in-memory cosine similarity against the stored vectors, returning the top-k chunks. No persistent server, no external vector DB service.

## Generation
The top-k chunks get injected into a prompt sent to OpenRouter's chat completions API. The OpenRouter API key lives only as a Vercel-encrypted environment variable and is called server-side, from inside the Function — never exposed client-side.

## Frontend
A simple chat widget that calls the Function's endpoint. Placement (a dedicated section vs. a floating widget) is still an open question.

## Open questions for when this phase actually starts
- Final embedding model/size tradeoff (start with MiniLM; revisit if retrieval quality needs it).
- Chat UI placement and visual treatment (needs its own pass through `DESIGN-STANDARD.md`).
- Rate-limiting the endpoint so the OpenRouter key can't be abused by anonymous traffic.
- Whether responses should stream.

## Status
Plan only. No code, no Vercel Function, no chat UI exists yet. Build this as its own follow-up task when the user is ready to start Phase 2.
