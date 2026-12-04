// Behaviour shared by every page: header menu, scroll progress, reveal-on-scroll, counters, hero effects.
import { $, $$, prefersReducedMotion, scrollBehavior } from '../lib/dom.js';

export function initHeader() {
  const menuButton = $('#menu');
  const nav = $('#nv');

  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.textContent = open ? 'Close' : 'Menu';
  });
  nav.addEventListener('click', (event) => {
    if (!event.target.closest('a')) return;
    nav.classList.remove('open');
    menuButton.textContent = 'Menu';
    menuButton.setAttribute('aria-expanded', 'false');
  });
  return { closeMenu: () => nav.classList.remove('open') };
}

export function initScrollUi() {
  const bar = $('#bar');
  const backToTop = $('#up');
  addEventListener('scroll', () => {
    const page = document.documentElement;
    bar.style.width = `${(scrollY / Math.max(1, page.scrollHeight - innerHeight)) * 100}%`;
    backToTop.hidden = scrollY < 700;
  }, { passive: true });
  backToTop.addEventListener('click', () => scrollTo({ top: 0, behavior: scrollBehavior() }));
}

/** Faint drifting words behind the hero panel. */
export function initKeywordWall(words, count = 96) {
  const wall = $('#kw');
  for (let i = 0; i < count; i++) {
    const span = document.createElement('span');
    span.textContent = words[(i * 7 + (i >> 3)) % words.length];
    span.style.animationDelay = `${(i % 9) * -0.7}s`;
    wall.appendChild(span);
  }
}

/** Hero photos nudge toward the mouse (desktop only). */
export function initHeroParallax() {
  const panel = $('.hero .panel');
  const photos = $('#pics');
  if (!panel || !photos || prefersReducedMotion) return;
  panel.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;
    const box = panel.getBoundingClientRect();
    photos.style.setProperty('--mx', ((event.clientX - box.left) / box.width - 0.5) * 2);
    photos.style.setProperty('--my', ((event.clientY - box.top) / box.height - 0.5) * 2);
  });
}

function countUp(element) {
  const target = Number(element.dataset.count);
  const suffix = 'plus' in element.dataset ? '+' : '';
  const startedAt = performance.now();
  const tick = (now) => {
    const progress = Math.min(1, (now - startedAt) / 1200);
    element.textContent = Math.round(target * (1 - Math.pow(1 - progress, 3))) + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/** Fades sections in as they scroll into view and animates the stat numbers. */
export function initReveal() {
  const targets = $$('.rv, [data-count]');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    $$('.rv').forEach((element) => element.classList.add('on'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      if (entry.target.dataset.count) countUp(entry.target);
      else entry.target.classList.add('on');
    });
  }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });
  targets.forEach((element) => observer.observe(element));
}

/** Underlines the nav link of the section currently in view. */
export function initNavHighlight(sectionIds) {
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      $$('#nv a').forEach((link) => link.classList.toggle('on', link.dataset.nav === entry.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sectionIds.forEach((id) => { const section = $(`#${id}`); if (section) observer.observe(section); });
}
