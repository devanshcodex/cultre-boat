// Netlify Function behind /api/ride (see netlify.toml). Holds the API key, so the browser never does.
const { handleRide } = require('../lib/ride-chat');

// A light brake on abuse: at most 12 questions a minute per visitor, per warm function instance.
// For a hard limit, also set a monthly spend limit in the Anthropic console.
const RATE_LIMIT = 12;
const WINDOW_MS = 60 * 1000;
const recentHits = new Map();

function tooManyRequests(ip) {
  const now = Date.now();
  const hits = (recentHits.get(ip) || []).filter((time) => now - time < WINDOW_MS);
  hits.push(now);
  recentHits.set(ip, hits);
  return hits.length > RATE_LIMIT;
}

const reply = (status, payload) => ({
  statusCode: status,
  headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  body: JSON.stringify(payload)
});

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return reply(405, { error: 'method_not_allowed' });

  const ip = event.headers['x-nf-client-connection-ip'] || (event.headers['x-forwarded-for'] || '').split(',')[0].trim();
  if (tooManyRequests(ip)) return reply(429, { error: 'slow_down' });

  let body;
  try {
    body = JSON.parse(event.body || '{}');
  } catch {
    return reply(400, { error: 'bad_json' });
  }

  const { status, json } = await handleRide(body, process.env);
  return reply(status, json);
};
