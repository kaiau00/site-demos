// Collector cards. All artwork here is original; Winston's photo is from Em's site.
const svg = (inner) => `<svg viewBox="0 0 200 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${inner}</svg>`;
const rays = (a, b) => `<rect width="200" height="160" fill="${a}"/><g fill="${b}">${Array.from({ length: 12 }, (_, i) => `<path d="M100 84 L${100 + 220 * Math.cos((i * Math.PI) / 6)} ${84 + 220 * Math.sin((i * Math.PI) / 6)} L${100 + 220 * Math.cos((i * Math.PI) / 6 + 0.26)} ${84 + 220 * Math.sin((i * Math.PI) / 6 + 0.26)}Z"/>`).join('')}</g>`;
const O = 'stroke="#14213d" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
const star = (x, y, r, fill = '#ffd84d') => `<path ${O} fill="${fill}" d="${Array.from({ length: 10 }, (_, i) => { const k = i % 2 ? r * 0.45 : r; const t = (i * Math.PI) / 5 - Math.PI / 2; return `${i ? 'L' : 'M'}${(x + k * Math.cos(t)).toFixed(1)} ${(y + k * Math.sin(t)).toFixed(1)}`; }).join('')}Z"/>`;
const mini = (x, y, rot, fill) => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-22" y="-31" width="44" height="62" rx="5" fill="${fill}" ${O}/><rect x="-15" y="-23" width="30" height="24" fill="#fff" opacity=".85"/><path d="M-14 10h28M-14 18h20" ${O} stroke-width="3"/></g>`;

const ART = Object.freeze({
  tin: svg(`${rays('#57c7ff', '#8adbff')}${mini(72, 58, -16, '#ff9fc6')}${mini(128, 58, 16, '#8df0b4')}${mini(100, 48, 0, '#ffd84d')}<path d="M44 78h112v50c0 10-6 16-16 16H60c-10 0-16-6-16-16Z" fill="#e8483f" ${O}/><rect x="38" y="70" width="124" height="16" rx="6" fill="#fff" ${O}/>${star(100, 114, 17)}`),
  free: svg(`${rays('#ffb52e', '#ffd05e')}<circle cx="100" cy="82" r="52" fill="#e8483f" ${O}/><circle cx="100" cy="82" r="41" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 6"/><text x="100" y="96" text-anchor="middle" font-family="Bagel Fat One, Josefin Sans, sans-serif" font-weight="700" font-size="42" fill="#fff" stroke="#14213d" stroke-width="6" paint-order="stroke">$0</text>${star(40, 38, 13)}${star(166, 128, 13)}`),
  bulk: svg(`${rays('#8f7bff', '#ab9bff')}${[[40, 122, -70, '#ffd84d'], [74, 126, 84, '#ff9fc6'], [112, 128, -80, '#8df0b4'], [156, 122, 74, '#57c7ff'], [62, 96, -40, '#fff1b8'], [98, 100, 64, '#e8483f'], [136, 94, -58, '#ffd84d'], [84, 70, 22, '#8df0b4'], [116, 66, -18, '#ff9fc6'], [101, 42, 6, '#57c7ff']].map((c) => mini(...c)).join('')}`),
  extras: svg(`${rays('#36c98f', '#63dcaa')}<g transform="rotate(-12 66 90)"><rect x="36" y="60" width="60" height="60" rx="12" fill="#fff" ${O}/><g fill="#14213d"><circle cx="52" cy="76" r="5.5"/><circle cx="80" cy="76" r="5.5"/><circle cx="66" cy="90" r="5.5"/><circle cx="52" cy="104" r="5.5"/><circle cx="80" cy="104" r="5.5"/></g></g><circle cx="140" cy="102" r="31" fill="#ffb52e" ${O}/><circle cx="140" cy="102" r="21" fill="#ffd84d" ${O}/><path d="M133 92v20M147 92v20" ${O}/>${star(120, 42, 23, '#ff9fc6')}`),
  raffle: svg(`${rays('#ff7eb0', '#ff9fc6')}<g transform="rotate(-10 100 84)"><path d="M32 54h136v20a10 10 0 0 0 0 20v20H32V94a10 10 0 0 0 0-20Z" fill="#ffd84d" ${O}/><path d="M128 58v52" ${O} stroke-dasharray="3 9"/>${star(80, 84, 20, '#e8483f')}</g>`),
  trade: svg(`${rays('#1fb5c9', '#4ecbdb')}${mini(58, 86, -10, '#ffd84d')}${mini(142, 86, 10, '#ff9fc6')}<path d="M80 50c12-14 28-14 40 0M120 50l2-14M120 50l-14-2M120 122c-12 14-28 14-40 0M80 122l-2 14M80 122l14 2" fill="none" stroke="#14213d" stroke-width="11" stroke-linecap="round"/><path d="M80 50c12-14 28-14 40 0M120 50l2-14M120 50l-14-2M120 122c-12 14-28 14-40 0M80 122l-2 14M80 122l14 2" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`),
  ages: svg(`${rays('#ffd84d', '#ffe684')}${[[58, 100, 25, '#ff9fc6'], [104, 84, 34, '#57c7ff'], [152, 106, 20, '#8df0b4']].map(([x, y, r, f]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${O}/><circle cx="${x - r * 0.33}" cy="${y - r * 0.12}" r="${r * 0.1}" fill="#14213d"/><circle cx="${x + r * 0.33}" cy="${y - r * 0.12}" r="${r * 0.1}" fill="#14213d"/><path d="M${x - r * 0.35} ${y + r * 0.22}q${r * 0.35} ${r * 0.42} ${r * 0.7} 0" fill="none" ${O}/>`).join('')}`),
  winston: '<img src="assets/winston.webp" alt="">',
  em: '<img src="assets/em.webp" alt="">',
});

export const CARDS = Object.freeze({
  tin: { title: 'Fill Your Tin', tag: 'Monthly', c1: '#d7f1ff', move: 'By the community', text: 'For the community.' },
  free: { title: 'Free!', tag: '$0', c1: '#fff1b8', move: 'Everything is free!!', text: 'Fill a donated tin with anything you’d like.' },
  bulk: { title: 'The Bulk', tag: 'So many', c1: '#e9e4ff', move: 'Dig in', text: 'Sort through hundreds of pounds of bulk cards.' },
  extras: { title: 'The Extras', tag: 'Take some', c1: '#d9f8e8', move: 'Not only cards', text: 'Stickers, coins, dice, toys and accessories.' },
  raffle: { title: 'The Raffle', tag: '5pm', c1: '#ffe3ee', move: 'Giveaways', text: 'Winners are announced at 5pm.' },
  trade: { title: 'Trade', tag: 'Binders', c1: '#d5f5f9', move: 'Bring your binders', text: 'Trade with your local community.' },
  ages: { title: 'All Ages', tag: 'Welcome', c1: '#fff6cf', move: 'Everyone plays', text: 'Families, collectors, and parents looking for free gifts.' },
  winston: { title: 'Winston', tag: 'Shop dog', c1: '#ffe9d1', move: 'Lap Nap', text: 'Falls asleep on clients’ laps. Still in training.' },
  em: { title: 'Em', tag: 'Poke barber', c1: '#ffe3ee', move: 'Rip Packs', text: '“Come sit and rip packs with me 💜”' },
});

export function cardHtml(id) {
  const c = CARDS[id];
  if (!c) return '';
  return `<span class="tcg" style="--c1:${c.c1}"><span class="tcg__top"><span>${c.title}</span><small>${c.tag}</small></span><span class="tcg__art">${ART[id]}</span><span class="tcg__moves"><span><b>${c.move}</b>${c.text}</span></span></span>`;
}

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/** Tilt and foil follow the pointer. On touch, the cards shimmer as the page scrolls. */
export function bindHolo(el, { reduceMotion }) {
  const set = (px, py, tilt) => {
    el.style.setProperty('--mx', `${px * 100}%`);
    el.style.setProperty('--my', `${py * 100}%`);
    el.style.setProperty('--ry', `${(px - 0.5) * tilt}deg`);
    el.style.setProperty('--rx', `${(0.5 - py) * tilt}deg`);
  };
  if (reduceMotion) return;
  el.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = el.getBoundingClientRect();
    el.classList.add('is-live');
    set(clamp((e.clientX - r.left) / r.width, 0, 1), clamp((e.clientY - r.top) / r.height, 0, 1), 14);
  });
  el.addEventListener('pointerleave', () => { el.classList.remove('is-live'); set(0.5, 0.4, 0); });
  if (!window.matchMedia('(hover: none)').matches) return;
  window.addEventListener('scroll', () => {
    const r = el.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const t = clamp((r.top + r.height / 2) / innerHeight, 0, 1);
    set(t, 1 - t, 0);
  }, { passive: true });
}

export function initCards(opts) {
  document.querySelectorAll('[data-card]').forEach((el) => { el.innerHTML = cardHtml(el.dataset.card); });
  document.querySelectorAll('[data-holo]').forEach((el) => bindHolo(el, opts));
}
