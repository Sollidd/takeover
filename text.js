// Colours and lettering drawn straight onto the picture.
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => { const A = rgb(a), B = rgb(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;

const labels = new Map();
function label(s, size, col, edge = '#120d18', font = 'Jersey 10') {
  const key = s + size + col + edge + font; if (labels.has(key)) return labels.get(key); if (labels.size > 500) labels.clear();
  const c = document.createElement('canvas'), g = c.getContext('2d'), f = `${size}px "${font}", monospace`, set = () => { g.font = f; if (font === 'Jersey 10') g.letterSpacing = size / 20 + 'px'; g.textBaseline = 'middle'; g.lineJoin = 'round'; }; set(); const w = Math.ceil(g.measureText(s).width) + 10, h = Math.ceil(size * (font === 'Jersey 10' ? 1.05 : 1.5)) + 8; c.width = w; c.height = h; set();
  if (edge) { g.strokeStyle = edge; g.lineWidth = Math.max(4, size * .16); g.globalAlpha = .9; g.strokeText(s, 5, h / 2); g.globalAlpha = 1; } g.fillStyle = col; g.fillText(s, 5, h / 2); labels.set(key, c); return c;
}
