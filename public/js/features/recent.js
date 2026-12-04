// "Recent Work & Paps": collabs and press features in a strip that flows right while hovered.
import { $, escapeHtml as esc, prefersReducedMotion } from '../lib/dom.js';
import { items } from '../store.js';
import { recentCollabs, recentMore } from '../data/recent.js';
import { openLightbox } from './lightbox.js';

const FLOW_SPEED = 90; // pixels per second while the pointer is over the strip
const TINTS = ['var(--yel)', 'var(--org)', 'var(--blue)', 'var(--red)'];

// Collabs first, then every press feature from the work data.
const cards = [
  ...recentCollabs.map((collab, i) => ({
    name: collab.name, tag: collab.tag, title: `Collab with ${collab.name}`, cat: collab.tag,
    alt: collab.name, full: collab.img || '', c: TINTS[i % TINTS.length]
  })),
  ...items.filter((item) => item.cat === 'Press').map((item) => ({
    id: item.id, name: item.title, tag: 'Paps & press', title: item.title, cat: 'Press',
    alt: item.alt, full: item.full, thumb: item.thumb, fw: item.fw, fh: item.fh, c: item.c
  }))
];

const nameCard = (card, isCopy) =>
  `<div class="rc ty" style="--c:${card.c}" ${isCopy ? 'aria-hidden="true"' : ''} data-card="-1">
    <span class="ico" aria-hidden="true">✦</span><small>${esc(card.tag)}</small><b>${esc(card.name)}</b>
  </div>`;

function cardHtml(card, index, isCopy) {
  if (!card.full) return nameCard(card, isCopy);
  // If a remote photo fails to load we swap in the name card (see the error listener below).
  const fallback = card.id ? '' : ` data-fallback="${esc(nameCard(card, isCopy))}"`;
  return `<figure class="rc" style="--c:${card.c}" ${isCopy ? 'aria-hidden="true"' : ''} data-card="${index}"${fallback}>
    <img src="${card.thumb || card.full}" alt="${esc(card.alt)}" loading="lazy" draggable="false">
    <figcaption><small>${esc(card.tag)}</small><b>${esc(card.name)}</b></figcaption>
  </figure>`;
}

const moreCardHtml = (isCopy) =>
  `<a class="rc ty" style="--c:var(--cream)" href="${recentMore.href}" ${isCopy ? 'aria-hidden="true" tabindex="-1"' : ''}>
    <span class="ico" aria-hidden="true">↗</span><small>Instagram</small><b>${esc(recentMore.label)}</b>
  </a>`;

// The list is rendered twice so the strip can loop seamlessly.
const setHtml = (isCopy) => cards.map((card, i) => cardHtml(card, i, isCopy)).join('') + moreCardHtml(isCopy);

export function initRecent() {
  const strip = $('#car');
  strip.innerHTML = setHtml(false) + setHtml(true);

  strip.addEventListener('error', (event) => {
    const figure = event.target.closest && event.target.closest('figure[data-fallback]');
    if (figure) figure.outerHTML = figure.dataset.fallback;
  }, true);

  // Width of one full set, used to wrap the scroll position for the loop.
  const setWidth = () => {
    const firstOfCopy = strip.children[cards.length + 1];
    return firstOfCopy ? firstOfCopy.offsetLeft - strip.children[0].offsetLeft : strip.scrollWidth / 2;
  };

  let wasDragged = false;
  strip.addEventListener('click', (event) => {
    if (wasDragged) return;
    const card = event.target.closest('[data-card]');
    if (!card || Number(card.dataset.card) < 0) return;
    const viewable = cards.filter((c) => c.full);
    openLightbox(viewable, viewable.indexOf(cards[Number(card.dataset.card)]));
  });

  $('#pPrev').addEventListener('click', () => {
    if (strip.scrollLeft < 30) strip.scrollLeft += setWidth();
    strip.scrollBy({ left: -320, behavior: 'smooth' });
  });
  $('#pNext').addEventListener('click', () => strip.scrollBy({ left: 320, behavior: 'smooth' }));

  let hovering = false;
  let dragging = false;
  let dragStartX = 0;
  let dragStartScroll = 0;

  strip.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hovering = true; });
  strip.addEventListener('pointerleave', () => { hovering = false; });
  strip.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') return;
    dragging = true; wasDragged = false;
    dragStartX = e.clientX; dragStartScroll = strip.scrollLeft;
  });
  addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const distance = e.clientX - dragStartX;
    if (Math.abs(distance) > 5) { wasDragged = true; strip.classList.add('drag'); }
    strip.scrollLeft = dragStartScroll - distance;
  });
  addEventListener('pointerup', () => {
    if (!dragging) return;
    dragging = false;
    strip.classList.remove('drag');
    setTimeout(() => { wasDragged = false; }, 0);
  });

  let lastFrame = 0;
  function flow(now) {
    const seconds = Math.min(50, now - lastFrame) / 1000;
    lastFrame = now;
    if (hovering && !dragging && !prefersReducedMotion) {
      strip.scrollLeft += FLOW_SPEED * seconds;
      const width = setWidth();
      if (strip.scrollLeft >= width) strip.scrollLeft -= width;
    }
    requestAnimationFrame(flow);
  }
  requestAnimationFrame(flow);
}
