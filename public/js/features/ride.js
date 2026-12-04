// Ride, the chat assistant. Talks to /api/ride (an AI behind a serverless function) and
// falls back to built-in quick answers if that isn't reachable.
import { $, scrollBehavior } from '../lib/dom.js';
import { config } from '../config.js';
import { savedTitles, openMoodboard } from './moodboard.js';
import { handleWorkHash } from './work.js';

const REQUEST_TIMEOUT_MS = 20000;
const HISTORY_SENT_TO_AI = 10;

// Buttons Ride can attach to a reply. The AI may only ask for keys that exist here.
const ACTIONS = {
  'work/Design': ['See design work', () => handleWorkHash('#work/Design')],
  'work/Communication': ['See communication work', () => handleWorkHash('#work/Communication')],
  'work/Reels': ['Watch reels', () => handleWorkHash('#work/Reels')],
  recent: ['Latest collabs', () => $('#recent').scrollIntoView({ behavior: scrollBehavior() })],
  clients: ['Our brands', () => $('#clients').scrollIntoView({ behavior: scrollBehavior() })],
  about: ['Meet the team', () => { location.href = 'about.html'; }],
  contact: ['Start a project', () => $('#contact').scrollIntoView({ behavior: scrollBehavior() })],
  moodboard: ['Open moodboard', () => openMoodboard(true)]
};

// Used when the AI isn't available. Same facts as the AI gets, matched by keyword.
const QUICK_ANSWERS = [
  [/hello|hi\b|hey|ahoy/i, 'Ahoy! I can tell you about our services, work, team and how to start a project.', []],
  [/who|founder|sanya|team|crew|people/i, 'Cultre Boat is led by founder Sanya Jain, with a crew of designers, filmmakers, writers and marketers.', ['about']],
  [/design|brand|identity|logo|print|packag|mailer/i, 'Design covers brand identity, tone of voice, print and digital design, packaging and mailers.', ['work/Design']],
  [/communic|pr\b|press|celeb|collab|influenc|stylist|paps|orry|janhvi/i, 'Communication is celebrity and stylist placements, influencer collaborations, press coverage and creative consultancy.', ['work/Communication', 'recent']],
  [/market|social|content|instagram|digital|performance/i, 'Marketing is social content and management plus digital and performance marketing for 50+ brands.', ['clients']],
  [/reel|video|film/i, 'We have a Reels highlight in the work feed with our latest videos.', ['work/Reels']],
  [/client|brands?\b|worked with/i, '50+ brands across fashion, accessories, lifestyle, beauty, food, decor and creators.', ['clients']],
  [/how.*work|process|step/i, 'Four steps: decode the brand, shape the identity, create across media, then amplify and grow.', []],
  [/pric|cost|quote|budget|rate|how much|timeline|how long/i, 'Pricing and timelines depend on the project, so the team answers those directly. Send a brief and they’ll get back to you.', ['contact']],
  [/contact|start|project|hire|work with|reach|email|call|talk/i, 'Tell us about your project in the form below. Saved moodboard pieces are attached automatically.', ['contact']],
  [/moodboard|saved|favou?rite/i, 'Tap ♡ on any post to save it, then send the moodboard with your brief.', ['moodboard']],
  [/what.*(do|is)|services?|offer/i, 'We’re a creative studio in Delhi for brand strategy and digital creation: design, communication and marketing.', ['work/Design']]
];
const NOT_SURE = 'I’m not sure about that one. The team can answer it directly through the contact form.';

function quickAnswer(question) {
  const match = QUICK_ANSWERS.find(([pattern]) => pattern.test(question));
  return match ? { text: match[1], actions: match[2] } : { text: NOT_SURE, actions: ['contact'] };
}

/** Pulls [[go:...]] tags out of an AI reply and returns the plain text plus up to two valid buttons. */
function readReply(reply) {
  const actions = [];
  const text = String(reply).replace(/\[\[go:([^\]]+)\]\]/g, (_, key) => {
    if (ACTIONS[key] && !actions.includes(key) && actions.length < 2) actions.push(key);
    return '';
  }).trim();
  return { text, actions };
}

export function initRide() {
  const panel = $('#pn');
  const launcher = $('#fab');
  const messages = $('#ms');
  const input = $('#ci');
  const sendButton = $('#csend');

  const usingAi = Boolean(config.chatEndpoint);
  let conversation = [];
  let waiting = false;

  try { conversation = JSON.parse(sessionStorage.getItem('cb-ride') || '[]'); } catch { /* start fresh */ }

  $('#bdg').textContent = usingAi ? 'AI' : 'Quick answers';
  $('#bdg').classList.toggle('ai', usingAi);
  $('#cnote').textContent = usingAi ? 'Ride is an AI assistant and can make mistakes. For project details, use the contact form.' : '';

  const remember = () => {
    try { sessionStorage.setItem('cb-ride', JSON.stringify(conversation.slice(-20))); } catch { /* ignore */ }
  };

  function addMessage(role, text, actions = []) {
    const bubble = document.createElement('p');
    bubble.className = role === 'user' ? 'me' : 'bt';
    bubble.textContent = text; // textContent, never innerHTML: AI output is untrusted
    messages.appendChild(bubble);

    if (actions.length) {
      const row = document.createElement('div');
      row.className = 'act';
      actions.forEach((key) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = ACTIONS[key][0];
        button.addEventListener('click', ACTIONS[key][1]);
        row.appendChild(button);
      });
      messages.appendChild(row);
    }
    messages.scrollTop = messages.scrollHeight;
  }

  function showTyping(on) {
    const existing = $('.dots', messages);
    if (on && !existing) {
      const dots = document.createElement('p');
      dots.className = 'bt dots';
      dots.setAttribute('aria-label', 'Ride is typing');
      dots.innerHTML = '<i></i><i></i><i></i>';
      messages.appendChild(dots);
      messages.scrollTop = messages.scrollHeight;
    } else if (!on && existing) {
      existing.remove();
    }
  }

  async function askAi(question) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    try {
      const response = await fetch(config.chatEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({ messages: conversation.slice(-HISTORY_SENT_TO_AI), moodboard: savedTitles() })
      });
      if (!response.ok) throw new Error(`Ride API ${response.status}`);
      const { reply } = await response.json();
      if (!reply) throw new Error('Empty reply');
      return readReply(reply);
    } catch {
      const fallback = quickAnswer(question);
      fallback.text += ' (I’m offline right now, so that was a quick answer.)';
      return fallback;
    } finally {
      clearTimeout(timeout);
    }
  }

  async function send(text) {
    text = String(text || '').trim();
    if (!text || waiting) return;

    waiting = true;
    sendButton.disabled = true;
    input.value = '';
    addMessage('user', text);
    conversation.push({ role: 'user', content: text });
    showTyping(true);

    const startedAt = Date.now();
    const answer = usingAi ? await askAi(text) : quickAnswer(text);
    // Never answer instantly; a short pause feels more natural.
    await new Promise((resolve) => setTimeout(resolve, Math.max(0, 500 - (Date.now() - startedAt))));

    showTyping(false);
    addMessage('bot', answer.text, answer.actions);
    conversation.push({ role: 'assistant', content: answer.text });
    remember();

    waiting = false;
    sendButton.disabled = false;
    input.focus();
  }

  function showConversation() {
    messages.innerHTML = '';
    if (!conversation.length) {
      addMessage('bot', usingAi
        ? 'Ahoy! I’m Ride. Ask me anything about Cultre Boat’s work, team or services.'
        : 'Ahoy! Ask me about our services, work or team, or pick a question below.');
      return;
    }
    conversation.forEach((message) => {
      if (message.role === 'user') addMessage('user', message.content);
      else { const { text, actions } = readReply(message.content); addMessage('bot', text, actions); }
    });
  }

  function togglePanel(open = !panel.classList.contains('open')) {
    panel.classList.toggle('open', open);
    launcher.setAttribute('aria-expanded', String(open));
    if (open) { messages.scrollTop = messages.scrollHeight; input.focus(); }
  }

  ['What do you do?', 'Show me design work', 'Latest collabs', 'Meet the team', 'Start a project'].forEach((question) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.textContent = question;
    chip.addEventListener('click', () => { togglePanel(true); send(question); });
    $('#qr').appendChild(chip);
  });

  launcher.addEventListener('click', () => togglePanel());
  $('#pnX').addEventListener('click', () => { togglePanel(false); launcher.focus(); });
  $('#pnClr').addEventListener('click', () => { conversation = []; remember(); showConversation(); });
  $('#cf').addEventListener('submit', (event) => { event.preventDefault(); send(input.value); });

  showConversation();
  return { close: () => togglePanel(false) };
}
