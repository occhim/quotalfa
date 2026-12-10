// Genera la copertina di ogni articolo (public/images/cover-<id>.svg, 1200x630).
// Ogni articolo riceve un'impaginazione e una palette diverse da quelle degli articoli vicini:
// gli articoli sono presi in ordine di pubblicazione, il motivo e scelto tra quelli adatti al tema
// evitando gli ultimi usati, la palette evitando le ultime usate. Stesso elenco, stesse immagini.
import fs from 'node:fs';
import path from 'node:path';

const out = path.join(process.cwd(), 'public', 'images');
const W = 1200, H = 630;
const hash = (s) => { let h = 2166136261; for (const ch of s) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0; return h; };
const rng = (seed) => { let s = seed || 1; return () => ((s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296); };
const f1 = (n) => Math.round(n * 10) / 10;

const PAL = [
  { name: 'cobalt', bg: ['#0B1220', '#13307A', '#1E5EFF'], a: '#1FD1A5', b: '#7FB2FF', ink: '#FFFFFF', soft: 'rgba(255,255,255,0.14)', dark: true },
  { name: 'teal', bg: ['#04211D', '#0B6E58', '#12C29A'], a: '#E8FFF8', b: '#7CF2CF', ink: '#FFFFFF', soft: 'rgba(255,255,255,0.16)', dark: true },
  { name: 'violet', bg: ['#160C35', '#3E22A6', '#7A5CFF'], a: '#FFD166', b: '#C9B8FF', ink: '#FFFFFF', soft: 'rgba(255,255,255,0.15)', dark: true },
  { name: 'sunset', bg: ['#2E0B26', '#A12F57', '#FF8A5B'], a: '#FFE6A7', b: '#FFC2B0', ink: '#FFFFFF', soft: 'rgba(255,255,255,0.16)', dark: true },
  { name: 'sky', bg: ['#F3F7FF', '#DCE8FF', '#B9D1FF'], a: '#1E5EFF', b: '#12C29A', ink: '#0B1220', soft: 'rgba(11,18,32,0.10)', dark: false },
  { name: 'amber', bg: ['#2A1904', '#9A4A06', '#F59E0B'], a: '#FFF4D6', b: '#FFD27A', ink: '#FFFFFF', soft: 'rgba(255,255,255,0.15)', dark: true },
  { name: 'neon', bg: ['#04070D', '#0B1220', '#101C33'], a: '#22D3A6', b: '#4FA0FF', ink: '#E6EDF7', soft: 'rgba(255,255,255,0.08)', dark: true },
  { name: 'mint', bg: ['#F0FCF7', '#D2F5E7', '#A9EBD2'], a: '#0B7F65', b: '#1E5EFF', ink: '#06392F', soft: 'rgba(6,57,47,0.10)', dark: false },
  { name: 'ocean', bg: ['#071E36', '#035A8C', '#22D3EE'], a: '#FFFFFF', b: '#A5F3FC', ink: '#FFFFFF', soft: 'rgba(255,255,255,0.15)', dark: true },
  { name: 'rose', bg: ['#FFF3F6', '#FFD9E3', '#FFB3C6'], a: '#C7254E', b: '#7A5CFF', ink: '#3D0B1E', soft: 'rgba(61,11,30,0.10)', dark: false },
  { name: 'graphite', bg: ['#0E1013', '#1A1F26', '#262D37'], a: '#A3E635', b: '#F5F5F4', ink: '#F5F5F4', soft: 'rgba(255,255,255,0.09)', dark: true },
  { name: 'paper', bg: ['#FBF8F1', '#F2ECDF', '#E9E0CC'], a: '#0E6B58', b: '#1E3A8A', ink: '#14213D', soft: 'rgba(20,33,61,0.10)', dark: false },
  { name: 'indigo-lime', bg: ['#111133', '#2B2B8C', '#4F46E5'], a: '#D9F99D', b: '#A5B4FC', ink: '#FFFFFF', soft: 'rgba(255,255,255,0.14)', dark: true },
  { name: 'coral-light', bg: ['#FFF7F0', '#FFE3CC', '#FFC9A3'], a: '#E8590C', b: '#0B1220', ink: '#2B1406', soft: 'rgba(43,20,6,0.10)', dark: false },
];

const LABEL = { fp: 'FINANZA PERSONALE', trading: 'TRADING', macro: 'MERCATI &amp; MACRO' };

const defs = (p, id, angle) => {
  const [c1, c2, c3] = p.bg;
  return `<defs>
<linearGradient id='g${id}' gradientTransform='rotate(${angle} .5 .5)'><stop offset='0' stop-color='${c1}'/><stop offset='.55' stop-color='${c2}'/><stop offset='1' stop-color='${c3}'/></linearGradient>
<radialGradient id='r${id}' cx='.5' cy='.5' r='.5'><stop offset='0' stop-color='${p.a}' stop-opacity='.55'/><stop offset='1' stop-color='${p.a}' stop-opacity='0'/></radialGradient>
<radialGradient id='q${id}' cx='.5' cy='.5' r='.5'><stop offset='0' stop-color='${p.b}' stop-opacity='.45'/><stop offset='1' stop-color='${p.b}' stop-opacity='0'/></radialGradient>
<linearGradient id='f${id}' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='${p.a}' stop-opacity='.45'/><stop offset='1' stop-color='${p.a}' stop-opacity='0'/></linearGradient>
</defs>`;
};
const glow = (id, x, y, r, which = 'r') => `<circle cx='${f1(x)}' cy='${f1(y)}' r='${f1(r)}' fill='url(#${which}${id})'/>`;
const chip = (p, pillar, corner) => {
  const txt = LABEL[pillar] || 'QUOTALFA';
  const w = 26 + txt.replace('&amp;', '&').length * 11.5;
  const x = corner === 'right' ? W - 56 - w : 56;
  return `<g><rect x='${f1(x)}' y='48' width='${f1(w)}' height='38' rx='19' fill='${p.soft}'/><text x='${f1(x + w / 2)}' y='73' text-anchor='middle' font-family='Arial, Helvetica, sans-serif' font-size='15' font-weight='700' letter-spacing='2' fill='${p.ink}'>${txt}</text></g>`;
};

const M = {
  candles(p, r, id) {
    let s = glow(id, 900, 180, 380), y = 470, pts = [];
    const n = 26, w = 28, gap = 12, x0 = 100;
    const closes = [];
    for (let i = 0; i < n; i++) {
      const o = y, c = Math.max(150, Math.min(540, o + (r() - 0.62) * 95));
      const hi = Math.min(o, c) - 8 - r() * 30, lo = Math.max(o, c) + 8 + r() * 30;
      const x = x0 + i * (w + gap), up = c < o;
      const col = up ? p.a : p.b;
      s += `<line x1='${f1(x + w / 2)}' y1='${f1(hi)}' x2='${f1(x + w / 2)}' y2='${f1(lo)}' stroke='${col}' stroke-width='2.5' opacity='.9'/><rect x='${x}' y='${f1(Math.min(o, c))}' width='${w}' height='${f1(Math.max(4, Math.abs(c - o)))}' rx='3' fill='${col}'${up ? '' : ` fill-opacity='.55'`}/>`;
      closes.push(c); y = c;
    }
    closes.forEach((c, i) => { const win = closes.slice(Math.max(0, i - 6), i + 1); pts.push(`${f1(x0 + i * (w + gap) + w / 2)},${f1(win.reduce((a, b) => a + b, 0) / win.length)}`); });
    return s + `<polyline points='${pts.join(' ')}' fill='none' stroke='${p.ink}' stroke-width='3' stroke-opacity='.7' stroke-linejoin='round'/>`;
  },
  area(p, r, id) {
    let y = 470; const pts = [];
    for (let i = 0; i <= 40; i++) { y = Math.max(170, Math.min(520, y - 6 + (r() - 0.45) * 48)); pts.push([90 + i * 25.5, y]); }
    const line = pts.map(([x, yy]) => `${f1(x)},${f1(yy)}`).join(' ');
    const [lx, ly] = pts[pts.length - 1];
    return glow(id, lx, ly, 260) + `<polygon points='90,560 ${line} ${f1(lx)},560' fill='url(#f${id})'/><polyline points='${line}' fill='none' stroke='${p.a}' stroke-width='6' stroke-linejoin='round' stroke-linecap='round'/><circle cx='${f1(lx)}' cy='${f1(ly)}' r='14' fill='${p.a}'/><circle cx='${f1(lx)}' cy='${f1(ly)}' r='30' fill='none' stroke='${p.a}' stroke-opacity='.4' stroke-width='3'/>`;
  },
  bars(p, r, id) {
    let s = glow(id, 300, 520, 420, 'q');
    const n = 11, bw = 64, gap = 26, x0 = (W - (n * bw + (n - 1) * gap)) / 2;
    for (let i = 0; i < n; i++) {
      const h = 70 + (i / (n - 1)) * 300 + (r() - 0.5) * 80;
      const hi = i === n - 1 || i === Math.floor(n * 0.6);
      s += `<rect x='${f1(x0 + i * (bw + gap))}' y='${f1(560 - h)}' width='${bw}' height='${f1(h)}' rx='14' fill='${hi ? p.a : p.ink}' fill-opacity='${hi ? 1 : 0.16 + i * 0.03}'/>`;
    }
    return s;
  },
  donut(p, r, id) {
    const cx = 760, cy = 340, R = 190, sw = 64;
    const parts = [0.5, 0.3, 0.2].map((v) => v + (r() - 0.5) * 0.08); const tot = parts.reduce((a, b) => a + b, 0);
    const C = 2 * Math.PI * R; let off = 0, s = glow(id, cx, cy, 340);
    const cols = [p.a, p.b, p.ink];
    parts.forEach((v, i) => { const len = (v / tot) * C; s += `<circle cx='${cx}' cy='${cy}' r='${R}' fill='none' stroke='${cols[i]}' stroke-opacity='${i === 2 ? 0.3 : 1}' stroke-width='${sw}' stroke-dasharray='${f1(len - 8)} ${f1(C - len + 8)}' stroke-dashoffset='${f1(-off)}' transform='rotate(-90 ${cx} ${cy})'/>`; off += len; });
    s += `<circle cx='${cx}' cy='${cy}' r='${R - sw}' fill='${p.soft}'/>`;
    for (let i = 0; i < 3; i++) s += `<rect x='140' y='${250 + i * 70}' width='34' height='34' rx='9' fill='${cols[i]}' fill-opacity='${i === 2 ? 0.3 : 1}'/><rect x='194' y='${258 + i * 70}' width='${180 + r() * 120}' height='18' rx='9' fill='${p.ink}' fill-opacity='.22'/>`;
    return s;
  },
  rings(p, r, id) {
    const cx = 600 + (r() - 0.5) * 300, cy = 340; let s = glow(id, cx, cy, 300);
    for (let i = 7; i >= 1; i--) s += `<circle cx='${f1(cx)}' cy='${cy}' r='${i * 46}' fill='none' stroke='${i === 3 ? p.a : p.ink}' stroke-opacity='${i === 3 ? 1 : 0.12 + (7 - i) * 0.03}' stroke-width='${i === 3 ? 6 : 2}'/>`;
    const ang = r() * Math.PI * 2, rr = 138;
    s += `<line x1='${f1(cx - 330)}' y1='${cy}' x2='${f1(cx + 330)}' y2='${cy}' stroke='${p.ink}' stroke-opacity='.18' stroke-width='2'/><line x1='${f1(cx)}' y1='20' x2='${f1(cx)}' y2='620' stroke='${p.ink}' stroke-opacity='.18' stroke-width='2'/>`;
    return s + `<circle cx='${f1(cx + Math.cos(ang) * rr)}' cy='${f1(cy + Math.sin(ang) * rr)}' r='16' fill='${p.a}'/><circle cx='${f1(cx)}' cy='${cy}' r='10' fill='${p.ink}'/>`;
  },
  scatter(p, r, id) {
    let s = glow(id, 820, 220, 360);
    for (let i = 0; i < 90; i++) {
      const x = 120 + r() * 960, base = 520 - (x - 120) * 0.32, yy = base + (r() - 0.5) * 170;
      const big = r() > 0.88;
      s += `<circle cx='${f1(x)}' cy='${f1(yy)}' r='${f1(big ? 12 + r() * 8 : 5 + r() * 6)}' fill='${big ? p.a : p.ink}' fill-opacity='${big ? 0.95 : 0.25 + r() * 0.35}'/>`;
    }
    return s + `<line x1='110' y1='530' x2='1090' y2='216' stroke='${p.a}' stroke-width='4' stroke-dasharray='14 10'/>`;
  },
  waves(p, r, id) {
    let s = glow(id, 300, 320, 360, 'q') + glow(id, 950, 300, 320);
    for (let k = 0; k < 5; k++) {
      const amp = 30 + r() * 60, freq = 0.006 + r() * 0.006, ph = r() * 6, base = 200 + k * 75;
      const pts = []; for (let x = 0; x <= W; x += 20) pts.push(`${x},${f1(base + Math.sin(x * freq + ph) * amp)}`);
      s += `<polyline points='${pts.join(' ')}' fill='none' stroke='${k === 2 ? p.a : k === 4 ? p.b : p.ink}' stroke-opacity='${k === 2 || k === 4 ? 1 : 0.25}' stroke-width='${k === 2 ? 7 : 3}' stroke-linecap='round'/>`;
    }
    return s;
  },
  coins(p, r, id) {
    let s = glow(id, 640, 380, 380);
    const stacks = 6, x0 = 260;
    for (let i = 0; i < stacks; i++) {
      const n = 2 + Math.round(Math.pow(1.45, i) * (0.9 + r() * 0.2));
      const cx = x0 + i * 135;
      for (let k = 0; k < n; k++) {
        const cy = 540 - k * 26;
        s += `<ellipse cx='${cx}' cy='${cy + 10}' rx='52' ry='18' fill='${p.ink}' fill-opacity='.18'/><ellipse cx='${cx}' cy='${cy}' rx='52' ry='18' fill='${k === n - 1 ? p.a : p.ink}' fill-opacity='${k === n - 1 ? 1 : 0.32}' stroke='${p.ink}' stroke-opacity='.25'/>`;
      }
    }
    return s;
  },
  glyph(p, r, id, ctx) {
    const g = ctx.glyph;
    const x = r() > 0.5 ? 660 : 300;
    return glow(id, x + 200, 340, 380) + `<text x='${x}' y='500' font-family='Arial Black, Arial, Helvetica, sans-serif' font-size='${g.length > 2 ? 250 : 380}' font-weight='900' fill='${p.ink}' fill-opacity='.92' letter-spacing='-12'>${g}</text><rect x='${x}' y='530' width='${120 + r() * 160}' height='14' rx='7' fill='${p.a}'/>`;
  },
  tiles(p, r, id) {
    let s = ''; const cols = 14, rows = 6, sz = 62, gap = 10;
    const x0 = (W - (cols * sz + (cols - 1) * gap)) / 2, y0 = 130;
    const hot = Math.floor(r() * cols * rows);
    for (let i = 0; i < cols * rows; i++) {
      const cx = i % cols, cy = Math.floor(i / cols), v = r();
      const isHot = i === hot;
      s += `<rect x='${f1(x0 + cx * (sz + gap))}' y='${f1(y0 + cy * (sz + gap))}' width='${sz}' height='${sz}' rx='12' fill='${isHot ? p.a : v > 0.82 ? p.b : p.ink}' fill-opacity='${isHot ? 1 : v > 0.82 ? 0.75 : 0.06 + v * 0.18}'/>`;
    }
    return glow(id, x0 + (hot % cols) * (sz + gap), y0 + Math.floor(hot / cols) * (sz + gap), 220) + s;
  },
  stairs(p, r, id) {
    let s = glow(id, 980, 160, 340); const steps = 7, sw = 130, sh = 52;
    for (let i = 0; i < steps; i++) s += `<rect x='${130 + i * sw}' y='${f1(540 - (i + 1) * sh)}' width='${sw - 12}' height='${f1((i + 1) * sh)}' rx='12' fill='${i === steps - 1 ? p.a : p.ink}' fill-opacity='${i === steps - 1 ? 1 : 0.1 + i * 0.05}'/>`;
    return s + `<path d='M150 420 C 450 400, 700 300, 1040 150' fill='none' stroke='${p.b}' stroke-width='6' stroke-linecap='round'/><path d='M1006 140 L1046 148 L1030 186' fill='none' stroke='${p.b}' stroke-width='6' stroke-linecap='round' stroke-linejoin='round'/>`;
  },
  cards(p, r, id) {
    let s = glow(id, 820, 300, 380);
    const card = (x, y, w, h, rot, body) => `<g transform='rotate(${rot} ${x + w / 2} ${y + h / 2})'><rect x='${x + 10}' y='${y + 16}' width='${w}' height='${h}' rx='26' fill='#000' fill-opacity='.18'/><rect x='${x}' y='${y}' width='${w}' height='${h}' rx='26' fill='#FFFFFF'/>${body}</g>`;
    const ink = '#0B1220';
    let b1 = `<rect x='560' y='200' width='160' height='16' rx='8' fill='${ink}' fill-opacity='.2'/><text x='560' y='290' font-family='Arial Black, Arial, sans-serif' font-size='64' font-weight='900' fill='${ink}'>${ctx2num(r)}</text>`;
    const pts = []; let yy = 420; for (let i = 0; i <= 12; i++) { yy = Math.max(350, Math.min(440, yy - 6 + (r() - 0.5) * 30)); pts.push(`${560 + i * 30},${f1(yy)}`); }
    b1 += `<polyline points='${pts.join(' ')}' fill='none' stroke='${p.a === '#FFFFFF' ? p.b : p.a}' stroke-width='6' stroke-linecap='round' stroke-linejoin='round'/>`;
    s += card(520, 150, 460, 340, -4, b1);
    let b2 = ''; for (let i = 0; i < 4; i++) b2 += `<rect x='200' y='${250 + i * 46}' width='${120 + r() * 120}' height='16' rx='8' fill='${ink}' fill-opacity='${i === 0 ? 0.55 : 0.15}'/><rect x='380' y='${250 + i * 46}' width='44' height='16' rx='8' fill='${i % 2 ? (p.a === '#FFFFFF' ? p.b : p.a) : ink}' fill-opacity='${i % 2 ? 1 : 0.2}'/>`;
    s += card(170, 210, 290, 260, 5, b2);
    return s;
  },
  orbit(p, r, id) {
    const cx = 640, cy = 330; let s = glow(id, cx, cy, 260);
    for (let i = 0; i < 3; i++) { const rx = 200 + i * 110, ry = 70 + i * 40; s += `<ellipse cx='${cx}' cy='${cy}' rx='${rx}' ry='${ry}' fill='none' stroke='${p.ink}' stroke-opacity='.25' stroke-width='2.5' transform='rotate(${-14 + i * 9} ${cx} ${cy})'/>`; const a = r() * Math.PI * 2; s += `<circle cx='${f1(cx + Math.cos(a) * rx)}' cy='${f1(cy + Math.sin(a) * ry)}' r='${16 + i * 5}' fill='${i === 1 ? p.a : p.b}' transform='rotate(${-14 + i * 9} ${cx} ${cy})'/>`; }
    return s + `<circle cx='${cx}' cy='${cy}' r='70' fill='${p.ink}' fill-opacity='.92'/><circle cx='${cx}' cy='${cy}' r='70' fill='url(#r${id})'/>`;
  },
  ribbons(p, r, id) {
    let s = '';
    for (let i = 0; i < 6; i++) { const y = -200 + i * 150 + r() * 40, th = 60 + r() * 50; s += `<path d='M-100 ${f1(y + 500)} L${W + 100} ${f1(y)} L${W + 100} ${f1(y + th)} L-100 ${f1(y + 500 + th)} Z' fill='${i === 2 ? p.a : i === 4 ? p.b : p.ink}' fill-opacity='${i === 2 || i === 4 ? 0.9 : 0.07}'/>`; }
    return glow(id, 900, 200, 340) + s;
  },
  growth(p, r, id) {
    let s = glow(id, 1000, 140, 320); const n = 16, rate = 0.12 + r() * 0.05, pts = [];
    for (let i = 0; i < n; i++) { const x = 130 + i * 60, paid = (i + 1) * 13, v = 13 * ((Math.pow(1 + rate, i + 1) - 1) / rate); const max = 13 * ((Math.pow(1 + rate, n) - 1) / rate); s += `<rect x='${x - 18}' y='${f1(540 - (paid / max) * 380)}' width='36' height='${f1((paid / max) * 380)}' rx='8' fill='${p.ink}' fill-opacity='.2'/>`; pts.push(`${x},${f1(540 - (v / max) * 380)}`); }
    return s + `<polyline points='${pts.join(' ')}' fill='none' stroke='${p.a}' stroke-width='7' stroke-linecap='round' stroke-linejoin='round'/>`;
  },
  calendar(p, r, id) {
    let s = glow(id, 820, 300, 360); const cols = 7, rows = 5, cw = 112, ch = 70, x0 = 210, y0 = 150;
    const marks = new Set([Math.floor(r() * 35), Math.floor(r() * 35), Math.floor(r() * 35)]);
    for (let i = 0; i < cols * rows; i++) {
      const x = x0 + (i % cols) * (cw + 8), y = y0 + Math.floor(i / cols) * (ch + 8), m = marks.has(i);
      s += `<rect x='${x}' y='${y}' width='${cw}' height='${ch}' rx='14' fill='${m ? p.a : p.ink}' fill-opacity='${m ? 1 : 0.08}'/>`;
      if (m) s += `<rect x='${x + 16}' y='${y + 18}' width='${50 + r() * 30}' height='12' rx='6' fill='${p.dark ? '#0B1220' : '#FFFFFF'}' fill-opacity='.55'/><rect x='${x + 16}' y='${y + 40}' width='30' height='12' rx='6' fill='${p.dark ? '#0B1220' : '#FFFFFF'}' fill-opacity='.35'/>`;
    }
    return s;
  },
  gauge(p, r, id) {
    const cx = 600, cy = 470, R = 280; const v = 0.25 + r() * 0.6;
    const arc = (a0, a1) => { const p0 = [cx + R * Math.cos(Math.PI * (1 + a0)), cy + R * Math.sin(Math.PI * (1 + a0))], p1 = [cx + R * Math.cos(Math.PI * (1 + a1)), cy + R * Math.sin(Math.PI * (1 + a1))]; return `M${f1(p0[0])} ${f1(p0[1])} A${R} ${R} 0 0 1 ${f1(p1[0])} ${f1(p1[1])}`; };
    let s = glow(id, cx, cy - 120, 360);
    s += `<path d='${arc(0, 1)}' fill='none' stroke='${p.ink}' stroke-opacity='.14' stroke-width='56' stroke-linecap='round'/><path d='${arc(0, v)}' fill='none' stroke='${p.a}' stroke-width='56' stroke-linecap='round'/>`;
    for (let i = 0; i <= 10; i++) { const a = Math.PI * (1 + i / 10); s += `<line x1='${f1(cx + (R - 60) * Math.cos(a))}' y1='${f1(cy + (R - 60) * Math.sin(a))}' x2='${f1(cx + (R - 80) * Math.cos(a))}' y2='${f1(cy + (R - 80) * Math.sin(a))}' stroke='${p.ink}' stroke-opacity='.4' stroke-width='3'/>`; }
    const na = Math.PI * (1 + v);
    return s + `<line x1='${cx}' y1='${cy}' x2='${f1(cx + (R - 100) * Math.cos(na))}' y2='${f1(cy + (R - 100) * Math.sin(na))}' stroke='${p.ink}' stroke-width='10' stroke-linecap='round'/><circle cx='${cx}' cy='${cy}' r='22' fill='${p.ink}'/>`;
  },
  mountains(p, r, id) {
    let s = glow(id, 860, 190, 300);
    for (let k = 0; k < 4; k++) {
      const base = 330 + k * 75; const pts = ['0,630'];
      for (let x = 0; x <= W; x += 60) pts.push(`${x},${f1(base - Math.abs(Math.sin(x * (0.004 + k * 0.0015) + r() * 0.4 + k)) * (150 - k * 25) - r() * 25)}`);
      pts.push(`${W},630`);
      s += `<polygon points='${pts.join(' ')}' fill='${k === 3 ? p.a : p.ink}' fill-opacity='${k === 3 ? 0.9 : 0.08 + k * 0.06}'/>`;
    }
    return s + `<circle cx='860' cy='190' r='56' fill='${p.b}'/>`;
  },
  bubbles(p, r, id) {
    let s = '';
    for (let i = 0; i < 9; i++) { const cx = 120 + r() * 960, cy = 140 + r() * 380, rad = 50 + r() * 150; s += `<circle cx='${f1(cx)}' cy='${f1(cy)}' r='${f1(rad)}' fill='${i % 3 === 0 ? p.a : i % 3 === 1 ? p.b : p.ink}' fill-opacity='${i % 3 === 2 ? 0.1 : 0.55}'/>`; }
    return s;
  },
  versus(p, r, id) {
    let s = glow(id, 330, 330, 300) + glow(id, 870, 330, 300, 'q');
    const col = (x0, c, k) => { let b = ''; for (let i = 0; i < 6; i++) { const h = 60 + (k ? Math.pow(1.35, i) * 40 : i * 30 + 40) + r() * 20; b += `<rect x='${x0 + i * 62}' y='${f1(540 - Math.min(h, 360))}' width='44' height='${f1(Math.min(h, 360))}' rx='10' fill='${c}' fill-opacity='${i === 5 ? 1 : 0.35 + i * 0.1}'/>`; } return b; };
    s += col(140, p.b, 0) + col(700, p.a, 1);
    return s + `<line x1='600' y1='150' x2='600' y2='560' stroke='${p.ink}' stroke-opacity='.3' stroke-width='3' stroke-dasharray='8 10'/><circle cx='600' cy='330' r='46' fill='${p.ink}'/><text x='600' y='345' text-anchor='middle' font-family='Arial Black, Arial, sans-serif' font-size='34' font-weight='900' fill='${p.dark ? p.bg[0] : '#FFFFFF'}'>VS</text>`;
  },
};
function ctx2num(r) { return ['+0,20R', '1%', '1:2', '33%', '−20%', '+25%', '2R'][Math.floor(r() * 7)]; }

const TOPICS = [
  [/candle|price-action|breakout|pullback|trend|support/, ['candles', 'stairs', 'area', 'mountains', 'scatter', 'ribbons']],
  [/macro|fed|ecb|bce|recap|calendar|jobs|labor|inflation|rate/, ['calendar', 'waves', 'glyph', 'bars', 'mountains', 'bubbles', 'orbit']],
  [/etf|pac|savings|compound|accumul|allocation|deposit/, ['growth', 'versus', 'coins', 'donut', 'area', 'bubbles']],
  [/position|stop|atr|risk|expectancy|drawdown/, ['gauge', 'rings', 'glyph', 'scatter', 'stairs', 'tiles', 'versus']],
  [/journal|psych|bias|mistake/, ['tiles', 'orbit', 'cards', 'bubbles', 'ribbons', 'waves']],
  [/budget|emergency|fund/, ['donut', 'coins', 'versus', 'tiles', 'bars']],
  [/expert|ea-|advisor/, ['cards', 'tiles', 'gauge', 'scatter']],
];
const GLYPHS = [[/position|risk/, '1%'], [/expectancy/, 'E[R]'], [/drawdown/, '−%'], [/inflation/, '%'], [/fed|ecb|bce|rate/, 'bp'], [/stop|atr/, 'ATR'], [/.*/, '€']];
const ALL = Object.keys(M);

const read = (lang) => {
  const dir = path.join(process.cwd(), 'content', lang);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => {
    const fm = fs.readFileSync(path.join(dir, f), 'utf8').split('---')[1] || '';
    const get = (k) => (fm.match(new RegExp(`^${k}:\\s*"?([^"\\n]+)"?\\s*$`, 'm')) || [])[1];
    return { id: get('id'), pillar: get('pillar') || 'fp', order: Number(get('order')) || 0, date: get('date') || '' };
  }).filter((a) => a.id);
};
const byId = new Map();
for (const a of [...read('en'), ...read('it')]) if (!byId.has(a.id)) byId.set(a.id, a);
const posts = [...byId.values()].sort((a, b) => a.order - b.order || a.date.localeCompare(b.date) || a.id.localeCompare(b.id));

fs.mkdirSync(out, { recursive: true });
const recentM = [], recentP = [], used = {}, usedP = {}, pairs = new Set(), lastDark = {};
let made = 0;
posts.forEach((a, i) => {
  const h = hash(a.id), r = rng(h);
  const prefs = (TOPICS.find(([re]) => re.test(a.id)) || [null, []])[1];
  const pool = [...prefs, ...ALL.filter((m) => !prefs.includes(m)).sort((x, y) => hash(a.id + x) - hash(a.id + y))];
  const score = (m, k) => (used[m] || 0) * 3 + (k < prefs.length ? k * 0.6 : 4 + k * 0.05);
  const cand = pool.map((m, k) => [m, score(m, k)]).filter(([m]) => !recentM.includes(m)).sort((x, y) => x[1] - y[1]);
  const motif = (cand[0] || [pool[0]])[0];
  used[motif] = (used[motif] || 0) + 1;
  recentM.push(motif); if (recentM.length > 7) recentM.shift();
  const start = (h >>> 3) % PAL.length;
  const pc = PAL.map((c, k) => [c, (usedP[c.name] || 0) * 10 + ((k - start + PAL.length) % PAL.length) * 0.1]).filter(([c]) => !recentP.includes(c.name) && !pairs.has(motif + c.name) && !(used[motif] > 1 && lastDark[motif] === c.dark && motif !== 'cards') && (motif !== 'cards' || c.dark)).sort((x, y) => x[1] - y[1]);
  const pal = pc.length ? pc[0][0] : PAL[start];
  pairs.add(motif + pal.name); lastDark[motif] = pal.dark; recentP.push(pal.name); if (recentP.length > 5) recentP.shift(); usedP[pal.name] = (usedP[pal.name] || 0) + 1;
  const angle = [20, 120, 200, 300, 160, 60][(h >>> 5) % 6];
  const glyph = (GLYPHS.find(([re]) => re.test(a.id)) || [0, '€'])[1];
  let body = M[motif](pal, r, i, { glyph });
  if (used[motif] % 2 === 0 && ['donut', 'rings', 'tiles', 'orbit', 'bubbles', 'calendar', 'waves', 'gauge', 'ribbons', 'mountains'].includes(motif)) body = `<g transform='translate(${W} 0) scale(-1 1)'>${body}</g>`;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${W} ${H}' width='${W}' height='${H}'>${defs(pal, i, angle)}<rect width='${W}' height='${H}' fill='url(#g${i})'/>${body}${chip(pal, a.pillar, (h >>> 7) % 2 ? 'right' : 'left')}</svg>`;
  fs.writeFileSync(path.join(out, `cover-${a.id}.svg`), svg);
  made++;
});
console.log('covers:', made);
