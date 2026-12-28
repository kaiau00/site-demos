export function setupNav() {
  const nav = document.querySelector('[data-nav]');
  const toggle = document.querySelector('[data-nav-toggle]');
  const solid = () => nav.classList.toggle('is-solid', scrollY > 40);
  solid();
  window.addEventListener('scroll', solid, { passive: true });
  const behind = document.querySelectorAll('main, footer');
  const setMenu = (open) => {
    nav.classList.toggle('is-menu', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Menu';
    behind.forEach((el) => { el.inert = open; }); // keep the keyboard out of the covered page
  };
  const isOpen = () => nav.classList.contains('is-menu');
  const close = () => { if (isOpen()) setMenu(false); };
  toggle?.addEventListener('click', () => setMenu(!isOpen()));
  window.addEventListener('resize', () => { if (toggle && !toggle.offsetParent) close(); });
  nav.querySelector('.nav__links')?.addEventListener('click', close);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && isOpen()) { close(); toggle.focus(); } });
}

/** Re-measure scroll scenes when fonts, images or open menus change the page height. */
export function watchHeight(ScrollTrigger) {
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh());
  let last = document.body.scrollHeight;
  let timer = 0;
  new ResizeObserver(() => {
    const now = document.body.scrollHeight;
    if (Math.abs(now - last) < 2) return;
    last = now;
    clearTimeout(timer);
    timer = setTimeout(() => ScrollTrigger.refresh(), 250);
  }).observe(document.querySelector('main'));
}

export function staticMode() {
  document.documentElement.classList.remove('motion');
  document.documentElement.classList.add('static');
}
