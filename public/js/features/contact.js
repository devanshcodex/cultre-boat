// Contact form: validates, builds a brief (including the moodboard) and sends it, or hands it back to copy.
import { $, $$, copyText, toast } from '../lib/dom.js';
import { config } from '../config.js';
import { getSaved, savedTitles } from './moodboard.js';

const REQUIRED_FIELDS = ['name', 'email', 'msg'];
const looksLikeEmail = (value) => /^\S+@\S+\.\S+$/.test(value);

function buildBrief(form) {
  const value = (name) => form.elements[name].value.trim();
  const needs = $$('#needs input:checked').map((input) => input.value).join(', ') || 'Not specified';
  const moodboard = getSaved().length
    ? `Moodboard (${getSaved().length}): ${savedTitles(50).join('; ')}`
    : 'Moodboard: none';

  return [
    `Name: ${value('name')}`,
    `Email: ${value('email')}`,
    `Phone: ${value('phone') || '-'}`,
    `Needs: ${needs}`,
    '',
    value('msg'),
    '',
    moodboard
  ].join('\n');
}

function invalidFields(form) {
  return REQUIRED_FIELDS
    .map((name) => form.elements[name])
    .filter((field) => {
      const value = field.value.trim();
      const ok = value && (field.name !== 'email' || looksLikeEmail(value));
      field.classList.toggle('err', !ok);
      return !ok;
    });
}

export function initContact() {
  const form = $('#f');
  const result = $('#done');

  const showResult = (html) => {
    result.innerHTML = html;
    result.hidden = false;
    result.scrollIntoView({ block: 'nearest' });
  };

  form.addEventListener('input', (event) => event.target.classList.remove('err'));

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const problems = invalidFields(form);
    if (problems.length) {
      problems[0].focus();
      toast('Please fill the highlighted fields');
      return;
    }

    const brief = buildBrief(form);

    if (!config.formEndpoint) {
      // Not connected to an inbox yet: give the visitor their brief to copy and send.
      showResult(`<b>Your brief is ready.</b><br>
        This form isn’t connected to an inbox yet. Copy your brief and send it to us on
        <a href="https://www.instagram.com/cultreboat/">Instagram</a> or
        <a href="https://www.linkedin.com/company/cultre-boat">LinkedIn</a>.
        <textarea readonly id="bt"></textarea>
        <button type="button" class="pill y" id="cp">Copy brief</button>`);
      $('#bt').value = brief;
      $('#cp').addEventListener('click', () => copyText(brief, 'Brief copied'));
      return;
    }

    try {
      const response = await fetch(config.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: form.elements.name.value, email: form.elements.email.value, message: brief })
      });
      if (!response.ok) throw new Error(response.status);
      showResult('<b>Thanks! We’ll be in touch.</b>');
      form.reset();
    } catch {
      toast('Could not send. Please try again.');
    }
  });
}
