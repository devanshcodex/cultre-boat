// Run with: npm test   (no packages needed). Uses a fake API so it costs nothing.
const assert = require('assert');
const { handleRide, cleanRequest } = require('./ride-chat');

(async () => {
  let sent;
  const fakeApi = async (url, options) => {
    sent = JSON.parse(options.body);
    sent.apiKey = options.headers['x-api-key'];
    return { ok: true, status: 200, json: async () => ({ content: [{ type: 'text', text: 'We design brands. [[go:work/Design]]' }] }) };
  };
  const env = { OPENROUTER_API_KEY: 'test-key' };

  const ok = await handleRide(
    { messages: [{ role: 'assistant', content: 'hi' }, { role: 'user', content: 'What do you do?' }], moodboard: ['Kalki Fashion'] },
    env, fakeApi);
  assert.strictEqual(ok.status, 200);
  assert.strictEqual(ok.json.reply, 'We design brands. [[go:work/Design]]');
  assert.deepStrictEqual(sent.messages, [{ role: 'user', content: 'What do you do?' }]);
  assert.ok(sent.system.includes('Kalki Fashion'));
  assert.strictEqual(sent.apiKey, 'test-key');

  assert.strictEqual((await handleRide({ messages: [{ role: 'user', content: 'x' }] }, {}, fakeApi)).status, 500, 'missing key');
  assert.strictEqual((await handleRide({ messages: [] }, env, fakeApi)).status, 400, 'empty conversation');
  assert.strictEqual((await handleRide({ messages: [{ role: 'user', content: 'x' }] }, env, async () => ({ ok: false, status: 500 }))).status, 502, 'upstream error');
  assert.strictEqual(cleanRequest({ messages: [{ role: 'user', content: 'a'.repeat(5000) }] }).messages[0].content.length, 600, 'long messages trimmed');

  console.log('Ride server tests passed.');
})().catch((error) => { console.error(error); process.exit(1); });
