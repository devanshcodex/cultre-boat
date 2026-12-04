// Home page entry point: wires the features together.
import { $ } from './lib/dom.js';
import { initHeader, initScrollUi, initKeywordWall, initHeroParallax, initReveal, initNavHighlight } from './features/site-ui.js';
import { initMoodboard, openMoodboard, isMoodboardOpen } from './features/moodboard.js';
import { initLightbox } from './features/lightbox.js';
import { initWork } from './features/work.js';
import { initRecent } from './features/recent.js';
import { initClients } from './features/clients.js';
import { initContact } from './features/contact.js';
import { initRide } from './features/ride.js';

const HERO_WORDS = 'DESIGN COMMS MARKETING BRAND STORY IDENTITY STRATEGY CONTENT TONE VOICE CAMPAIGN STYLING PHOTO REACH BUZZ INFLUENCER COLLABS PRESS LAYOUTS MAILERS PACKAGING DIGITAL'.split(' ');

const header = initHeader();
initScrollUi();
initKeywordWall(HERO_WORDS);
initHeroParallax();
initReveal();
initNavHighlight(['clients', 'contact']);

initMoodboard();
initLightbox();
initWork();
initRecent();
initClients();
initContact();
const ride = initRide();

// Escape closes whatever is open.
addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (isMoodboardOpen()) openMoodboard(false);
  header.closeMenu();
  ride.close();
});
