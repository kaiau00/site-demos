import { renderContent } from './render.js';
import { initHours } from './hours.js';
import { initReviews } from './reviews.js';
import { initFinder } from './finder.js';
import { playIntro, heroScroll } from './hero.js';
import { reveals, counters, pathRail, breathe, bodyTrack, parallax, marquee, arrival, bookPill } from './scroll.js';

const root = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Smooth scrolling, wired into ScrollTrigger. Anchor links glide too. */
function setupLenis(gsap, ScrollTrigger) {
  const LenisCtor = window.Lenis;
  if (!LenisCtor) return null;
  const lenis = new LenisCtor({ lerp: 0.085, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  document.addEventListener('click', (e) => {
    const link = /** @type {HTMLElement} */ (e.target).closest('a[href^="#"]');
    if (!link) return;
    const id = link.getAttribute('href');
    const target = id && id.length > 1 ? document.querySelector(id) : null;
    if (!target && id !== '#top') return;
    e.preventDefault();
    lenis.scrollTo(id === '#top' ? 0 : target, { offset: 0, duration: 1.6 });
  });
  return lenis;
}

/** Soft mint glow that trails the cursor (mouse/trackpad only). */
function cursorGlow(gsap) {
  const glow = document.querySelector('.cursor-glow');
  if (!glow || !window.matchMedia('(pointer: fine)').matches) return;
  const x = gsap.quickTo(glow, 'x', { duration: 0.8, ease: 'power3.out' });
  const y = gsap.quickTo(glow, 'y', { duration: 0.8, ease: 'power3.out' });
  window.addEventListener('pointermove', (e) => {
    glow.classList.add('is-on');
    x(e.clientX);
    y(e.clientY);
  });
  document.addEventListener('pointerleave', () => glow.classList.remove('is-on'));
}

/** Buttons marked data-magnetic lean toward the cursor. */
function magnetic(gsap) {
  if (!window.matchMedia('(pointer: fine)').matches) return;
  document.querySelectorAll('[data-magnetic]').forEach((el) => {
    const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
    const y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - (r.left + r.width / 2)) * 0.3);
      y((e.clientY - (r.top + r.height / 2)) * 0.4);
    });
    el.addEventListener('pointerleave', () => { x(0); y(0); });
  });
}

function startMotion(gsap, ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  setupLenis(gsap, ScrollTrigger);
  const introReady = playIntro(gsap).catch(() => null);
  // Pinned sections first, top to bottom, so later triggers measure the pin spacing.
  heroScroll(gsap, ScrollTrigger, introReady);
  breathe(gsap);
  bodyTrack(gsap, ScrollTrigger);
  counters(gsap, ScrollTrigger);
  reveals(gsap, ScrollTrigger);
  pathRail(gsap, ScrollTrigger);
  parallax(gsap);
  marquee(gsap, ScrollTrigger);
  arrival(gsap, ScrollTrigger);
  bookPill(ScrollTrigger);
  cursorGlow(gsap);
  magnetic(gsap);

  // Fonts, images and the path finder change layout; re-measure triggers when the page height changes.
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh());
  let lastHeight = document.body.scrollHeight;
  let refreshTimer = 0;
  new ResizeObserver(() => {
    const height = document.body.scrollHeight;
    if (Math.abs(height - lastHeight) < 2) return;
    lastHeight = height;
    window.clearTimeout(refreshTimer);
    refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 250);
  }).observe(document.querySelector('main'));
}

/** Static fallback: reduced motion requested, or the animation libraries failed to load. */
function staticMode() {
  root.classList.remove('motion');
  root.classList.add('static');
  const pill = document.querySelector('[data-book-pill]');
  pill?.classList.add('is-visible');
}

function init() {
  renderContent();
  initHours();
  initReviews({ reduceMotion });
  initFinder();

  const { gsap, ScrollTrigger } = window;
  if (reduceMotion || !gsap || !ScrollTrigger) {
    staticMode();
    return;
  }
  try {
    startMotion(gsap, ScrollTrigger);
  } catch (error) {
    staticMode();
    throw error;
  }
}

init();
