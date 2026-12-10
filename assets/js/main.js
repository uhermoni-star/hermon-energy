// תפריט מובייל
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}
const y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();

// קווי גובה של החרמון: קווי מתאר סגורים סביב פסגה
const svg = document.getElementById('topo');
if (svg) {
  const cx = 330, cy = 230, rings = 14;
  const ns = 'http://www.w3.org/2000/svg';
  for (let k = 0; k < rings; k++) {
    const t = 1 - k / rings;
    const R = 40 + 250 * t;
    const pts = [];
    for (let i = 0; i <= 96; i++) {
      const a = (i / 96) * Math.PI * 2;
      const wob = 1
        + 0.16 * Math.sin(2 * a + 0.6 + k * 0.05)
        + 0.08 * Math.sin(3 * a + 1.7 - k * 0.11)
        + 0.05 * Math.sin(5 * a + k * 0.23);
      // רכס מתארך לכיוון צפון־מזרח, כמו החרמון
      const stretch = 1 + 0.35 * Math.cos(a - 0.6) * t;
      const r = R * wob * stretch;
      pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a) * 0.78]);
    }
    const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ') + 'Z';
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', d);
    if (k % 4 === 0) path.setAttribute('class', 'major');
    svg.appendChild(path);
  }
  const cap = document.querySelector('.summit');
  if (cap) {
    const place = () => {
      const box = svg.getBoundingClientRect();
      const s = box.width / 600;
      cap.style.left = (cx * s - 6) + 'px';
      cap.style.top = (cy * (box.height / 520) - 10) + 'px';
    };
    place();
    window.addEventListener('resize', place);
  }
}
