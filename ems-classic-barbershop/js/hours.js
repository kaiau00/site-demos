import { HOURS, DAY_NAMES, TIMEZONE } from './data.js';

const WEEKDAY_INDEX = Object.freeze({ Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 });

/** Current weekday and minutes past midnight in the shop's time zone. */
export function nowInShop(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: TIMEZONE, weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
  }).formatToParts(date);
  const get = (type) => parts.find((p) => p.type === type)?.value ?? '';
  return { day: WEEKDAY_INDEX[get('weekday')] ?? 0, minutes: Number(get('hour')) * 60 + Number(get('minute')) };
}

/** 990 -> "4:30 PM" */
export function formatTime(minutes) {
  const h24 = Math.floor(minutes / 60);
  const m = minutes % 60;
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  const suffix = h24 >= 12 ? 'PM' : 'AM';
  return m === 0 ? `${h12} ${suffix}` : `${h12}:${String(m).padStart(2, '0')} ${suffix}`;
}

/** Open or closed message for a given moment. */
export function shopStatus({ day, minutes }) {
  const today = HOURS[day];
  if (today && minutes >= today.open && minutes < today.close) return { open: true, text: `Open now until ${formatTime(today.close)}` };
  if (today && minutes < today.open) return { open: false, text: `Closed, opens today at ${formatTime(today.open)}` };
  for (let offset = 1; offset <= 7; offset += 1) {
    const next = (day + offset) % 7;
    if (HOURS[next]) {
      const when = offset === 1 ? 'tomorrow' : DAY_NAMES[next];
      return { open: false, text: `Closed, opens ${when} at ${formatTime(HOURS[next].open)}` };
    }
  }
  return { open: false, text: 'Closed' };
}

function update() {
  const now = nowInShop();
  const status = shopStatus(now);
  document.querySelectorAll('[data-status]').forEach((el) => {
    el.classList.toggle('is-open', status.open);
    el.textContent = status.text;
  });
  document.querySelectorAll('[data-day]').forEach((row) => {
    row.classList.toggle('is-today', Number(row.dataset.day) === now.day);
  });
}

/** Live open/closed text; the full hours are already in the HTML. */
export function initHours() {
  update();
  window.setInterval(update, 60_000);
}
