const DECK = Object.freeze(['free', 'bulk', 'extras', 'trade', 'raffle', 'ages', 'winston']);
const SAY = Object.freeze({
  free: 'Everything is free!! Fill a donated tin with anything you’d like.',
  bulk: 'Sort through hundreds of pounds of bulk cards.',
  extras: 'Stickers, coins, dice, toys and accessories, too.',
  trade: 'Bring your binders and trade with your local community.',
  raffle: 'Raffle giveaways, with winners announced at 5pm.',
  ages: 'All ages welcome. Really.',
  winston: 'Winston, shop dog in training. Not up for trade.',
});
const DRAG_START = 7;
const COLORS = ['#e8483f', '#ffffff', '#57c7ff', '#ff9fc6', '#8df0b4', '#1b63d8'];

function confetti(canvas) {
  const g = canvas.getContext('2d');
  canvas.width = canvas.clientWidth; canvas.height = canvas.clientHeight;
  const cx = canvas.width / 2; const cy = canvas.height * 0.7;
  const bits = Array.from({ length: 70 }, () => {
    const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.1; const v = 520 + Math.random() * 760;
    return { vx: Math.cos(a) * v, vy: Math.sin(a) * v, s: 6 + Math.random() * 9, spin: (Math.random() - 0.5) * 14, c: COLORS[Math.floor(Math.random() * COLORS.length)] };
  });
  const t0 = performance.now();
  const frame = (now) => {
    const t = (now - t0) / 1000;
    g.clearRect(0, 0, canvas.width, canvas.height);
    if (t > 3.6) return;
    bits.forEach((b) => {
      const drag = (1 - Math.exp(-1.1 * t)) / 1.1;
      g.save();
      g.translate(cx + b.vx * drag, cy + b.vy * drag + 310 * t * t);
      g.rotate(b.spin * t);
      g.fillStyle = b.c;
      g.fillRect(-b.s / 2, -b.s * 0.7, b.s, b.s * 1.4 * Math.abs(Math.cos(b.spin * t * 0.7)) + 1);
      g.restore();
    });
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

/** Drag, tap or press Enter to put cards in the tin. */
export function initGame({ reduceMotion, cardHtml, bindHolo }) {
  const holder = document.querySelector('[data-table-cards]');
  const tin = document.querySelector('[data-tin]');
  const say = document.querySelector('[data-say]');
  const count = document.querySelector('[data-count-text]');
  const again = document.querySelector('[data-again]');
  if (!holder || !tin) return;
  let filled = new Set();
  let flying = 0; // cards still in the air

  holder.innerHTML = DECK.map((id) => `<button class="tcard" type="button" data-id="${id}"><span class="holo"><span class="holo__face">${cardHtml(id)}</span></span></button>`).join('');
  const cards = [...holder.children];
  cards.forEach((c) => bindHolo(c.firstElementChild, { reduceMotion }));

  const update = () => {
    const full = filled.size === DECK.length && flying === 0;
    count.textContent = `${filled.size} of ${DECK.length}`;
    tin.classList.toggle('is-full', full);
    again.hidden = !full;
    if (full) {
      say.textContent = 'Your tin is full! Now come fill a real one.';
      if (!reduceMotion) confetti(document.querySelector('[data-confetti]'));
    }
  };

  const drop = (card) => {
    const id = card.dataset.id;
    if (filled.has(id)) return;
    filled = new Set([...filled, id]);
    say.textContent = SAY[id];
    const nextFocus = cards.find((c) => !filled.has(c.dataset.id));
    const hadFocus = document.activeElement === card;
    const done = () => {
      card.classList.add('is-in');
      card.classList.remove('is-drag');
      card.style.transform = '';
      update();
      if (hadFocus) (nextFocus ?? again).focus({ preventScroll: true });
    };
    if (reduceMotion) { done(); return; }
    flying += 1;
    const from = card.getBoundingClientRect(); const to = tin.getBoundingClientRect();
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height * 0.45 - (from.top + from.height / 2);
    const base = new DOMMatrix(getComputedStyle(card).transform);
    const start = `translate(${base.e}px, ${base.f}px) scale(1)`;
    card.style.zIndex = '3'; // slides down behind the tin's front
    const flight = card.animate([
      { transform: start, offset: 0 },
      { transform: `translate(${base.e + dx}px, ${base.f + dy - from.height * 0.55 - to.height * 0.35}px) scale(.62) rotate(-6deg)`, offset: 0.6 },
      { transform: `translate(${base.e + dx}px, ${base.f + dy}px) scale(.42)`, offset: 1 },
    ], { duration: 560, easing: 'cubic-bezier(.4,0,.5,1)' });
    flight.onfinish = () => {
      card.style.zIndex = '';
      flying -= 1;
      done();
      tin.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.05, .93)' }, { transform: 'scale(1)' }], { duration: 260, easing: 'ease-out' });
    };
  };

  let press = null;
  const overTin = (card) => {
    const a = card.getBoundingClientRect(); const b = tin.getBoundingClientRect();
    return a.bottom > b.top - 30 && a.top < b.bottom && a.right > b.left && a.left < b.right;
  };
  holder.addEventListener('pointerdown', (e) => {
    const card = e.target.closest('.tcard');
    // Fingers tap instead of drag, so swiping over the cards still scrolls the page.
    if (press || e.pointerType === 'touch') return;
    if (card && e.button === 0 && !filled.has(card.dataset.id)) press = { id: e.pointerId, card, x: e.clientX, y: e.clientY, moved: false };
  });
  window.addEventListener('pointermove', (e) => {
    if (!press || e.pointerId !== press.id) return;
    const dx = e.clientX - press.x; const dy = e.clientY - press.y;
    if (!press.moved && Math.hypot(dx, dy) < DRAG_START) return;
    if (!press.moved) { press.moved = true; press.card.classList.add('is-drag'); press.card.setPointerCapture?.(e.pointerId); }
    press.card.style.transform = `translate(${dx}px, ${dy}px) rotate(${Math.max(-10, Math.min(10, dx / 30))}deg)`;
    tin.classList.toggle('is-over', overTin(press.card));
  });
  const release = (e, cancelled) => {
    if (!press || e.pointerId !== press.id) return;
    const { card, moved } = press;
    press = null;
    tin.classList.remove('is-over');
    if (!moved) return;
    card.dataset.dragged = '1'; // the click that follows a drag must not count as a tap
    setTimeout(() => { delete card.dataset.dragged; }, 0);
    if (!cancelled && overTin(card)) drop(card);
    else { card.classList.remove('is-drag'); card.style.transform = ''; }
  };
  window.addEventListener('pointerup', (e) => release(e, false));
  window.addEventListener('pointercancel', (e) => release(e, true));
  holder.addEventListener('click', (e) => {
    const card = e.target.closest('.tcard');
    if (card && !card.dataset.dragged) drop(card);
  });
  again.addEventListener('click', () => {
    filled = new Set();
    cards.forEach((c) => c.classList.remove('is-in'));
    say.textContent = 'Pick any card to start.';
    update();
    cards[0].focus({ preventScroll: true });
  });
}
