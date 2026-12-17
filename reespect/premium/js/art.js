// Small animated SVG illustrations, one per bodywork service.
// Animation lives in css/services.css (.art-*), so these stay static markup.

const WAVE = 'M0 20 Q 25 0 50 20 T 100 20 T 150 20 T 200 20 T 250 20 T 300 20 T 350 20 T 400 20';

const ART = Object.freeze({
  massage: `
    <svg viewBox="0 0 200 140" class="art art-massage" aria-hidden="true">
      <g class="wave wave--1"><path d="${WAVE}" transform="translate(0 30)"/></g>
      <g class="wave wave--2"><path d="${WAVE}" transform="translate(0 60)"/></g>
      <g class="wave wave--3"><path d="${WAVE}" transform="translate(0 90)"/></g>
    </svg>`,

  hotstone: `
    <svg viewBox="0 0 200 140" class="art art-hotstone" aria-hidden="true">
      <defs>
        <radialGradient id="stoneGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#E9A46B" stop-opacity=".85"/>
          <stop offset="100%" stop-color="#E9A46B" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="stoneFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3A3633"/>
          <stop offset="100%" stop-color="#151413"/>
        </linearGradient>
      </defs>
      <ellipse class="glow" cx="100" cy="78" rx="80" ry="48" fill="url(#stoneGlow)"/>
      <ellipse class="stone stone--1" cx="100" cy="106" rx="54" ry="15" fill="url(#stoneFill)"/>
      <ellipse class="stone stone--2" cx="100" cy="84" rx="42" ry="13" fill="url(#stoneFill)"/>
      <ellipse class="stone stone--3" cx="100" cy="64" rx="30" ry="11" fill="url(#stoneFill)"/>
      <path class="heat heat--1" d="M86 44 q-6 -10 0 -20 q6 -10 0 -20"/>
      <path class="heat heat--2" d="M100 44 q-6 -10 0 -20 q6 -10 0 -20"/>
      <path class="heat heat--3" d="M114 44 q-6 -10 0 -20 q6 -10 0 -20"/>
    </svg>`,

  lymph: `
    <svg viewBox="0 0 200 140" class="art art-lymph" aria-hidden="true">
      <path class="flow flow--1" d="M10 120 C 60 120, 60 30, 110 30 S 170 70, 190 20"/>
      <path class="flow flow--2" d="M10 100 C 70 100, 70 50, 120 55 S 170 95, 190 60"/>
      <path class="flow flow--3" d="M10 80 C 50 80, 80 110, 130 95 S 175 110, 190 100"/>
      <circle class="node" cx="110" cy="30" r="4"/>
      <circle class="node" cx="120" cy="55" r="4"/>
      <circle class="node" cx="130" cy="95" r="4"/>
    </svg>`,

  cupping: `
    <svg viewBox="0 0 200 140" class="art art-cupping" aria-hidden="true">
      <g class="cup cup--1"><circle cx="60" cy="70" r="26"/><circle class="inner" cx="60" cy="70" r="14"/></g>
      <g class="cup cup--2"><circle cx="140" cy="70" r="26"/><circle class="inner" cx="140" cy="70" r="14"/></g>
      <g class="cup cup--3"><circle cx="100" cy="38" r="18"/><circle class="inner" cx="100" cy="38" r="9"/></g>
      <g class="cup cup--4"><circle cx="100" cy="104" r="18"/><circle class="inner" cx="100" cy="104" r="9"/></g>
    </svg>`,

  shockwave: `
    <svg viewBox="0 0 200 140" class="art art-shockwave" aria-hidden="true">
      <circle class="ring ring--1" cx="100" cy="70" r="60"/>
      <circle class="ring ring--2" cx="100" cy="70" r="60"/>
      <circle class="ring ring--3" cx="100" cy="70" r="60"/>
      <circle class="core" cx="100" cy="70" r="6"/>
    </svg>`,

  stretching: `
    <svg viewBox="0 0 200 140" class="art art-stretching" aria-hidden="true">
      <line class="track" x1="20" y1="70" x2="180" y2="70"/>
      <line class="band" x1="20" y1="70" x2="180" y2="70"/>
      <circle class="end end--l" cx="20" cy="70" r="7"/>
      <circle class="end end--r" cx="180" cy="70" r="7"/>
    </svg>`,

  tmj: `
    <svg viewBox="0 0 200 140" class="art art-tmj" aria-hidden="true">
      <path class="jaw jaw--upper" d="M40 70 Q 100 10 160 70"/>
      <path class="jaw jaw--lower" d="M40 70 Q 100 130 160 70"/>
      <circle class="hinge" cx="40" cy="70" r="6"/>
      <circle class="spark spark--1" cx="160" cy="70" r="3"/>
    </svg>`,
});

/**
 * @param {string} key art id from data.js
 * @returns {string} SVG markup
 */
export function artFor(key) {
  return ART[key] ?? '';
}
