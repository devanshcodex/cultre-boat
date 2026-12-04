// About page entry point: founder, philosophy, crew filter and behind-the-scenes photos.
import { $, $$, escapeHtml as esc } from './lib/dom.js';
import { team } from './data/team.js';
import { studioPhotos } from './data/work.js';
import { initHeader, initScrollUi, initKeywordWall, initReveal } from './features/site-ui.js';

const WORDS = 'STORY BRAND DESIGN COMMS MARKETING PEOPLE VOICE CRAFT IDEAS CONTENT FILM PHOTO WORDS STRATEGY IDENTITY BUZZ'.split(' ');
const AVATAR_TINTS = ['var(--blue)', 'var(--org)', 'var(--yel)', 'var(--red)'];

function renderFounder() {
  const { founder } = team;
  $('#fimg').src = founder.photo;
  $('#fimg').alt = `${founder.name}, ${founder.role}`;
  $('#fname').textContent = founder.name;
  $('#frole').textContent = founder.role;
  $('#fh2').textContent = founder.name;

  if (founder.quote) {
    $('#fq').textContent = `“${founder.quote}”`;
    $('#fq').hidden = false;
  }
  $('#prin').innerHTML = founder.principles
    .map((p) => `<li><b>${esc(p.t)}</b><span>${esc(p.d)}</span></li>`)
    .join('');
}

function renderStudioPhotos() {
  $('#bts').innerHTML = studioPhotos
    .map((photo) => `<img src="${photo.full}" width="${photo.fw}" height="${photo.fh}" alt="${esc(photo.alt)}" style="--c:${photo.c}" loading="lazy">`)
    .join('');
}

const initials = (name) => name.split(' ').map((word) => word[0]).join('').slice(0, 2).toUpperCase();

function renderCrew(group) {
  const people = team.members.filter((member) => group === 'All' || member.group === group);

  $('#crew-list').innerHTML = people.map((member, i) => {
    // No photo (or it fails to load): show initials instead.
    const avatar = member.photo
      ? `<img src="${member.photo}" alt="${esc(member.name)}" loading="lazy" data-initials="${initials(member.name)}">`
      : initials(member.name);
    return `<li class="mem" style="--c:${AVATAR_TINTS[i % 4]};animation-delay:${i * 40}ms">
      <span class="pa" role="img" aria-label="${esc(member.name)}">${avatar}</span>
      <b>${esc(member.name)}</b><p>${esc(member.role)}</p><small>${esc(member.group)}</small>
    </li>`;
  }).join('');

  $$('#gf button').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.group === group)));
}

function initCrewFilter() {
  const groups = ['All', ...team.groups];
  $('#gf').innerHTML = groups.map((group) => {
    const count = group === 'All' ? team.members.length : team.members.filter((m) => m.group === group).length;
    return `<button data-group="${group}" aria-pressed="${group === 'All'}">${group}<small>${count}</small></button>`;
  }).join('');

  $('#gf').addEventListener('click', (event) => {
    const button = event.target.closest('[data-group]');
    if (button) renderCrew(button.dataset.group);
  });
  $('#crew-list').addEventListener('error', (event) => {
    if (event.target.tagName === 'IMG') event.target.parentNode.textContent = event.target.dataset.initials;
  }, true);

  renderCrew('All');
}

initHeader();
initScrollUi();
initKeywordWall(WORDS, 80);
renderFounder();
renderStudioPhotos();
initCrewFilter();
initReveal();

addEventListener('keydown', (event) => {
  if (event.key === 'Escape') $('#nv').classList.remove('open');
});
