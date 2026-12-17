import { BODY_SERVICES, MIND_SERVICES, ARRIVAL_STEPS, BOOKING_URL } from './data.js';
import { artFor } from './art.js';

/**
 * Escape text for safe insertion into HTML.
 * @param {string} s
 * @returns {string}
 */
export function esc(s) {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

/**
 * @param {{label: string, price: string}[]} options
 * @returns {string}
 */
export function optionsHtml(options) {
  return options
    .map((o) => `<li><span>${esc(o.label)}</span><strong>${esc(o.price)}</strong></li>`)
    .join('');
}

function mindCard(s, i) {
  return `
    <article class="mind-card" data-reveal style="--i:${i}">
      <span class="mind-card__glyph" aria-hidden="true">${i === 0 ? '◯' : '✦'}</span>
      <h3>${esc(s.name)}</h3>
      <ul class="price-list">${optionsHtml(s.options)}</ul>
      <p>${esc(s.description)}</p>
      ${s.note ? `<p class="note">${esc(s.note)}</p>` : ''}
      <a class="link-arrow" href="${BOOKING_URL}" target="_blank" rel="noopener">Book ${esc(s.name)} <span aria-hidden="true">→</span></a>
    </article>`;
}

function bodyCard(s, i) {
  const num = String(i + 1).padStart(2, '0');
  return `
    <article class="svc-card" data-svc="${esc(s.id)}">
      <div class="svc-card__art">${artFor(s.art)}</div>
      <div class="svc-card__body">
        <span class="svc-card__num">${num}</span>
        <h3>${esc(s.name)}</h3>
        <ul class="price-list">${optionsHtml(s.options)}</ul>
        <p>${esc(s.description)}</p>
        ${s.note ? `<p class="note">${esc(s.note)}</p>` : ''}
      </div>
    </article>`;
}

function arrivalStep(step, i) {
  return `
    <li class="arrival__step" data-step style="--i:${i}">
      <span class="arrival__num">${i + 1}</span>
      <h4>${esc(step.title)}</h4>
      <p>${esc(step.text)}</p>
    </li>`;
}

/** Render all data-driven sections. Missing mount points are skipped. */
export function renderContent() {
  const mind = document.querySelector('[data-mind-services]');
  if (mind) mind.innerHTML = MIND_SERVICES.map(mindCard).join('');

  const track = document.querySelector('[data-body-track]');
  if (track) {
    track.innerHTML =
      BODY_SERVICES.map(bodyCard).join('') +
      `<a class="svc-card svc-card--cta" href="${BOOKING_URL}" target="_blank" rel="noopener">
        <span class="eyebrow">Ready?</span>
        <strong>See every service &amp; book on Vagaro</strong>
        <span class="svc-card__arrow" aria-hidden="true">→</span>
      </a>`;
  }

  const arrival = document.querySelector('[data-arrival]');
  if (arrival) arrival.innerHTML = ARRIVAL_STEPS.map(arrivalStep).join('');
}
