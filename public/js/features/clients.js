// Brand logos (two marquee rows moving in opposite directions) and the names line.
import { $ } from '../lib/dom.js';
import { clientLogos, clientNames } from '../data/work.js';

const logoImg = (src, label) =>
  label
    ? `<img src="${src}" alt="${label}" loading="lazy">`
    : `<img src="${src}" alt="" aria-hidden="true" loading="lazy">`;

// Each row is its own list, then repeated once (hidden from screen readers) for a seamless loop.
function marqueeRow(logos, isLabelled) {
  const first = logos.map((src, i) => logoImg(src, isLabelled ? `Client logo ${i + 1}` : '')).join('');
  const copy = logos.map((src) => logoImg(src, '')).join('');
  return first + copy;
}

export function initClients() {
  $('#lt').innerHTML = marqueeRow(clientLogos, true);
  $('#lt2').innerHTML = marqueeRow([...clientLogos].reverse(), false);
  $('#names').textContent = clientNames.join(' · ');
}
