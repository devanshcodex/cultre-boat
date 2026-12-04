// Our Work: an Instagram-style profile with highlights, a grid and a scrollable feed.
import { $, $$, copyText, scrollBehavior } from '../lib/dom.js';
import { config } from '../config.js';
import { items, itemsById } from '../store.js';
import { isSaved, setSaved } from './moodboard.js';
import { openLightbox } from './lightbox.js';
import { highlightHtml, tileHtml, postHtml } from './work-templates.js';

// "Design" and "Communication" are groups (several categories); the rest are single categories.
const GROUPS = ['Design', 'Communication'];
const FILTER_KEYS = ['All', 'Reels', 'Design', 'Communication', 'Mailers', 'Press', 'Fashion', 'Consultancy', 'Influencers', 'Stylists'];

const state = { filter: 'All', view: 'grid' };
let visibleItems = [];
let renderedPosts = 0;

const feed = () => $('#feed');
const feedBody = () => $('#fbody');

function itemsFor(filter) {
  if (filter === 'All') return items;
  return items.filter((item) => (GROUPS.includes(filter) ? item.grp === filter : item.cat === filter));
}

function coverFor(filter) {
  if (filter === 'All' || filter === 'Design') return itemsById.traditional_fashion_design || itemsFor(filter)[0];
  if (filter === 'Communication') return itemsById.vamika || itemsFor(filter)[0];
  return itemsFor(filter)[0];
}

/* ---------- rendering ---------- */

function renderHighlights() {
  $('#igh').innerHTML = FILTER_KEYS
    .map((key) => highlightHtml(key, coverFor(key), state.filter === key))
    .join('');
}

function renderGrid() {
  const grid = $('#igg');
  grid.innerHTML = visibleItems.map(tileHtml).join('');
  // Cached images can finish loading before our load listener exists.
  $$('img', grid).forEach((img) => { if (img.complete && img.naturalWidth) img.classList.add('ok'); });
}

function renderMorePosts(count) {
  const next = Math.min(visibleItems.length, renderedPosts + count);
  if (next > renderedPosts) {
    feedBody().insertAdjacentHTML('beforeend', visibleItems.slice(renderedPosts, next).map(postHtml).join(''));
  }
  renderedPosts = next;
  $('#fsent').hidden = renderedPosts >= visibleItems.length;
}

function render() {
  visibleItems = itemsFor(state.filter);
  $('#igN').textContent = visibleItems.length;
  renderHighlights();
  renderGrid();

  feedBody().innerHTML = '';
  renderedPosts = 0;
  feed().scrollTop = 0;
  renderMorePosts(config.feedBatchSize);
}

function setView(view) {
  state.view = view;
  $('#igg').hidden = view !== 'grid';
  feed().hidden = view !== 'feed';
  $('#tGrid').setAttribute('aria-selected', String(view === 'grid'));
  $('#tFeed').setAttribute('aria-selected', String(view === 'feed'));
}

function setFilter(filter, { updateHash = true } = {}) {
  state.filter = filter;
  render();
  if (updateHash) history.replaceState(null, '', `#work/${filter}`);
}

/** Switch to the feed and bring one post to the top of it. */
function showPostInFeed(index, { instant = false } = {}) {
  setView('feed');
  while (renderedPosts <= index && renderedPosts < visibleItems.length) renderMorePosts(config.feedBatchSize);
  const post = $(`#p-${visibleItems[index].id}`);
  requestAnimationFrame(() => {
    feed().style.scrollBehavior = instant ? 'auto' : '';
    feed().scrollTop = post.offsetTop - 44; // leave room for the sticky "Posts" bar
  });
}

/* ---------- links: #work/Design, #work/Reels, #img-<id> ---------- */

/** Returns true if the hash was one of ours. */
export function handleWorkHash(hash) {
  if (hash.startsWith('#work/')) {
    const filter = decodeURIComponent(hash.slice('#work/'.length));
    if (FILTER_KEYS.includes(filter)) {
      setFilter(filter, { updateHash: false });
      setView('grid');
    }
    $('#work').scrollIntoView({ behavior: scrollBehavior() });
    return true;
  }
  if (hash.startsWith('#img-') && itemsById[hash.slice('#img-'.length)]) {
    state.filter = 'All';
    render();
    showPostInFeed(visibleItems.indexOf(itemsById[hash.slice('#img-'.length)]), { instant: true });
    $('#work').scrollIntoView();
    return true;
  }
  return false;
}

/* ---------- interactions ---------- */

function playHeartBurst(media) {
  const burst = $('.burst', media);
  if (!burst) return;
  burst.classList.remove('go');
  void burst.offsetWidth; // restart the CSS animation
  burst.classList.add('go');
}

function prefillContactFrom(item) {
  const message = $('#f').elements.msg;
  if (!message.value) message.value = `Hi Cultre Boat, I’d like something like “${item.title}”.`;
  if (!isSaved(item.id)) setSaved(item.id, true);
  $('#contact').scrollIntoView({ behavior: scrollBehavior() });
}

function handlePostClick(event) {
  const post = event.target.closest('.post');
  if (!post) return;
  const item = itemsById[post.dataset.id];

  if (event.target.closest('.lk')) setSaved(item.id, !isSaved(item.id));
  else if (event.target.closest('[data-full]')) openLightbox(visibleItems, visibleItems.indexOf(item));
  else if (event.target.closest('[data-share]')) copyText(`${location.href.split('#')[0]}#img-${item.id}`, 'Link copied');
  else if (event.target.closest('[data-ask]')) prefillContactFrom(item);
}

let lastTap = 0;
function handleDoubleTap(event) {
  const media = event.target.closest('.med');
  if (!media || event.target.closest('button')) return;
  const now = Date.now();
  if (now - lastTap < 320) {
    const id = media.closest('.post').dataset.id;
    playHeartBurst(media);
    if (!isSaved(id)) setSaved(id, true);
    lastTap = 0;
  } else {
    lastTap = now;
  }
}

export function initWork() {
  $('#tGrid').addEventListener('click', () => setView('grid'));
  $('#tFeed').addEventListener('click', () => setView('feed'));
  $('#igh').addEventListener('click', (event) => {
    const button = event.target.closest('[data-key]');
    if (button) setFilter(button.dataset.key);
  });
  $('#igg').addEventListener('click', (event) => {
    const tile = event.target.closest('.tile');
    if (tile) showPostInFeed(Number(tile.dataset.index));
  });
  $('#igg').addEventListener('load', (event) => {
    if (event.target.tagName === 'IMG') event.target.classList.add('ok');
  }, true);

  feed().addEventListener('click', handlePostClick);
  feed().addEventListener('pointerup', handleDoubleTap);

  // Load more posts as the visitor nears the bottom of the feed.
  new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !feed().hidden) renderMorePosts(config.feedBatchSize);
  }, { root: feed(), rootMargin: '500px' }).observe($('#fsent'));

  // Links like <a href="#work/Design"> anywhere on the page.
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#work/"]');
    if (!link) return;
    event.preventDefault();
    handleWorkHash(link.getAttribute('href'));
    $('#nv').classList.remove('open');
  });

  render();
  if (!handleWorkHash(location.hash)) setView('grid');
}

