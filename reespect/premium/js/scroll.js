import { splitWords } from './split.js';

/** Headings rise word by word; paragraphs and cards fade up as they enter. */
export function reveals(gsap, ScrollTrigger) {
  document.querySelectorAll('[data-lines]').forEach((el) => {
    const words = splitWords(el);
    gsap.set(words, { yPercent: 110 });
    el.classList.add('is-ready');
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => gsap.to(words, { yPercent: 0, duration: 1.1, stagger: 0.06, ease: 'power4.out' }),
    });
  });

  gsap.set('[data-reveal]', { opacity: 0, y: 36 });
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%',
    once: true,
    onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 1, stagger: 0.1, ease: 'power3.out' }),
  });
}

/** Count-up numbers in the stats strip. */
export function counters(gsap, ScrollTrigger) {
  document.querySelectorAll('[data-count]').forEach((el) => {
    const target = Number(el.dataset.count);
    const decimals = Number(el.dataset.decimals ?? 0);
    const state = { v: 0 };
    el.textContent = (0).toFixed(decimals);
    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter: () =>
        gsap.to(state, {
          v: target,
          duration: 1.8,
          ease: 'power2.out',
          onUpdate: () => { el.textContent = state.v.toFixed(decimals); },
        }),
    });
  });
}

/** Side rail that fills as you travel Mind → Body → Soul. */
export function pathRail(gsap, ScrollTrigger) {
  const rail = document.querySelector('.path-rail');
  const fill = rail?.querySelector('.path-rail__fill');
  if (!rail || !fill) return;

  ScrollTrigger.create({
    trigger: '#mind',
    start: 'top 60%',
    endTrigger: '#soul',
    end: 'bottom 60%',
    onToggle: (self) => rail.classList.toggle('is-visible', self.isActive),
    onUpdate: (self) => gsap.set(fill, { scaleY: self.progress }),
  });

  // Tuck the rail away while the bodywork cards slide underneath it.
  const bodyPin = document.querySelector('[data-body-pin]');
  if (bodyPin && window.matchMedia('(min-width: 900px)').matches) {
    ScrollTrigger.create({
      trigger: bodyPin,
      start: 'top 40%',
      end: () => `+=${bodyPin.parentElement.offsetHeight - window.innerHeight * 0.4}`,
      onToggle: (self) => rail.classList.toggle('is-tucked', self.isActive),
    });
  }

  ['mind', 'body', 'soul'].forEach((id) => {
    const node = rail.querySelector(`[data-node="${id}"]`);
    ScrollTrigger.create({
      trigger: `#${id}`,
      start: 'top 60%',
      end: 'bottom 60%',
      onToggle: (self) => node?.classList.toggle('is-active', self.isActive),
      onEnter: () => node?.classList.add('is-passed'),
      onLeaveBack: () => node?.classList.remove('is-passed'),
    });
  });
}

/** Breathing circle grows to fill the screen and carries you into the Body chapter. */
export function breathe(gsap) {
  const sec = document.querySelector('[data-breathe]');
  const expander = sec?.querySelector('[data-breathe-expander]');
  if (!sec || !expander) return;

  const coverScale = () => {
    const d = expander.offsetWidth || 1;
    return (Math.hypot(window.innerWidth, window.innerHeight) / d) * 1.08;
  };

  gsap.timeline({
    scrollTrigger: { trigger: sec, start: 'top top', end: '+=140%', scrub: 0.6, pin: true, invalidateOnRefresh: true },
  })
    .to({}, { duration: 0.45 })
    .to(sec.querySelector('.breathe__caption'), { opacity: 0, y: 20, duration: 0.15 })
    .to(expander, { scale: coverScale, ease: 'power2.in', duration: 0.55 }, '<')
    .to(sec.querySelectorAll('.breathe__word'), { opacity: 0, duration: 0.1 }, '<');
}

/** Bodywork cards scroll sideways while the section is pinned (wide screens only). */
export function bodyTrack(gsap, ScrollTrigger) {
  const pin = document.querySelector('[data-body-pin]');
  const track = document.querySelector('[data-body-track]');
  const bar = document.querySelector('[data-body-progress]');
  if (!pin || !track) return;

  const mm = gsap.matchMedia();
  mm.add('(min-width: 900px)', () => {
    const distance = () => Math.max(0, track.scrollWidth - track.parentElement.clientWidth);
    const tween = gsap.to(track, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: pin,
        start: 'top top',
        end: () => `+=${distance()}`,
        scrub: 0.8,
        pin: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => bar && gsap.set(bar, { scaleX: self.progress }),
      },
    });

    track.querySelectorAll('.svc-card').forEach((card) => {
      gsap.fromTo(card, { opacity: 0.35, scale: 0.94 }, {
        opacity: 1,
        scale: 1,
        ease: 'power1.out',
        scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left 95%', end: 'left 60%', scrub: true },
      });
    });
  });
  mm.add('(max-width: 899px)', () => {
    if (!bar) return undefined;
    const viewport = track.parentElement;
    const onScroll = () => {
      const max = viewport.scrollWidth - viewport.clientWidth;
      gsap.set(bar, { scaleX: max > 0 ? viewport.scrollLeft / max : 0 });
    };
    viewport.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => viewport.removeEventListener('scroll', onScroll);
  });
  ScrollTrigger.refresh();
}

/** Gentle parallax on the suite photo. */
export function parallax(gsap) {
  document.querySelectorAll('[data-parallax]').forEach((img) => {
    gsap.fromTo(img, { yPercent: -8 }, {
      yPercent: 8,
      ease: 'none',
      scrollTrigger: { trigger: img.closest('[data-parallax-wrap]') ?? img, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
}

/** Endless marquee that speeds up with scroll velocity. */
export function marquee(gsap, ScrollTrigger) {
  const track = document.querySelector('[data-marquee]');
  if (!track) return;
  const loop = gsap.to(track, { xPercent: -50, ease: 'none', duration: 38, repeat: -1 });
  let settle = 0;
  ScrollTrigger.create({
    trigger: track,
    start: 'top bottom',
    end: 'bottom top',
    onUpdate: (self) => {
      const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 400, 5);
      gsap.to(loop, { timeScale: boost, duration: 0.3, overwrite: true });
      window.clearTimeout(settle);
      settle = window.setTimeout(() => gsap.to(loop, { timeScale: 1, duration: 1.2, overwrite: true }), 140);
    },
  });
}

/** Arrival steps light up in order as the line fills. */
export function arrival(gsap, ScrollTrigger) {
  const fill = document.querySelector('[data-arrival-fill]');
  const steps = [...document.querySelectorAll('[data-step]')];
  if (!fill || steps.length === 0) return;
  ScrollTrigger.create({
    trigger: '.arrival',
    start: 'top 75%',
    end: 'bottom 55%',
    scrub: true,
    onUpdate: (self) => {
      gsap.set(fill, { scaleX: self.progress });
      steps.forEach((s, i) => s.classList.toggle('is-lit', self.progress >= i / steps.length + 0.05));
    },
  });
}

/**
 * Floating "Book on Vagaro" pill: shows after the hero, hides once the Visit
 * section (which has its own Book button) comes up, so it never covers those buttons.
 */
export function bookPill(ScrollTrigger) {
  const pill = document.querySelector('[data-book-pill]');
  if (!pill) return;
  ScrollTrigger.create({
    trigger: '.stats',
    start: 'top 80%',
    endTrigger: '#visit',
    end: 'top 80%',
    onToggle: (self) => pill.classList.toggle('is-visible', self.isActive),
  });
}
