// Small helpers shared by every feature.

export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

export const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const scrollBehavior = () => (prefersReducedMotion ? 'auto' : 'smooth');

const HTML_ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
export const escapeHtml = (text) => String(text).replace(/[&<>"]/g, (char) => HTML_ESCAPES[char]);

let toastTimer;
export function toast(message) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = message;
  el.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('on'), 2200);
}

export function copyText(text, doneMessage) {
  const copied = navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject();
  copied.then(
    () => toast(doneMessage),
    () => window.prompt('Copy this', text)
  );
}
