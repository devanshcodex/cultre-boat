// Full-size image viewer with arrows, swipe, zoom and (for our own work) a save button.
import { $, copyText } from '../lib/dom.js';
import { itemsById } from '../store.js';
import { isSaved, setSaved, onSavedChange } from './moodboard.js';

let slides = [];
let current = 0;

const dialog = () => $('#lb');
const stage = () => $('#stage');
const image = () => $('#lbImg');
const isOurWork = (item) => Boolean(itemsById[item.id]);

export function openLightbox(list, index) {
  slides = list;
  current = index;
  show();
  if (!dialog().open) dialog().showModal();
}

function show() {
  if (!slides.length) return;
  current = (current + slides.length) % slides.length;
  const item = slides[current];

  image().style.opacity = 0;
  image().src = item.full;
  image().alt = item.alt || item.title;
  image().onload = () => { image().style.opacity = 1; };

  // Very tall images (mailers) scroll inside the viewer instead of shrinking to a sliver.
  stage().classList.remove('zoom');
  stage().classList.toggle('tall', item.fh / item.fw > 1.8);
  stage().scrollTop = 0;
  $('#lbZoom').setAttribute('aria-pressed', 'false');

  $('#lbT').textContent = item.title;
  $('#lbC').textContent = item.cat;
  $('#lbN').textContent = `${current + 1} / ${slides.length}`;
  $('#lbSave').hidden = !isOurWork(item);
  syncSaveButton();

  // Warm the cache for the neighbours so arrow-keying feels instant.
  [1, -1].forEach((offset) => {
    const neighbour = slides[(current + offset + slides.length) % slides.length];
    if (neighbour.full) new Image().src = neighbour.full;
  });
}

function syncSaveButton() {
  const item = slides[current];
  if (item) $('#lbSave').setAttribute('aria-pressed', String(isSaved(item.id)));
}

const step = (direction) => { current += direction; show(); };

export function initLightbox() {
  $('#lbP').addEventListener('click', () => step(-1));
  $('#lbN2').addEventListener('click', () => step(1));
  $('#lbX').addEventListener('click', () => dialog().close());

  $('#lbSave').addEventListener('click', () => {
    const { id } = slides[current];
    setSaved(id, !isSaved(id));
  });
  onSavedChange(syncSaveButton);

  const toggleZoom = () => {
    const zoomed = stage().classList.toggle('zoom');
    $('#lbZoom').setAttribute('aria-pressed', String(zoomed));
  };
  $('#lbZoom').addEventListener('click', toggleZoom);
  image().addEventListener('click', toggleZoom);

  $('#lbShare').addEventListener('click', () => {
    const { id } = slides[current];
    const hash = itemsById[id] ? `#img-${id}` : '';
    copyText(location.href.split('#')[0] + hash, 'Link copied');
  });

  dialog().addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') step(-1);
    else if (event.key === 'ArrowRight') step(1);
    else if (event.key === 's' && !$('#lbSave').hidden) $('#lbSave').click();
    else if (event.key === 'z') toggleZoom();
  });

  // Click on the dark backdrop closes it.
  dialog().addEventListener('click', (event) => {
    if (event.target === dialog() || event.target === stage()) dialog().close();
  });

  // Swipe left / right on touch screens (not while zoomed or reading a tall image).
  let swipeStart = null;
  stage().addEventListener('pointerdown', (event) => { swipeStart = event.clientX; });
  stage().addEventListener('pointerup', (event) => {
    const canSwipe = swipeStart !== null && !stage().classList.contains('zoom') && !stage().classList.contains('tall');
    const distance = event.clientX - swipeStart;
    swipeStart = null;
    if (canSwipe && Math.abs(distance) > 70) step(distance < 0 ? 1 : -1);
  });
}
