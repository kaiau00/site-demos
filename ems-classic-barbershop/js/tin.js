import { initCards, cardHtml, bindHolo } from './cards.js';
import { staticMode } from './shared.js';
import { softIn } from './scroll.js';
import { initGame } from './tin-game.js';
import { nextTinDay, countdown, buildIcs } from './tin-dates.js';
import { ADDRESS, TIMEZONE } from './data.js';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (sel) => document.querySelector(sel);

function downloadIcs(day) {
  const url = URL.createObjectURL(new Blob([buildIcs(day)], { type: 'text/calendar' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: 'fill-your-tin-day.ics' });
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const gcalUrl = (day) => {
  const t = (iso) => new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, '');
  const q = new URLSearchParams({ action: 'TEMPLATE', text: 'Fill Your Tin Day at Em’s Classic Barbershop', dates: `${t(day.start)}/${t(day.end)}`, location: ADDRESS });
  return `https://calendar.google.com/calendar/render?${q}`;
};

/** Shows the next date from data.js, and says so plainly when no date is listed yet. */
function initDate() {
  const day = nextTinDay();
  if (!day) {
    $('[data-next-line]').textContent = 'Next date coming soon';
    $('[data-when-title]').textContent = 'Next date coming soon';
    $('[data-when-time]').textContent = 'It happens monthly. Watch @em.the.dank.barber on Instagram for the next one.';
    $('[data-clock]').hidden = true;
    $('[data-when-cta]').hidden = true;
    return;
  }
  const name = new Intl.DateTimeFormat('en-US', { timeZone: TIMEZONE, weekday: 'long', month: 'long', day: 'numeric' }).format(new Date(day.start));
  $('[data-when-title]').textContent = name;
  $('[data-next-line]').textContent = `${name}, 11am to 5pm`;
  $('[data-ics]').addEventListener('click', () => downloadIcs(day));
  $('[data-gcal]').href = gcalUrl(day);
  const tick = () => {
    if (new Date() >= new Date(day.start)) { $('[data-clock]').hidden = true; $('[data-when-title]').textContent = 'It’s today. Come on in!'; return; }
    Object.entries(countdown(day.start)).forEach(([k, v]) => { $(`[data-c="${k}"]`).textContent = String(v); });
  };
  tick();
  setInterval(tick, 1000);
}

function startMotion(gsap, ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.to('.burst [data-in]', { opacity: 1, duration: 0.6, delay: 0.1, ease: 'power1.out' });
  // The cards rise a little out of the tin, once.
  gsap.from('.fan__cards', { y: 60, opacity: 0, duration: 0.9, delay: 0.2, ease: 'power2.out' });
  softIn(gsap, '[data-who], .why__grid > *, .when__grid > *');
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

initCards({ reduceMotion });
initDate();
initGame({ reduceMotion, cardHtml, bindHolo });
const { gsap, ScrollTrigger } = window;
if (reduceMotion || !gsap || !ScrollTrigger) staticMode();
else {
  try { startMotion(gsap, ScrollTrigger); } catch (error) { staticMode(); throw error; }
}
