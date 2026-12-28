const LINES = ['No school', 'like the', 'old school!'];
const READ_SECONDS = 0.5; // time to read the lettering first
const SHAVE_SECONDS = 3;
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const rand = (seed) => { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; };

/** Paint one full sheet of shaving foam with lettering pressed into it. */
function paintFoam(w, h, dpr) {
  const c = document.createElement('canvas');
  c.width = w * dpr; c.height = h * dpr;
  const g = c.getContext('2d');
  g.scale(dpr, dpr);
  g.fillStyle = '#f4f2ec';
  g.fillRect(0, 0, w, h);
  const r = rand(42);
  const n = Math.min(1500, Math.round((w * h) / 800));
  for (let i = 0; i < n; i += 1) {
    const x = r() * w; const y = r() * h; const s = 14 + r() * 46;
    const grad = g.createRadialGradient(x - s * 0.3, y - s * 0.35, s * 0.1, x, y, s);
    grad.addColorStop(0, 'rgba(255,255,255,.95)');
    grad.addColorStop(0.7, 'rgba(247,246,241,.55)');
    grad.addColorStop(0.92, 'rgba(196,200,196,.22)');
    grad.addColorStop(1, 'rgba(196,200,196,0)');
    g.fillStyle = grad;
    g.beginPath(); g.arc(x, y, s, 0, 7); g.fill();
  }
  const band = h / LINES.length;
  const navGap = [0.62, 0.55, 0.5]; // first line sits lower so the header never covers it
  g.textAlign = 'center'; g.textBaseline = 'middle';
  LINES.forEach((line, i) => {
    let size = band * 0.68;
    g.font = `${size}px Rye, serif`;
    const width = g.measureText(line).width;
    if (width > w * 0.88) { size *= (w * 0.88) / width; g.font = `${size}px Rye, serif`; }
    const y = band * (i + navGap[i]);
    g.fillStyle = 'rgba(255,255,255,.95)'; g.fillText(line, w / 2, y + 4);
    g.fillStyle = '#8fa195'; g.fillText(line, w / 2, y - 1);
    g.fillStyle = '#274a37'; g.fillText(line, w / 2, y + 1);
  });
  return c;
}

/** The razor clears the lather once, in three strokes, when the section comes into view. */
export function initShave(gsap) {
  const section = document.querySelector('[data-shave]');
  const canvas = section?.querySelector('[data-foam]');
  const razor = section?.querySelector('[data-razor]');
  const g = canvas?.getContext('2d');
  if (!g || !razor) return;

  let foam; let w = 0; let h = 0; let dpr = 1; let edges = []; let progress = 0;
  const strokes = LINES.length;

  const draw = () => {
    if (!foam) return;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalCompositeOperation = 'source-over';
    g.clearRect(0, 0, canvas.width, canvas.height);
    if (progress >= 1) { razor.style.opacity = '0'; return; }
    g.drawImage(foam, 0, 0);
    g.scale(dpr, dpr);
    const band = h / strokes;
    const pos = clamp01(progress) * strokes;
    const current = Math.min(strokes - 1, Math.floor(pos));
    const pad = band * 0.5;
    g.globalCompositeOperation = 'destination-out';
    g.fillStyle = '#000';
    let bladeX = 0;
    for (let i = 0; i <= current; i += 1) {
      const t = clamp01(pos - i);
      const right = i % 2 === 0;
      const x = right ? -pad + t * (w + pad * 2) : w + pad - t * (w + pad * 2);
      if (i === current) bladeX = x;
      const from = right ? -10 : w + 10;
      g.beginPath();
      g.moveTo(from, i * band - 1);
      const steps = 40;
      const top = (k) => i * band + (i === 0 ? -20 : edges[i][k] - 8);
      const bottom = (k) => (i + 1) * band + (i === strokes - 1 ? 20 : edges[i + 1][k] + 2);
      for (let k = 0; k <= steps; k += 1) g.lineTo(from + ((x - from) * k) / steps, top(Math.round((Math.abs(from + ((x - from) * k) / steps) / (w + pad)) * steps) % 41));
      for (let k = steps; k >= 0; k -= 1) g.lineTo(from + ((x - from) * k) / steps, bottom(Math.round((Math.abs(from + ((x - from) * k) / steps) / (w + pad)) * steps) % 41));
      g.closePath(); g.fill();
    }
    // Foam piling up ahead of the blade
    const right = current % 2 === 0;
    const t = clamp01(pos - current);
    g.globalCompositeOperation = 'source-over';
    const heap = Math.min(1, t * 3) * band * 0.13;
    for (let k = 0; k < 11; k += 1) {
      const y = band * (current + (k + 0.5) / 11);
      const x = bladeX + (right ? 1 : -1) * heap * 0.35;
      const s = heap * (0.75 + 0.45 * Math.sin(k * 2.1 + t * 9)) + 2;
      const grad = g.createRadialGradient(x - s * 0.3, y - s * 0.4, 1, x, y, s);
      grad.addColorStop(0, '#fff'); grad.addColorStop(0.75, '#f3f1ea'); grad.addColorStop(1, 'rgba(190,196,190,.75)');
      g.fillStyle = grad; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill();
    }
    // The blade is ~60% of the razor's height; it spans the band, edge first.
    const rh = band * 1.68;
    const rw = (rh * 150) / 420;
    const flip = right ? 1 : -1;
    razor.style.opacity = '1';
    razor.style.height = `${rh}px`;
    razor.style.width = `${rw}px`;
    razor.style.transform = `translate(${bladeX - (right ? rw * 0.44 : rw * 0.56)}px, ${band * current - rh * 0.01}px) scaleX(${flip})`;
  };

  const resize = () => {
    w = section.clientWidth; h = section.clientHeight;
    dpr = Math.min(1.5, window.devicePixelRatio || 1);
    canvas.width = w * dpr; canvas.height = h * dpr;
    const r = rand(7);
    edges = Array.from({ length: strokes + 1 }, () => Array.from({ length: 41 }, () => (r() - 0.5) * 9));
    foam = paintFoam(w, h, dpr);
    draw();
  };

  gsap.fromTo({ p: 0 }, { p: 0 }, {
    p: 1, duration: SHAVE_SECONDS, delay: READ_SECONDS, ease: 'sine.inOut',
    onUpdate() { progress = this.targets()[0].p; draw(); },
    scrollTrigger: { trigger: section, start: 'top 35%', once: true },
  });

  resize();
  document.fonts?.load('60px Rye').then(resize).catch(() => {});
  let timer = 0;
  let lastW = innerWidth;
  window.addEventListener('resize', () => {
    if (innerWidth === lastW && Math.abs(section.clientHeight - h) < 2) return;
    lastW = innerWidth;
    clearTimeout(timer);
    timer = setTimeout(resize, 160);
  });
}
