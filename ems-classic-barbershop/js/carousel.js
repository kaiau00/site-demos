const STEP_MS = 700;
const DRAG_START = 6; // px
const PHONE_WIDTH = 700; // px
const EDGE = 2; // px of slack when finding the next slide

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
export const wrap = (x, loop) => ((x % loop) + loop) % loop;

/** Where an arrow press lands: the nearest slide start before or after x. Slides may differ in width. */
export function snapTo(x, dir, offsets, loop) {
  const all = [-loop, 0, loop].flatMap((shift) => offsets.map((o) => o + shift));
  return dir > 0 ? Math.min(...all.filter((o) => o > x + EDGE)) : Math.max(...all.filter((o) => o < x - EDGE));
}

/** Repeats the slides far enough that neither edge of the screen ever runs empty. */
function repeatSlides(track) {
  const html = track.innerHTML;
  const count = track.children.length;
  track.innerHTML = html + html;
  const loop = track.children[count].offsetLeft - track.children[0].offsetLeft;
  const copies = 2 + Math.ceil(Math.max(window.innerWidth, window.screen.width) / Math.max(loop, 1));
  track.innerHTML = html.repeat(copies);
  // The second copy is the one on screen at the start; the rest are only for show.
  [...track.children].forEach((s, i) => { if (Math.floor(i / count) !== 1) s.setAttribute('aria-hidden', 'true'); });
  return count;
}

/** Endless carousel. Glides on its own; holds still for keyboard focus, a press or a drag, and optionally hover. */
export function initCarousel({ view, track, prev, next, pause, speed, hoverPause = false, reduceMotion }) {
  if (!view || !track?.children.length) return;
  const count = repeatSlides(track);
  const slides = [...track.children];
  const s = { x: 0, v: 0, tween: null, hover: false, focus: false, press: null, drag: false, paused: false, visible: false };
  let offsets = [0]; let loop = 1;

  const render = () => { track.style.transform = `translate3d(${-(loop + wrap(s.x, loop))}px,0,0)`; };
  const measure = () => {
    offsets = slides.slice(0, count).map((el) => el.offsetLeft - slides[0].offsetLeft);
    loop = slides[count].offsetLeft - slides[0].offsetLeft;
    render();
  };
  const go = (dir) => {
    const from = wrap(s.x, loop);
    s.v = 0;
    s.tween = { from, to: snapTo(from, dir, offsets, loop), t0: performance.now() };
  };
  const resting = () => reduceMotion || s.paused || s.focus || s.press || (hoverPause && s.hover);

  let last = performance.now();
  const tick = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (s.tween) {
      const t = Math.min(1, Math.max(0, now - s.tween.t0) / (reduceMotion ? 1 : STEP_MS));
      s.x = s.tween.from + (s.tween.to - s.tween.from) * ease(t);
      if (t === 1) s.tween = null;
      render();
    } else if (!s.drag && s.visible) {
      const target = resting() ? 0 : (window.innerWidth < PHONE_WIDTH ? speed.phone : speed.wide);
      s.v += (target - s.v) * Math.min(1, dt * 3);
      if (Math.abs(s.v) > 0.05) { s.x = wrap(s.x + s.v * dt, loop); render(); }
    }
    requestAnimationFrame(tick);
  };

  prev?.addEventListener('click', () => go(-1));
  next?.addEventListener('click', () => go(1));
  if (pause) {
    pause.hidden = reduceMotion;
    pause.addEventListener('click', () => { s.paused = !s.paused; pause.setAttribute('aria-pressed', String(s.paused)); });
  }
  view.addEventListener('keydown', (e) => {
    const dir = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (dir) { e.preventDefault(); go(dir); }
  });
  view.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') s.hover = true; });
  view.addEventListener('pointerleave', () => { s.hover = false; });
  view.addEventListener('focus', () => { s.focus = view.matches(':focus-visible'); });
  view.addEventListener('blur', () => { s.focus = false; });
  new IntersectionObserver(([e]) => { s.visible = e.isIntersecting; }).observe(view);

  view.addEventListener('pointerdown', (e) => { if (e.button === 0) s.press = { x: e.clientX, from: wrap(s.x, loop) }; });
  window.addEventListener('pointermove', (e) => {
    if (!s.press) return;
    const dx = e.clientX - s.press.x;
    if (!s.drag && Math.abs(dx) < DRAG_START) return;
    if (!s.drag) { view.setPointerCapture?.(e.pointerId); s.press = { x: e.clientX, from: wrap(s.x, loop) }; s.tween = null; s.v = 0; s.drag = true; return; }
    s.x = s.press.from - dx;
    render();
  });
  const release = () => { s.press = null; s.drag = false; };
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);

  measure();
  window.addEventListener('resize', measure);
  document.fonts?.ready.then(measure);
  requestAnimationFrame(tick);
}
