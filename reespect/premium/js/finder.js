import { BODY_SERVICES, MIND_SERVICES, BOOKING_URL, PHONE } from './data.js';
import { esc } from './render.js';

const QUESTIONS = Object.freeze([
  {
    key: 'carrying',
    title: 'What are you carrying right now?',
    options: [
      { value: 'tension', label: 'Tight, stressed muscles' },
      { value: 'pain', label: 'Pain or a sports injury' },
      { value: 'swelling', label: 'Swelling or puffiness' },
      { value: 'jaw', label: 'Jaw tension or headaches' },
      { value: 'mind', label: 'A heavy mind or heart' },
      { value: 'unsure', label: 'I’m not sure yet' },
    ],
  },
  {
    key: 'feel',
    title: 'How do you want to feel afterward?',
    options: [
      { value: 'relaxed', label: 'Calm and relaxed' },
      { value: 'free', label: 'Loose and moving freely' },
      { value: 'heard', label: 'Heard and understood' },
      { value: 'growing', label: 'Clear on my next steps' },
    ],
  },
  {
    key: 'time',
    title: 'How much time do you have?',
    options: [
      { value: 30, label: 'About 30 minutes' },
      { value: 60, label: 'About an hour' },
      { value: 90, label: '90 minutes or more' },
    ],
  },
]);

const CATALOG = Object.freeze(
  Object.fromEntries([...BODY_SERVICES, ...MIND_SERVICES].map((s) => [s.id, s])),
);

/** @typedef {{ id: string, option?: string }} Pick */

/**
 * Primary suggestion from what they're carrying and how long they have.
 * @param {string} carrying
 * @param {string} feel
 * @param {number} time
 * @returns {Pick}
 */
function primaryPick(carrying, feel, time) {
  const byTime = (short, mid, long) => (time <= 30 ? short : time <= 60 ? mid : long);
  switch (carrying) {
    case 'tension':
      return byTime(
        { id: 'stretching' },
        { id: 'massage', option: '60 min' },
        feel === 'relaxed' ? { id: 'hotstone' } : { id: 'massage', option: '90 min' },
      );
    case 'pain':
      return byTime({ id: 'cupping' }, { id: 'massage', option: '60 min' }, { id: 'massage', option: '90 min' });
    case 'swelling':
      return byTime({ id: 'lymph', option: '30 min' }, { id: 'lymph', option: '60 min' }, { id: 'lymph', option: '60 min' });
    case 'jaw':
      return { id: 'tmj' };
    case 'mind':
      return time <= 30 ? { id: 'listening' } : { id: 'transformation' };
    default:
      return byTime({ id: 'listening' }, { id: 'massage', option: '60 min' }, { id: 'massage', option: '90 min' });
  }
}

const FEEL_PICK = Object.freeze({
  relaxed: { id: 'hotstone' },
  free: { id: 'stretching' },
  heard: { id: 'listening' },
  growing: { id: 'transformation' },
});

/**
 * Up to two suggestions, never the same service twice.
 * @param {{ carrying: string, feel: string, time: number }} answers
 * @returns {Pick[]}
 */
export function recommend({ carrying, feel, time }) {
  const primary = primaryPick(carrying, feel, time);
  const candidates = [FEEL_PICK[feel]];
  if (carrying === 'pain') candidates.push({ id: 'shockwave' });
  if (carrying === 'jaw') candidates.push({ id: 'massage', option: '60 min' });
  if (carrying === 'unsure') candidates.push({ id: 'listening' });
  const secondary = candidates.find((c) => c && c.id !== primary.id);
  return secondary ? [primary, secondary] : [primary];
}

function pickCard(pick, rank) {
  const s = CATALOG[pick.id];
  if (!s) return '';
  const opts = pick.option ? s.options.filter((o) => o.label === pick.option) : s.options;
  const price = opts.map((o) => `${esc(o.label)} · ${esc(o.price)}`).join('  /  ');
  return `
    <article class="pick ${rank === 0 ? 'pick--main' : ''}">
      <span class="pick__rank">${rank === 0 ? 'Start here' : 'Also consider'}</span>
      <h4>${esc(s.name)}</h4>
      <p class="pick__price">${price}</p>
      <p>${esc(s.description)}</p>
      ${s.note ? `<p class="note">${esc(s.note)}</p>` : ''}
    </article>`;
}

/** Interactive three-question helper that suggests services. */
export function initFinder() {
  const root = document.querySelector('[data-finder]');
  if (!root) return;

  let step = 0;
  let answers = {};

  const progress = () =>
    `<div class="finder__progress" aria-hidden="true">${QUESTIONS.map(
      (_, i) => `<span class="${i < step ? 'done' : i === step ? 'current' : ''}"></span>`,
    ).join('')}</div>`;

  const swap = (html, focus = true) => {
    root.classList.remove('is-in');
    window.setTimeout(() => {
      root.innerHTML = html;
      void root.offsetWidth;
      root.classList.add('is-in');
      if (focus) root.querySelector('button, a')?.focus({ preventScroll: true });
    }, 180);
  };

  const renderQuestion = (focus = true) => {
    const q = QUESTIONS[step];
    swap(`
      ${progress()}
      <p class="finder__step">Step ${step + 1} of ${QUESTIONS.length}</p>
      <h3 class="finder__q">${esc(q.title)}</h3>
      <div class="finder__options">
        ${q.options.map((o) => `<button type="button" class="chip" data-value="${esc(String(o.value))}">${esc(o.label)}</button>`).join('')}
      </div>
      ${step > 0 ? '<button type="button" class="finder__back" data-back>← Back</button>' : ''}
    `, focus);
  };

  const renderResult = () => {
    const picks = recommend(answers);
    swap(`
      <p class="finder__step">Your path</p>
      <h3 class="finder__q">Here’s where we’d begin.</h3>
      <div class="finder__picks">${picks.map(pickCard).join('')}</div>
      <div class="finder__result-actions">
        <a class="btn btn--mint" href="${BOOKING_URL}" target="_blank" rel="noopener">Book on Vagaro</a>
        <button type="button" class="btn btn--ghost" data-restart>Start over</button>
      </div>
      <p class="finder__fine">A starting point, not medical advice. Questions? Call Ree at <a href="tel:+13038190866">${PHONE}</a>.</p>
    `);
  };

  root.addEventListener('click', (e) => {
    const target = /** @type {HTMLElement} */ (e.target);
    const chip = target.closest('[data-value]');
    if (chip) {
      const q = QUESTIONS[step];
      const raw = chip.getAttribute('data-value') ?? '';
      answers = { ...answers, [q.key]: q.key === 'time' ? Number(raw) : raw };
      step += 1;
      if (step >= QUESTIONS.length) renderResult();
      else renderQuestion();
      return;
    }
    if (target.closest('[data-back]')) {
      step = Math.max(0, step - 1);
      renderQuestion();
      return;
    }
    if (target.closest('[data-restart]')) {
      step = 0;
      answers = {};
      renderQuestion();
    }
  });

  root.innerHTML = '';
  root.classList.add('is-in');
  renderQuestion(false);
}
