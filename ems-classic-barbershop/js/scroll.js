import { initCarousel } from './carousel.js';

const GALLERY_SPEED = { wide: 34, phone: 26 }; // px per second
const RISE = 14; // px
const REVEAL_SECONDS = 0.6;

/** The one entrance used everywhere: a short, soft fade up, once. */
export function softIn(gsap, targets, start = 'top 90%') {
  gsap.utils.toArray(targets).forEach((el) => {
    gsap.from(el, { y: RISE, opacity: 0, duration: REVEAL_SECONDS, ease: 'power2.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: el, start, once: true } });
  });
}

/** Haircut gallery: rotates constantly, even under the mouse. The pause button stops it. */
export function initGallery({ reduceMotion }) {
  const find = (name) => document.querySelector(`[data-${name}]`);
  initCarousel({
    view: find('work-view'),
    track: find('gallery'),
    prev: find('work-prev'),
    next: find('work-next'),
    pause: find('work-pause'),
    speed: GALLERY_SPEED,
    reduceMotion,
  });
}

/** Barber pole on the right edge turns as the page moves. */
export function pole(gsap) {
  gsap.fromTo('[data-pole]', { y: -40 }, { y: 40, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.4 } });
}

/** The cart rolls home at the bottom of the page. */
export function cart(gsap) {
  const el = document.querySelector('[data-cart]');
  const lot = document.querySelector('[data-lot]');
  gsap.fromTo(el, { x: () => -(lot.clientWidth * 0.86 - 100) }, { x: 0, ease: 'power1.out', scrollTrigger: { trigger: lot, start: 'top 98%', end: 'max', scrub: 0.7, invalidateOnRefresh: true } });
}

/** Quiet night sky over Ducky. Drawn once, twinkles only while on screen. */
export function stars(reduceMotion) {
  const c = document.querySelector('[data-stars]');
  const g = c?.getContext('2d');
  if (!g) return;
  let dots = []; let visible = false;
  const size = () => {
    c.width = c.clientWidth; c.height = c.clientHeight;
    dots = Array.from({ length: Math.round(c.width / 9) }, () => ({ x: Math.random() * c.width, y: Math.random() ** 1.6 * c.height, r: 0.5 + Math.random() * 1.5, p: Math.random() * 6.3 }));
    paint(0);
  };
  const paint = (t) => {
    g.clearRect(0, 0, c.width, c.height);
    g.fillStyle = '#fff3d0';
    dots.forEach((d) => { g.globalAlpha = (0.35 + 0.45 * Math.sin(t / 900 + d.p) ** 2) * (1 - d.y / c.height); g.beginPath(); g.arc(d.x, d.y, d.r, 0, 7); g.fill(); });
  };
  const loop = (t) => { if (!visible) return; paint(t); requestAnimationFrame(loop); };
  size();
  window.addEventListener('resize', size);
  if (reduceMotion) return;
  new IntersectionObserver(([e]) => { const was = visible; visible = e.isIntersecting; if (visible && !was) requestAnimationFrame(loop); }).observe(c);
}
