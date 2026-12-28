import { MENU, GALLERY } from './data.js';

const item = (i) => `
  <details class="item">
    <summary><span class="item__name">${i.name}${i.flag ? `<span class="item__flag">${i.flag}</span>` : ''}</span><span class="item__dots"></span><span class="item__price">${i.price}</span></summary>
    <div class="item__body">${i.text}<small>${i.time}</small></div>
  </details>`;

export function renderContent() {
  const menu = document.querySelector('[data-menu]');
  if (menu) menu.innerHTML = MENU.map((g) => `<section class="group"><h3>${g.title}</h3>${g.items.map(item).join('')}</section>`).join('');

  const gallery = document.querySelector('[data-gallery]');
  if (gallery) {
    gallery.innerHTML = GALLERY.map((g, i) => `
      <figure class="piece${i % 3 === 1 ? ' piece--small' : ''}" style="--ar:${g.w}/${g.h}"><div class="frame frame--${g.frame}"><span class="frame__pic"><img src="assets/${g.img}.webp" width="${g.w}" height="${g.h}" alt="${g.caption}" draggable="false"></span></div><figcaption>${g.own ? `“${g.caption}”` : g.caption}</figcaption></figure>`).join('');
  }
}
