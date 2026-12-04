// One place that knows about every piece of work, so features don't each rebuild the list.
import { workItems } from './data/work.js';
import { reels } from './data/reels.js';

// Reels have no thumbnail we can read, so they get an Instagram-gradient placeholder.
const REEL_PLACEHOLDER =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 160">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#f58529"/><stop offset=".5" stop-color="#dd2a7b"/><stop offset="1" stop-color="#8134af"/>' +
      '</linearGradient></defs><rect width="90" height="160" fill="url(#g)"/><path d="M36 66l24 14-24 14z" fill="#fff"/></svg>'
  );

const reelItems = reels.map((reel, index) => {
  const title = reel.title || `Reel ${String(index + 1).padStart(2, '0')}`;
  return {
    id: `reel-${reel.code}`,
    cat: 'Reels',
    grp: 'Reels',
    title,
    alt: title,
    reel: reel.code,
    url: `https://www.instagram.com/reel/${reel.code}/`,
    thumb: REEL_PLACEHOLDER,
    full: REEL_PLACEHOLDER,
    w: 90, h: 160, fw: 9, fh: 16,
    c: '#8134af'
  };
});

// Reels first so they sit at the top of the "All" view.
export const items = [...reelItems, ...workItems];
export const itemsById = Object.fromEntries(items.map((item) => [item.id, item]));
