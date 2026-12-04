// Talks to the OpenRouter API for Ride. Kept separate from the Netlify handler so it is easy to test.
const { SYSTEM } = require('./ride-prompt');

const API_URL = 'https://openrouter.ai/api/v1/chat/completions';
const DEFAULT_MODEL = 'anthropic/claude-3.5-haiku'; // override with RIDE_MODEL in your .env
const MAX_MESSAGES = 10;
const MAX_CHARS_PER_MESSAGE = 600;
const MAX_REPLY_TOKENS = 350;

/**
 * Turns whatever the browser sent into a safe list of messages for the API:
 * trimmed, capped, alternating roles, starting and ending with the visitor.
 * Returns null if there is nothing usable.
 */
function cleanRequest(body) {
  const raw = Array.isArray(body && body.messages) ? body.messages : [];

  const messages = raw
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .map((m) => ({ role: m.role, content: m.content.trim().slice(0, MAX_CHARS_PER_MESSAGE) }))
    .slice(-MAX_MESSAGES);

  while (messages.length && messages[0].role !== 'user') messages.shift();

  // Keep strictly alternating roles; if two in a row slip through, keep the latest.
  const alternating = [];
  for (const message of messages) {
    const last = alternating[alternating.length - 1];
    if (last && last.role === message.role) alternating[alternating.length - 1] = message;
    else alternating.push(message);
  }
  if (!alternating.length || alternating[alternating.length - 1].role !== 'user') return null;

  const moodboard = Array.isArray(body.moodboard)
    ? body.moodboard.slice(0, 10).map((title) => String(title).slice(0, 60))
    : [];

  return { messages: alternating, moodboard };
}

/**
 * @param body   the JSON the browser posted
 * @param env    environment variables (OPENROUTER_API_KEY, optional RIDE_MODEL)
 * @param fetchFn  injectable for tests
 * @returns {{status:number, json:object}}
 */
async function handleRide(body, env = process.env, fetchFn = fetch) {
  if (!env.OPENROUTER_API_KEY) return { status: 500, json: { error: 'not_configured' } };

  const request = cleanRequest(body);
  if (!request) return { status: 400, json: { error: 'bad_request' } };

  const system = request.moodboard.length
    ? `${SYSTEM}\nVISITOR'S MOODBOARD (pieces they saved on the site): ${request.moodboard.join('; ')}\n`
    : SYSTEM;

  let response;
  try {
    response = await fetchFn(API_URL, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'authorization': `Bearer ${env.OPENROUTER_API_KEY}`
      },
      body: JSON.stringify({
        model: env.RIDE_MODEL || DEFAULT_MODEL,
        max_tokens: MAX_REPLY_TOKENS,
        messages: [
          { role: 'system', content: system },
          ...request.messages
        ]
      })
    });
  } catch {
    return { status: 502, json: { error: 'upstream_unreachable' } };
  }

  if (!response.ok) return { status: 502, json: { error: `upstream_${response.status}` } };

  const data = await response.json();
  const reply = (data.choices?.[0]?.message?.content || '').trim();
  if (!reply) return { status: 502, json: { error: 'empty_reply' } };

  return { status: 200, json: { reply } };
}

module.exports = { handleRide, cleanRequest };
