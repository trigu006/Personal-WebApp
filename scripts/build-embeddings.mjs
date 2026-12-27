#!/usr/bin/env node
// Reads data/resume-chunks.json, embeds each chunk via OpenRouter, writes
// data/resume-embeddings.json. Dependency-free: Node 18+ only (global fetch).
// Run with: node scripts/build-embeddings.mjs

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHUNKS_PATH = path.join(ROOT, 'data', 'resume-chunks.json');
const OUTPUT_PATH = path.join(ROOT, 'data', 'resume-embeddings.json');
const ENV_LOCAL_PATH = path.join(ROOT, '.env.local');
const EMBEDDING_MODEL = 'openai/text-embedding-3-small';

function loadEnvLocal() {
  if (!existsSync(ENV_LOCAL_PATH)) return;
  const lines = readFileSync(ENV_LOCAL_PATH, 'utf8').split('\n');
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!(key in process.env)) process.env[key] = value;
  }
}

async function main() {
  loadEnvLocal();

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    console.error(
      'Missing OPENROUTER_API_KEY. Set it in .env.local or export it before running this script.'
    );
    process.exit(1);
  }

  const chunks = JSON.parse(readFileSync(CHUNKS_PATH, 'utf8'));
  if (!Array.isArray(chunks) || chunks.length === 0) {
    console.error(`No chunks found in ${CHUNKS_PATH}`);
    process.exit(1);
  }

  console.log(`Embedding ${chunks.length} chunks with ${EMBEDDING_MODEL}...`);

  const response = await fetch('https://openrouter.ai/api/v1/embeddings', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: EMBEDDING_MODEL,
      input: chunks.map((c) => c.text),
    }),
  });

  if (!response.ok) {
    const body = await response.text().catch(() => '');
    console.error(`OpenRouter embeddings request failed: ${response.status} ${response.statusText}\n${body}`);
    process.exit(1);
  }

  const json = await response.json();
  if (!json.data || json.data.length !== chunks.length) {
    console.error('Unexpected response shape from OpenRouter embeddings API.');
    process.exit(1);
  }

  const withEmbeddings = chunks.map((chunk, i) => ({
    ...chunk,
    embedding: json.data[i].embedding,
  }));

  writeFileSync(OUTPUT_PATH, JSON.stringify(withEmbeddings), 'utf8');
  console.log(`Wrote ${withEmbeddings.length} embedded chunks to ${OUTPUT_PATH}`);
}

main().catch((err) => {
  console.error('Failed to build embeddings:', err);
  process.exit(1);
});
