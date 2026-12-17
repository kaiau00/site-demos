import { HOURS, DAY_NAMES, TIMEZONE } from './data.js';

const WEEKDAY_INDEX = Object.freeze({ Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 });

/**
 * Current weekday and minutes-past-midnight in Ree's time zone.
 * @param {Date} [date]
 * @returns {{ day: number, minutes: number }}
 */
export function nowInStudio(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: TIMEZONE,
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(date);
  const get = (type) => parts.find((p) => p.type === type)?.value ?? '';
  const day = WEEKDAY_INDEX[get('weekday')] ?? 0;
  const minutes = Number(get('hour')) * 60 + Number(get('minute'));
  return { day, minutes };
}

/**
 * @param {number} minutes minutes past midnight
 * @returns {string} e.g. "10 AM", "4:30 PM"
 */
export function formatTime(minutes) {
  const h24 = Math.floor(minutes / 60);
  const m = minutes % 60;
  const suffix = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return m === 0 ? `${h12} ${suffix}` : `${h12}:${String(m).padStart(2, '0')} ${suffix}`;
}

/**
 * Open/closed message for a given moment.
 * @param {{ day: number, minutes: number }} now
 * @returns {{ open: boolean, text: string }}
 */
export function studioStatus({ day, minutes }) {
  const today = HOURS[day];
  if (today && minutes >= today.open && minutes < today.close) {
    return { open: true, text: `Open now · until ${formatTime(today.close)}` };
  }
  if (today && minutes < today.open) {
    return { open: false, text: `Closed · opens today at ${formatTime(today.open)}` };
  }
  for (let offset = 1; offset <= 7; offset += 1) {
    const next = (day + offset) % 7;
    const hours = HOURS[next];
    if (hours) {
      const when = offset === 1 ? 'tomorrow' : DAY_NAMES[next];
      return { open: false, text: `Closed · opens ${when} at ${formatTime(hours.open)}` };
    }
  }
  return { open: false, text: 'Closed' };
}

function renderHoursList(list, today) {
  const order = [1, 2, 3, 4, 5, 6, 0];
  list.innerHTML = order
    .map((d) => {
      const h = HOURS[d];
      const time = h ? `${formatTime(h.open)} – ${formatTime(h.close)}` : 'Closed';
      const cls = [d === today ? 'is-today' : '', h ? '' : 'is-closed'].join(' ').trim();
      return `<li class="${cls}"><span>${DAY_NAMES[d]}${d === today ? ' <em>today</em>' : ''}</span><span>${time}</span></li>`;
    })
    .join('');
}

function update() {
  const now = nowInStudio();
  const status = studioStatus(now);
  document.querySelectorAll('[data-status-text]').forEach((el) => {
    el.textContent = status.text;
  });
  document.querySelectorAll('[data-status-dot]').forEach((el) => {
    el.classList.toggle('is-open', status.open);
  });
  const list = document.querySelector('[data-hours]');
  if (list) renderHoursList(list, now.day);
}

/** Show live hours now and refresh every minute. */
export function initHours() {
  try {
    update();
    window.setInterval(update, 60_000);
  } catch (error) {
    // Intl time zone support missing: keep the static hours text already in the page.
    document.querySelectorAll('[data-live-status]').forEach((el) => el.remove());
  }
}
