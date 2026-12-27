// Vercel serverless Function: POST /api/chat
// RAG over the résumé: embeds the question, finds the closest precomputed
// résumé chunks, and asks an OpenRouter chat model to answer grounded in them.
// This is the one scoped backend exception documented in CLAUDE.md / PRD.md —
// the rest of the site stays fully static.

const { SYSTEM_PROMPT } = require('../prompts/system-prompt.js');
const resumeChunks = require('../data/resume-embeddings.json');

const EMBEDDING_MODEL = 'openai/text-embedding-3-small';
const CHAT_MODEL = 'google/gemini-2.5-flash-lite';
const TOP_K = 4;
const MAX_MESSAGE_LENGTH = 2000;
const MAX_HISTORY_MESSAGES = 6;
const FALLBACK_TEXT = "I'm currently taking a break, but I'll get back to you shortly.";

function cosineSimilarity(a, b) {
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

async function embedText(text, apiKey) {
  const response = await fetch('https://openrouter.ai/api/v1/embeddings', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ model: EMBEDDING_MODEL, input: text }),
  });
  if (!response.ok) {
    throw new Error(`Embeddings request failed: ${response.status}`);
  }
  const json = await response.json();
  return json.data[0].embedding;
}

function retrieveContext(queryEmbedding) {
  const scored = resumeChunks.map((chunk) => ({
    chunk,
    score: cosineSimilarity(queryEmbedding, chunk.embedding),
  }));
  scored.sort((a, b) => b.score - a.score);
  return scored
    .slice(0, TOP_K)
    .map(({ chunk }) => `[${chunk.section}] ${chunk.text}`)
    .join('\n\n');
}

async function generateReply(contextText, history, message, apiKey) {
  const trimmedHistory = Array.isArray(history) ? history.slice(-MAX_HISTORY_MESSAGES) : [];
  const messages = [
    { role: 'system', content: `${SYSTEM_PROMPT}\n\nRésumé context:\n${contextText}` },
    ...trimmedHistory
      .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
      .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_MESSAGE_LENGTH) })),
    { role: 'user', content: message },
  ];

  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ model: CHAT_MODEL, messages }),
  });
  if (!response.ok) {
    throw new Error(`Chat completion request failed: ${response.status}`);
  }
  const json = await response.json();
  const reply = json.choices && json.choices[0] && json.choices[0].message && json.choices[0].message.content;
  if (!reply) {
    throw new Error('Chat completion response missing content.');
  }
  return reply;
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const { message, history } = req.body || {};

  if (typeof message !== 'string' || message.trim().length === 0) {
    res.status(400).json({ error: 'message is required' });
    return;
  }
  if (message.length > MAX_MESSAGE_LENGTH) {
    res.status(400).json({ error: `message must be ${MAX_MESSAGE_LENGTH} characters or fewer` });
    return;
  }

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    console.error('OPENROUTER_API_KEY is not set.');
    res.status(200).json({ reply: FALLBACK_TEXT });
    return;
  }

  try {
    const queryEmbedding = await embedText(message, apiKey);
    const contextText = retrieveContext(queryEmbedding);
    const reply = await generateReply(contextText, history, message, apiKey);
    res.status(200).json({ reply });
  } catch (err) {
    console.error('Chat request failed:', err);
    res.status(200).json({ reply: FALLBACK_TEXT });
  }
};
