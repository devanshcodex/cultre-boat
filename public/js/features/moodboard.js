// The moodboard: pieces a visitor saves with the heart. Kept in localStorage and
// attached to the contact brief.
import { $, $$, escapeHtml, toast } from '../lib/dom.js';
import { itemsById } from '../store.js';

const STORAGE_KEY = 'cb-saved';
const listeners = [];

let saved = loadSaved();

function loadSaved() {
  try {
    const ids = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return ids.filter((id) => itemsById[id]);
  } catch {
    return [];
  }
}

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  } catch {
    // Private mode or storage full: the moodboard just won't survive a reload.
  }
}

export const getSaved = () => [...saved];
export const isSaved = (id) => saved.includes(id);
export const savedTitles = (limit = 10) => saved.slice(0, limit).map((id) => itemsById[id].title);

/** Call `callback` whenever the saved list changes (lightbox uses this to update its heart). */
export const onSavedChange = (callback) => listeners.push(callback);

export function setSaved(id, shouldSave) {
  const index = saved.indexOf(id);
  if (shouldSave && index === -1) {
    saved.push(id);
    toast('Saved to moodboard ♥');
  } else if (!shouldSave && index > -1) {
    saved.splice(index, 1);
    toast('Removed from moodboard');
  }
  persist();
  render();
  listeners.forEach((callback) => callback());
}

function render() {
  $('#mbN').textContent = saved.length;
  $$('[data-like]').forEach((button) => button.setAttribute('aria-pressed', isSaved(button.dataset.like)));

  $('#mbList').innerHTML = saved.length
    ? saved.map((id) => {
        const item = itemsById[id];
        return `<div class="m">
          <img src="${item.thumb}" alt="">
          <div><b>${escapeHtml(item.title)}</b><small>${item.cat}</small></div>
          <button data-remove="${id}" aria-label="Remove ${escapeHtml(item.title)}">✕</button>
        </div>`;
      }).join('')
    : '<p>Nothing saved yet. Double-tap or tap ♡ on any post to build a moodboard, then send it with your brief.</p>';

  // Small preview of the attached pieces next to the contact form.
  $('#fm').innerHTML = saved.length
    ? '<span>Attached moodboard:</span>' +
      saved.map((id) => `<img src="${itemsById[id].thumb}" alt="${escapeHtml(itemsById[id].title)}">`).join('')
    : '';
}

const drawer = () => $('#mb');

export function openMoodboard(open = true) {
  drawer().classList.toggle('open', open);
  drawer().setAttribute('aria-hidden', String(!open));
  $('#mbBtn').setAttribute('aria-expanded', String(open));
  if (open) $('#mbX').focus();
}

export const isMoodboardOpen = () => drawer().classList.contains('open');

export function initMoodboard() {
  $('#mbBtn').addEventListener('click', () => openMoodboard(!isMoodboardOpen()));
  $('#mbX').addEventListener('click', () => { openMoodboard(false); $('#mbBtn').focus(); });
  $('#mbGo').addEventListener('click', () => openMoodboard(false));
  $('#mbClr').addEventListener('click', () => { saved = []; persist(); render(); toast('Moodboard cleared'); });
  $('#mbList').addEventListener('click', (event) => {
    const button = event.target.closest('[data-remove]');
    if (button) setSaved(button.dataset.remove, false);
  });
  render();
}
