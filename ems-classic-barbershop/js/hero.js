/** The lamp: warms up at load, then the visitor can pull its chain any time. */
export function setupLamp(gsap) {
  const dark = document.querySelector('[data-dark]');
  const lamp = document.querySelector('[data-lamp]');
  const glow = document.querySelector('[data-glow]');
  const chain = document.querySelector('[data-chain]');
  const level = (v) => { // 0 = off, 1 = fully lit
    gsap.set(dark, { opacity: 0.93 - v * 0.7 });
    gsap.set(lamp, { opacity: v });
    gsap.set(glow, { opacity: v });
  };
  const state = { v: 0, on: true };
  const fade = (steps) => {
    gsap.killTweensOf(state);
    const tl = gsap.timeline();
    steps.forEach(([v, d]) => tl.to(state, { v, duration: d, ease: 'power1.inOut', onUpdate: () => level(state.v) }));
    return { tl }; // wrapped: a bare timeline is thenable
  };
  level(0);

  chain.addEventListener('click', () => {
    state.on = !state.on;
    chain.setAttribute('aria-pressed', String(state.on));
    gsap.fromTo(chain, { y: 0 }, { y: 10, duration: 0.14, yoyo: true, repeat: 1, ease: 'power2.out' });
    fade([[state.on ? 1 : 0, 0.4]]);
  });
  return { warmUp: () => fade([[1, 1.1]]) };
}

/** The lamp warms up while the sign fades in. */
export function playIntro(gsap, lamp) {
  lamp.warmUp();
  gsap.to('.hero [data-in]', { opacity: 1, duration: 0.7, delay: 0.2, ease: 'power1.out' });
}
