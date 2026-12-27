---
description: Regenerate data/resume-embeddings.json from data/resume-chunks.json after a résumé update
---

# Refresh Résumé Embeddings

Run this whenever `data/resume-chunks.json` has been edited to reflect a résumé change, and the chatbot needs to know about it.

## 1. Make sure the API key is available
- Check if `OPENROUTER_API_KEY` is set: `node -e "require('fs').existsSync('.env.local') && console.log(require('fs').readFileSync('.env.local','utf8').includes('OPENROUTER_API_KEY'))"` or just check whether `.env.local` exists at the repo root.
- If it's missing: if the Vercel project is linked (`.vercel/` exists), run `vercel env pull .env.local` to fetch it. Otherwise, stop and ask the user to either run that command themselves or paste the key into a new `.env.local` file as `OPENROUTER_API_KEY=...` — never ask the user to paste the key directly into chat.

## 2. Run the embedding script
Run `node scripts/build-embeddings.mjs` from the repo root. It reads `data/resume-chunks.json`, calls OpenRouter's embeddings endpoint, and writes `data/resume-embeddings.json`.

If it fails, report the error — don't retry blindly. A 401 means the key is wrong/expired; any other error, show the message and stop.

## 3. Report and remind
- Report how many chunks were embedded (the script prints this).
- Remind the user: `data/resume-embeddings.json` is a static file bundled into the `api/chat.js` Vercel Function — the running site won't see the update until this file is committed, pushed, and redeployed.
- Don't commit or push automatically — that's a separate step (e.g. via `/github-publish`), left to the user to trigger.
