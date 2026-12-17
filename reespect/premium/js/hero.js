import { splitWords } from './split.js';

const LOGO_URL = 'assets/logo.svg';

/**
 * Replace the logo <img> with the inline SVG so its strokes can animate.
 * @param {HTMLElement} holder
 * @returns {Promise<SVGSVGElement | null>}
 */
async function inlineLogo(holder) {
  try {
    const res = await fetch(LOGO_URL);
    if (!res.ok) throw new Error(`logo ${res.status}`);
    const text = await res.text();
    const doc = new DOMParser().parseFromString(text, 'image/svg+xml');
    const svg = doc.querySelector('svg');
    if (!svg) throw new Error('logo has no <svg>');
    holder.replaceChildren(document.importNode(svg, true));
    return holder.querySelector('svg');
  } catch {
    return null; // keep the <img>; CSS fades it in
  }
}

/**
 * Pen-draw timeline for one logo part: outline strokes draw on, then the fill fades in.
 * @param {SVGGElement} part
 * @param {{ draw: number, stagger: number }} t
 */
function drawPart(gsap, part, { draw, stagger }) {
  const strokes = [...part.querySelectorAll('.logo-strokes path')];
  const fill = part.querySelector('.logo-fill');
  strokes.forEach((p) => {
    const len = p.getTotalLength();
    p.style.strokeDasharray = `${len}`;
    p.style.strokeDashoffset = `${len}`;
  });
  const tl = gsap.timeline();
  tl.to(strokes, { strokeDashoffset: 0, duration: draw, stagger, ease: 'power2.inOut' })
    .fromTo(fill, { opacity: 0 }, { opacity: 1, duration: 0.9, ease: 'power1.out' }, `-=${draw * 0.35}`)
    .to(strokes, { opacity: 0, duration: 0.6 }, '<0.3');
  return tl;
}

/**
 * Intro: logo writes itself, mission words rise, supporting copy fades in.
 * @param {typeof window.gsap} gsap
 */
export async function playIntro(gsap) {
  const holder = document.querySelector('[data-logo]');
  const mission = document.querySelector('[data-words]');
  const fades = document.querySelectorAll('.hero [data-fade]');
  const portrait = document.querySelector('[data-portrait] img');

  const words = mission ? splitWords(mission) : [];
  gsap.set(words, { yPercent: 110 });
  gsap.set(fades, { opacity: 0, y: 16 });
  mission?.classList.add('is-ready');

  const svg = holder ? await inlineLogo(holder) : null;
  holder?.classList.add('is-ready');

  const tl = gsap.timeline({ delay: 0.2 });
  tl.fromTo(portrait, { scale: 1.18, opacity: 0 }, { scale: 1.04, opacity: 1, duration: 2.4, ease: 'power3.out' }, 0);

  if (svg) {
    const [script, wellness, tagline] = ['.logo-script', '.logo-wellness', '.logo-tagline'].map((s) => svg.querySelector(s));
    if (script) tl.add(drawPart(gsap, script, { draw: 2.2, stagger: 0.12 }), 0.2);
    if (wellness) tl.add(drawPart(gsap, wellness, { draw: 0.9, stagger: 0.04 }), 1.7);
    if (tagline) tl.add(drawPart(gsap, tagline, { draw: 0.7, stagger: 0.008 }), 2.1);
  } else if (holder) {
    tl.fromTo(holder, { opacity: 0 }, { opacity: 1, duration: 1.2 }, 0.3);
  }

  tl.to(words, { yPercent: 0, duration: 1.1, stagger: 0.045, ease: 'power4.out' }, 0.9);
  tl.to(fades, { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power2.out' }, 1.9);
  // Wrapped in an object: a GSAP timeline is "thenable", so returning it bare from an
  // async function would make the caller wait for the whole intro to finish.
  return { timeline: tl };
}

/**
 * Scroll: the black half sweeps across until the page is whole (one color),
 * the portrait settles back, then the hero fades into the next chapter.
 */
export function heroScroll(gsap, ScrollTrigger, introReady) {
  const hero = document.querySelector('[data-hero]');
  if (!hero) return;
  const portrait = hero.querySelector('[data-portrait]');
  // Animate the children, never .hero__inner: a transform/opacity on it would
  // isolate the difference-blended text from the black half behind it.
  const leaving = hero.querySelectorAll('[data-logo], .hero__eyebrow, .hero__mission, .hero__sub, .hero__actions > *, .hero__status');

  // The intro and the scroll fade animate the same elements. To keep them from
  // fighting, the scroll timeline is only built once the intro has finished
  // (so it records the visible state as the one to return to on scroll-up),
  // and scrolling before then skips the intro straight to its end.
  const ready = introReady ?? Promise.resolve(null);
  const introDone = ready.then((intro) => new Promise((resolve) => {
    const tl = intro?.timeline;
    if (!tl || tl.progress() === 1) resolve();
    else tl.eventCallback('onComplete', () => resolve());
  }));
  let skipped = false;
  const skipIntro = () => {
    if (skipped) return;
    skipped = true;
    ready.then((intro) => intro?.timeline?.progress(1));
  };

  const mm = gsap.matchMedia();

  // Wide screens: pin the hero and play the full sweep, then fade into the next chapter.
  mm.add('(min-width: 900px)', () => {
    const pin = ScrollTrigger.create({
      trigger: hero, start: 'top top', end: '+=120%', pin: true, anticipatePin: 1,
      onUpdate: (self) => { if (self.progress > 0.01) skipIntro(); },
    });

    const cue = hero.querySelector('.hero__scroll');
    const build = () =>
      gsap.timeline({
        scrollTrigger: { trigger: pin.pin.parentElement ?? hero, start: 'top top', end: () => `+=${window.innerHeight * 1.2}`, scrub: 0.8 },
      })
        // Explicit start values: scrolling back up always returns to exactly this state.
        .fromTo(hero, { '--seam': 50 }, { '--seam': 0, ease: 'none', duration: 0.7, immediateRender: false }, 0)
        .fromTo(portrait, { yPercent: 0, scale: 1 }, { yPercent: -6, scale: 0.92, ease: 'none', duration: 0.7, immediateRender: false }, 0)
        .fromTo(cue, { opacity: 1 }, { opacity: 0, duration: 0.1, immediateRender: false }, 0)
        .fromTo(leaving, { opacity: 1, y: 0 }, { opacity: 0, y: -40, ease: 'power1.in', duration: 0.3, stagger: 0.02, immediateRender: false }, 0.7)
        .fromTo(portrait, { opacity: 1 }, { opacity: 0, ease: 'power1.in', duration: 0.3, immediateRender: false }, 0.7);

    // Built only after the intro ends; torn down if the screen drops below the breakpoint.
    let alive = true;
    let timeline = null;
    introDone.then(() => {
      if (alive) timeline = build();
    });
    return () => {
      alive = false;
      timeline?.scrollTrigger?.kill();
      timeline?.revert();
    };
  });

  // Phones: the hero is taller than the screen, so no pin; the black sweeps down as it scrolls away.
  mm.add('(max-width: 899px)', () => {
    gsap.fromTo(hero, { '--seam': 50 }, {
      '--seam': 0,
      ease: 'none',
      immediateRender: false,
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom 30%', scrub: 0.6 },
    });
  });
}
