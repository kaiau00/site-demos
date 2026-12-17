import { REVIEWS, RATINGS, BOOKING_URL } from './data.js';
import { esc } from './render.js';

const SPEED_WIDE = 42; // px per second the cards glide on wide screens
const SPEED_PHONE = 30;
const STEP_MS = 750; // arrow / dot jump duration
const DRAG_START = 6; // px before a press counts as a drag
const STARS = '★★★★★';

function ratingCard() {
  const rows = RATINGS.categories
    .map((c) => `<li><span>${esc(c)}</span><span class="rcard__bar"><i></i></span><span class="rcard__stars" aria-label="5 out of 5">${STARS}</span></li>`)
    .join('');
  return `
    <article class="rcard rcard--summary" role="group" aria-roledescription="slide">
      <p class="rcard__label">Rated on Vagaro</p>
      <p class="rcard__score">${RATINGS.overall.toFixed(1)}</p>
      <p class="rcard__stars rcard__stars--lg" aria-label="5 out of 5 stars">${STARS}</p>
      <p class="rcard__count">${RATINGS.count} verified reviews</p>
      <ul class="rcard__breakdown">${rows}</ul>
      <a class="link-arrow rcard__link" href="${BOOKING_URL}" target="_blank" rel="noopener">See reviews on Vagaro <span aria-hidden="true">→</span></a>
    </article>`;
}

function reviewCard(r) {
  return `
    <figure class="rcard" role="group" aria-roledescription="slide">
      <p class="rcard__stars" aria-label="5 out of 5 stars">${STARS}</p>
      <blockquote><p>${esc(r.text)}</p></blockquote>
      <figcaption>
        <span class="rcard__avatar" aria-hidden="true">${esc(r.name.charAt(0))}</span>
        <span><strong>${esc(r.name)}</strong><small>${esc(r.date)} · Verified</small></span>
      </figcaption>
    </figure>`;
}

const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/**
 * Endless rotating carousel: the cards glide left on their own and wrap seamlessly
 * (the set is rendered twice). Pauses on mouse hover, keyboard focus and drag.
 * Arrows, dots and arrow keys jump card to card; drag/swipe moves it by hand.
 * @param {{ reduceMotion: boolean }} opts
 */
export function initReviews({ reduceMotion }) {
  const viewport = document.querySelector('[data-reviews]');
  const track = document.querySelector('[data-reviews-track]');
  const dotsEl = document.querySelector('[data-reviews-dots]');
  if (!viewport || !track || !dotsEl) return;
  const section = viewport.closest('section') ?? viewport;

  const cards = [ratingCard(), ...REVIEWS.map(reviewCard)];
  const count = cards.length;
  track.innerHTML = cards.join('') + cards.join('');
  const slides = [...track.children];
  slides.forEach((s, i) => {
    if (i < count) s.setAttribute('aria-label', `${i + 1} of ${count}`);
    else { s.setAttribute('aria-hidden', 'true'); s.inert = true; } // the copy is visual only
  });
  dotsEl.innerHTML = cards
    .map((_, i) => `<button type="button" role="tab" aria-label="Go to slide ${i + 1}" data-dot="${i}"></button>`)
    .join('');
  const dots = [...dotsEl.children];

  let starts = [0];
  let loop = 1;
  const measure = () => {
    const base = slides[0].offsetLeft;
    starts = slides.slice(0, count).map((s) => s.offsetLeft - base);
    loop = Math.max(1, slides[count].offsetLeft - base);
  };
  const wrap = (x) => ((x % loop) + loop) % loop;

  const state = { offset: 0, velocity: 0, tween: null, hovering: false, keyFocus: false, dragging: false, visible: false, active: -1 };
  const paused = () => reduceMotion || state.hovering || state.keyFocus || state.dragging || document.hidden;
  const speed = () => (window.innerWidth < 700 ? SPEED_PHONE : SPEED_WIDE);

  const nearestIndex = () => {
    const x = wrap(state.offset);
    let best = 0;
    let bestDist = Infinity;
    starts.forEach((s, i) => {
      const d = Math.min(Math.abs(s - x), loop - Math.abs(s - x));
      if (d < bestDist) { bestDist = d; best = i; }
    });
    return best;
  };

  const render = () => {
    track.style.transform = `translate3d(${-wrap(state.offset)}px, 0, 0)`;
    const i = nearestIndex();
    if (i === state.active) return;
    state.active = i;
    dots.forEach((d, n) => d.setAttribute('aria-selected', String(n === i)));
  };

  const jumpTo = (to) => {
    const from = wrap(state.offset);
    state.offset = from;
    state.velocity = 0;
    state.tween = { from, to, t0: performance.now() };
  };
  const step = (dir) => {
    const from = wrap(state.offset);
    if (dir > 0) {
      const i = starts.findIndex((s) => s > from + 2);
      jumpTo(i === -1 ? loop : starts[i]);
    } else {
      const i = starts.findLastIndex((s) => s < from - 2);
      jumpTo(i === -1 ? starts[count - 1] - loop : starts[i]);
    }
  };
  const goToCard = (i) => {
    const from = wrap(state.offset);
    let delta = starts[i] - from;
    if (delta > loop / 2) delta -= loop; // take the short way round
    if (delta < -loop / 2) delta += loop;
    jumpTo(from + delta);
  };

  let last = performance.now();
  const tick = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (state.tween) {
      const t = Math.min(1, (now - state.tween.t0) / STEP_MS);
      state.offset = state.tween.from + (state.tween.to - state.tween.from) * easeInOut(t);
      if (t === 1) { state.tween = null; state.offset = wrap(state.offset); }
      render();
    } else if (!state.dragging && state.visible) {
      // Ease in and out of the glide instead of starting and stopping abruptly.
      const target = paused() ? 0 : speed();
      state.velocity += (target - state.velocity) * Math.min(1, dt * 3);
      if (Math.abs(state.velocity) > 0.05) { state.offset = wrap(state.offset + state.velocity * dt); render(); }
    }
    requestAnimationFrame(tick);
  };

  document.querySelector('[data-reviews-prev]')?.addEventListener('click', () => step(-1));
  document.querySelector('[data-reviews-next]')?.addEventListener('click', () => step(1));
  dotsEl.addEventListener('click', (e) => {
    const dot = /** @type {HTMLElement} */ (e.target).closest('[data-dot]');
    if (dot) goToCard(Number(dot.dataset.dot));
  });
  viewport.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
  });

  // Pause while a mouse is over it, or while someone is tabbing through it.
  // (A mouse click on an arrow does not count as focus, so rotation resumes after.)
  section.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') state.hovering = true; });
  section.addEventListener('pointerleave', () => { state.hovering = false; });
  section.addEventListener('focusin', (e) => { state.keyFocus = /** @type {Element} */ (e.target).matches(':focus-visible'); });
  section.addEventListener('focusout', () => { state.keyFocus = false; });
  new IntersectionObserver(([entry]) => { state.visible = entry.isIntersecting; }, { threshold: 0.1 }).observe(viewport);

  // Drag / swipe (vertical page scrolling still works: touch-action pan-y in CSS).
  let startX = 0;
  let startOffset = 0;
  let pressed = false;
  let moved = false;
  viewport.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    pressed = true;
    moved = false;
    startX = e.clientX;
    startOffset = wrap(state.offset);
  });
  window.addEventListener('pointermove', (e) => {
    if (!pressed) return;
    const dx = e.clientX - startX;
    if (!moved && Math.abs(dx) < DRAG_START) return;
    if (!moved) { viewport.setPointerCapture?.(e.pointerId); state.tween = null; state.velocity = 0; }
    moved = true;
    state.dragging = true;
    state.offset = startOffset - dx;
    render();
  });
  const release = () => {
    pressed = false;
    state.dragging = false;
  };
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);
  // A drag that ends on a link must not also open it.
  viewport.addEventListener('click', (e) => { if (moved) { e.preventDefault(); moved = false; } }, true);

  const relayout = () => {
    const i = nearestIndex();
    measure();
    state.offset = starts[i] ?? 0;
    render();
  };
  measure();
  render();
  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(relayout, 120);
  });
  document.fonts?.ready.then(relayout);
  requestAnimationFrame(tick);
}
