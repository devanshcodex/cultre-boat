// HTML for the Instagram-style Our Work viewer: highlights, grid tiles and feed posts.
import { escapeHtml as esc } from '../lib/dom.js';
import { isSaved } from './moodboard.js';

const ICONS = {
  heart: '<svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.5-9.2C1.2 8.6 3 5 6.5 5c2 0 3.6 1.1 5.5 3 1.9-1.9 3.5-3 5.5-3C21 5 22.8 8.6 21.5 11.8 19.5 16.4 12 21 12 21z"/></svg>',
  comment: '<svg viewBox="0 0 24 24"><path d="M21 11.5a8.4 8.4 0 0 1-12.2 7.5L3 20.5l1.6-5.3A8.4 8.4 0 1 1 21 11.5z"/></svg>',
  share: '<svg viewBox="0 0 24 24"><path d="M22 3 9.5 10.5M22 3l-7 18-5.5-10.5L4 5.5 22 3z"/></svg>',
  expand: '<svg viewBox="0 0 24 24"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>'
};


export function highlightHtml(key, coverItem, isActive) {
  return `<button class="hl" role="tab" data-key="${key}" aria-selected="${isActive}">
    <span class="ring"><img src="${coverItem.thumb}" alt=""></span>
    <span class="l">${key}</span>
  </button>`;
}

export function tileHtml(item, index) {
  if (item.reel) {
    return `<button class="tile reel" data-index="${index}" aria-label="Open ${esc(item.title)}">
      <span class="rp">▶</span><span class="rt">${esc(item.title)}</span>
      <span class="ov"><span>${esc(item.title)}</span><span>Instagram reel</span></span>
    </button>`;
  }
  return `<button class="tile" data-index="${index}" style="--c:${item.c}" aria-label="Open ${esc(item.title)}">
    <img src="${item.thumb}" width="${item.w}" height="${item.h}" alt="${esc(item.alt)}" loading="lazy" decoding="async">
    <span class="ov"><span>${esc(item.title)}</span><span>${item.cat}</span></span>
  </button>`;
}

const postHeader = (tag) => `<div class="ph">
  <span class="ring"><span class="av"><img src="assets/brand/first_icon.png" alt=""></span></span>
  <div><b>cultreboat</b><small>Delhi, India</small></div>
  <span class="tag">${tag}</span>
</div>`;

const likeButton = (item) =>
  `<button class="lk" data-like="${item.id}" aria-pressed="${isSaved(item.id)}" aria-label="Save to moodboard">${ICONS.heart}</button>`;

const hashtags = (item) =>
  `#cultreboat #${item.cat.toLowerCase()}` + (item.cat === item.grp ? '' : ` #${item.grp.toLowerCase()}`);

function reelPost(item) {
  return `<article class="post" id="p-${item.id}" data-id="${item.id}">
    ${postHeader('Reel')}
    <div class="med reel">
      <iframe src="https://www.instagram.com/reel/${item.reel}/embed/" title="${esc(item.title)}" loading="lazy" scrolling="no"
        allow="autoplay; encrypted-media; picture-in-picture; clipboard-write" allowfullscreen></iframe>
    </div>
    <div class="acts">
      ${likeButton(item)}
      <button data-ask aria-label="Ask about this work">${ICONS.comment}</button>
      <button data-share aria-label="Copy link">${ICONS.share}</button>
      <span class="sp"></span>
      <a class="igo" href="${item.url}" target="_blank" rel="noopener">Open on Instagram ↗</a>
    </div>
    <p class="pcap"><b>cultreboat</b> ${esc(item.title)} <span>#cultreboat #reels</span></p>
    <small class="hint">Plays from Instagram (needs an internet connection)</small>
  </article>`;
}

export function postHtml(item) {
  if (item.reel) return reelPost(item);

  // Instagram crops to between 4:5 portrait and 1.91:1 landscape; tall mailers get a "view full" button.
  const ratio = Math.max(0.8, Math.min(1.91, item.fw / item.fh));
  const isCropped = item.fw / item.fh < 0.79;

  return `<article class="post" id="p-${item.id}" data-id="${item.id}">
    ${postHeader(item.cat)}
    <div class="med" style="aspect-ratio:${ratio.toFixed(3)};--c:${item.c}">
      <img src="${item.full}" width="${item.fw}" height="${item.fh}" alt="${esc(item.alt)}" loading="lazy" decoding="async">
      <span class="burst" aria-hidden="true">${ICONS.heart}</span>
      ${isCropped ? '<button class="full" data-full>View full image</button>' : ''}
    </div>
    <div class="acts">
      ${likeButton(item)}
      <button data-ask aria-label="Ask about this work">${ICONS.comment}</button>
      <button data-share aria-label="Copy link">${ICONS.share}</button>
      <span class="sp"></span>
      <button data-full aria-label="Open full size">${ICONS.expand}</button>
    </div>
    <p class="pcap"><b>cultreboat</b> ${esc(item.title)} <span>${hashtags(item)}</span></p>
    <small class="hint">Double-tap to save to your moodboard</small>
  </article>`;
}
