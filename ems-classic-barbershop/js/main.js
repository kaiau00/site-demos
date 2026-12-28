import { renderContent } from './render.js';
import { initHours } from './hours.js';
import { initReviews } from './reviews.js';
import { initCards } from './cards.js';
import { setupNav, watchHeight, staticMode } from './shared.js';
import { setupLamp, playIntro } from './hero.js';
import { initShave } from './shave.js';
import { softIn, initGallery, pole, cart, stars } from './scroll.js';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function startMotion(gsap, ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  playIntro(gsap, setupLamp(gsap));
  initShave(gsap);
  softIn(gsap, '[data-reveal], [data-hang] > *, [data-rules], [data-hog], [data-soft]');
  pole(gsap);
  cart(gsap);
  watchHeight(ScrollTrigger);
}

function init() {
  renderContent();
  initHours();
  initCards({ reduceMotion });
  initReviews({ reduceMotion });
  initGallery({ reduceMotion });
  setupNav();
  stars(reduceMotion);
  const { gsap, ScrollTrigger } = window;
  if (reduceMotion || !gsap || !ScrollTrigger) { staticMode(); return; }
  try { startMotion(gsap, ScrollTrigger); } catch (error) { staticMode(); throw error; }
}

init();
