import { REVIEWS } from './data.js';
import { initCarousel } from './carousel.js';

const SPEED = { wide: 26, phone: 20 }; // px per second

const card = (r) => `<figure class="rev" role="group" aria-roledescription="slide"><p class="rev__stars" aria-label="5 out of 5 stars">★★★★★</p><blockquote>${r.text}</blockquote><figcaption>${r.name}<small>${r.what}</small></figcaption></figure>`;

/** Client reviews. Pauses under the mouse so a quote can be read. */
export function initReviews({ reduceMotion }) {
  const track = document.querySelector('[data-reviews-track]');
  if (!track) return;
  track.innerHTML = REVIEWS.map(card).join('');
  initCarousel({
    view: document.querySelector('[data-reviews]'),
    track,
    prev: document.querySelector('[data-prev]'),
    next: document.querySelector('[data-next]'),
    speed: SPEED,
    hoverPause: true,
    reduceMotion,
  });
}
