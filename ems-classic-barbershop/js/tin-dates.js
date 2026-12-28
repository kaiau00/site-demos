import { TIN_DAYS, ADDRESS } from './data.js';

/** The current or next event, or null when every listed date is over. */
export function nextTinDay(now = new Date()) {
  return TIN_DAYS.find((d) => new Date(d.end) > now) ?? null;
}

export function countdown(startIso, now = new Date()) {
  const s = Math.max(0, Math.floor((new Date(startIso) - now) / 1000));
  return { days: Math.floor(s / 86400), hours: Math.floor(s / 3600) % 24, minutes: Math.floor(s / 60) % 60, seconds: s % 60 };
}

const icsTime = (iso) => new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, '');

/** Calendar file (iCalendar, RFC 5545) for one event. */
export function buildIcs(day) {
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Ems Classic Barbershop//Fill Your Tin Day//EN', 'BEGIN:VEVENT',
    `UID:tin-day-${icsTime(day.start)}@emsclassicbarbershop.com`, `DTSTAMP:${icsTime(day.start)}`,
    `DTSTART:${icsTime(day.start)}`, `DTEND:${icsTime(day.end)}`,
    'SUMMARY:Fill Your Tin Day at Em\'s Classic Barbershop',
    `LOCATION:${ADDRESS.replace(/,/g, '\\,')}`,
    'DESCRIPTION:Free community card day. All ages welcome. Bring your binders and trade!',
    'END:VEVENT', 'END:VCALENDAR', '',
  ].join('\r\n');
}
