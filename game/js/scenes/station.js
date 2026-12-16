// Scene 2 — Orbital Station （太空站）: deep navy, cyan hull light, magenta nebula.
// Mutation ids: planet, window, label, panel, drone, suit, plant.
import { W, H, rng, grad, rr, circ, ell, poly, line, txt, glow } from '../engine/helpers.js';

function solarPanel(ctx, x, y, w, h, tilt) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);
  rr(ctx, -w / 2, -h / 2, w, h, 4, '#1c3f74');
  ctx.strokeStyle = '#4d84c9';
  ctx.lineWidth = 1.6;
  for (let i = 1; i < 6; i++) line(ctx, -w / 2 + i * w / 6, -h / 2, -w / 2 + i * w / 6, h / 2, '#4d84c9', 1.6);
  for (let i = 1; i < 3; i++) line(ctx, -w / 2, -h / 2 + i * h / 3, w / 2, -h / 2 + i * h / 3, '#4d84c9', 1.6);
  ctx.strokeStyle = '#9fc6ee'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 4); ctx.stroke();
  poly(ctx, [[-w / 2, h / 2], [-w / 6, -h / 2], [w / 6, -h / 2], [-w / 6, h / 2]], 'rgba(160,210,255,.20)');
  ctx.restore();
}

function astronaut(ctx, x, y, t, suitColor) {
  const bob = Math.sin(t * 1.1) * 5;
  const yy = y + bob;
  // tether
  ctx.strokeStyle = 'rgba(220,230,240,.7)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(x + 26, yy - 6);
  ctx.quadraticCurveTo(x + 90, yy - 46 + Math.sin(t) * 6, x + 150, yy - 30);
  ctx.stroke();
  // backpack, torso, helmet
  rr(ctx, x + 12, yy - 34, 26, 52, 8, '#c8d2dc');
  rr(ctx, x + 17, yy - 28, 16, 10, 3, suitColor);
  circ(ctx, x + 25, yy + 8, 6, '#7d8b98');
  rr(ctx, x - 16, yy - 30, 34, 52, 13, '#eef3f7');
  rr(ctx, x - 16, yy - 30, 34, 12, 6, suitColor);
  rr(ctx, x - 8, yy - 8, 18, 16, 3, '#31445c');
  circ(ctx, x - 3, yy - 3, 3, '#57e6c9');
  circ(ctx, x + 5, yy - 3, 3, '#ffb84d');
  rr(ctx, x - 6, yy + 3, 12, 3, 1.5, '#57b6e6');
  circ(ctx, x + 1, yy - 48, 21, '#eef3f7');
  ell(ctx, x - 2, yy - 48, 15, 16, '#173a5e');
  ell(ctx, x - 8, yy - 55, 6, 8, 'rgba(140,220,255,.75)', -0.5);
  circ(ctx, x + 4, yy - 42, 2.4, 'rgba(255,255,255,.9)');
  // arms and legs, suit stripes carry the mutation colour
  ctx.strokeStyle = '#eef3f7'; ctx.lineCap = 'round';
  ctx.lineWidth = 13;
  ctx.beginPath(); ctx.moveTo(x - 12, yy - 18); ctx.quadraticCurveTo(x - 36, yy - 8, x - 40, yy + 16); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 14, yy - 16); ctx.quadraticCurveTo(x + 34, yy - 26, x + 40, yy - 44); ctx.stroke();
  ctx.lineWidth = 15;
  ctx.beginPath(); ctx.moveTo(x - 6, yy + 20); ctx.quadraticCurveTo(x - 16, yy + 44, x - 8, yy + 64); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 10, yy + 20); ctx.quadraticCurveTo(x + 24, yy + 40, x + 34, yy + 56); ctx.stroke();
  line(ctx, x - 13, yy + 42, x - 3, yy + 46, suitColor, 7);
  line(ctx, x + 22, yy + 38, x + 31, yy + 46, suitColor, 7);
  circ(ctx, x - 40, yy + 18, 8, suitColor);
  circ(ctx, x + 41, yy - 46, 8, suitColor);
  ell(ctx, x - 8, yy + 68, 10, 6, '#31445c');
  ell(ctx, x + 38, yy + 59, 10, 6, '#31445c', 0.5);
}

export function drawStation(ctx, t, mut) {
  // Deep space, nebula, starfield
  ctx.fillStyle = grad(ctx, 0, 0, 0, H, [[0, '#050a1e'], [0.55, '#0b1836'], [1, '#122a4a']]);
  ctx.fillRect(0, 0, W, H);
  glow(ctx, 520, 90, 190, 'rgba(190,70,200,.20)');
  glow(ctx, 90, 400, 210, 'rgba(40,140,220,.20)');
  glow(ctx, 340, 210, 260, 'rgba(70,60,180,.16)');
  const stars = rng(1234);
  for (let i = 0; i < 190; i++) {
    const x = stars() * W, y = stars() * H, r = stars() * 1.7 + 0.4;
    const tw = 0.45 + 0.55 * Math.abs(Math.sin(t * 1.6 + i * 1.7));
    circ(ctx, x, y, r, `rgba(235,244,255,${(0.35 + stars() * 0.6) * tw})`);
    if (i % 37 === 0) {
      line(ctx, x - 7, y, x + 7, y, 'rgba(200,230,255,.5)', 1.2);
      line(ctx, x, y - 7, x, y + 7, 'rgba(200,230,255,.5)', 1.2);
    }
  }
  // Shooting star
  const sx = ((t * 90) % 900) - 120, sy = 40 + ((t * 90) % 900) * 0.22;
  if (sx < W) {
    const g = ctx.createLinearGradient(sx, sy, sx - 70, sy - 16);
    g.addColorStop(0, 'rgba(255,255,255,.95)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.strokeStyle = g; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx - 70, sy - 16); ctx.stroke();
  }

  // Ringed planet (mutation: shrinks)
  const pr = mut('planet') ? 34 : 46;
  glow(ctx, 108, 96, pr * 2.4, 'rgba(120,200,255,.22)');
  ctx.save();
  ctx.translate(108, 96);
  ctx.rotate(-0.32);
  ell(ctx, 0, 0, pr * 1.75, pr * 0.42, 'rgba(0,0,0,0)');
  ctx.strokeStyle = 'rgba(216,190,150,.85)'; ctx.lineWidth = pr * 0.16;
  ctx.beginPath(); ctx.ellipse(0, 0, pr * 1.62, pr * 0.4, 0, Math.PI * 0.95, Math.PI * 2.05); ctx.stroke();
  ctx.restore();
  const pg = ctx.createRadialGradient(108 - pr * 0.4, 96 - pr * 0.4, pr * 0.2, 108, 96, pr);
  pg.addColorStop(0, '#bfe8ff'); pg.addColorStop(0.55, '#4d9fd8'); pg.addColorStop(1, '#1d4e86');
  circ(ctx, 108, 96, pr, pg);
  ctx.save();
  ctx.beginPath(); ctx.arc(108, 96, pr, 0, Math.PI * 2); ctx.clip();
  for (const [ox, oy, rx, c] of [[-14, -16, 26, 'rgba(255,255,255,.5)'], [16, 4, 30, 'rgba(90,200,170,.55)'],
    [-6, 22, 24, 'rgba(255,255,255,.4)'], [22, -24, 16, 'rgba(120,220,190,.5)']])
    ell(ctx, 108 + ox * pr / 46, 96 + oy * pr / 46, rx * pr / 46, rx * 0.36 * pr / 46, c, -0.3);
  ctx.restore();
  ctx.save();
  ctx.translate(108, 96);
  ctx.rotate(-0.32);
  ctx.strokeStyle = 'rgba(230,205,165,.95)'; ctx.lineWidth = pr * 0.16;
  ctx.beginPath(); ctx.ellipse(0, 0, pr * 1.62, pr * 0.4, 0, Math.PI * -0.05, Math.PI * 1.05); ctx.stroke();
  ctx.strokeStyle = 'rgba(180,150,110,.7)'; ctx.lineWidth = pr * 0.07;
  ctx.beginPath(); ctx.ellipse(0, 0, pr * 1.86, pr * 0.47, 0, Math.PI * -0.05, Math.PI * 1.05); ctx.stroke();
  ctx.restore();
  circ(ctx, 196, 52, 11, '#d8dee8');
  circ(ctx, 192, 48, 3, '#b9c2cf'); circ(ctx, 200, 57, 2.4, '#b9c2cf');

  // Earth limb along the bottom
  const eg = ctx.createRadialGradient(320, 760, 300, 320, 760, 420);
  eg.addColorStop(0, '#2a7fd4'); eg.addColorStop(0.8, '#17558f'); eg.addColorStop(1, 'rgba(23,85,143,0)');
  ctx.fillStyle = eg;
  ctx.beginPath(); ctx.arc(320, 760, 420, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(140,220,255,.85)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(320, 760, 414, Math.PI * 1.18, Math.PI * 1.82); ctx.stroke();
  const clouds = rng(55);
  for (let i = 0; i < 26; i++) {
    const x = clouds() * W, y = 438 + clouds() * 40;
    ell(ctx, x, y, 22 + clouds() * 34, 5 + clouds() * 5, 'rgba(255,255,255,.5)');
  }
  for (let i = 0; i < 30; i++) circ(ctx, clouds() * W, 446 + clouds() * 30, 1.6, 'rgba(255,220,150,.85)');

  // Main truss with cross-bracing
  ctx.strokeStyle = '#8fa6ba'; ctx.lineWidth = 5;
  line(ctx, 60, 252, 600, 252, '#8fa6ba', 5);
  line(ctx, 60, 272, 600, 272, '#778fa5', 5);
  for (let x = 66; x < 596; x += 26) {
    line(ctx, x, 252, x + 13, 272, '#6d8499', 3);
    line(ctx, x + 13, 272, x + 26, 252, '#6d8499', 3);
  }

  // Solar wings (mutation: right wing tilts the other way)
  solarPanel(ctx, 118, 196, 150, 66, -0.16);
  solarPanel(ctx, 118, 326, 150, 66, 0.16);
  solarPanel(ctx, 522, 196, 150, 66, mut('panel') ? -0.34 : 0.16);
  solarPanel(ctx, 522, 326, 150, 66, -0.16);
  line(ctx, 118, 229, 118, 252, '#a9bccd', 7);
  line(ctx, 522, 229, 522, 252, '#a9bccd', 7);
  line(ctx, 118, 293, 118, 272, '#a9bccd', 7);
  line(ctx, 522, 293, 522, 272, '#a9bccd', 7);

  // Central habitat module
  const hull = grad(ctx, 0, 196, 0, 330, [[0, '#e8eef4'], [0.5, '#b9c7d4'], [1, '#7e93a8']]);
  rr(ctx, 228, 202, 196, 122, 26, hull);
  ctx.strokeStyle = 'rgba(60,80,100,.5)'; ctx.lineWidth = 2;
  for (const x of [262, 300, 352, 390]) line(ctx, x, 206, x, 320, 'rgba(60,80,100,.35)', 2);
  rr(ctx, 228, 288, 196, 12, 5, '#e8873a');
  rr(ctx, 228, 302, 196, 6, 3, '#31445c');
  // portholes (mutation: one window goes dark)
  for (let i = 0; i < 5; i++) {
    const x = 254 + i * 36, y = 238;
    circ(ctx, x, y, 13, '#5a7089');
    const dark = i === 1 && mut('window');
    circ(ctx, x, y, 10, dark ? '#16283e' : '#ffe2a0');
    if (!dark) { ell(ctx, x - 3, y - 4, 4, 2.6, 'rgba(255,255,255,.8)', -0.6); glow(ctx, x, y, 24, 'rgba(255,210,130,.22)'); }
  }
  // hull label (mutation: call-sign changes)
  rr(ctx, 288, 258, 76, 24, 5, '#22364e');
  txt(ctx, mut('label') ? 'ORB-B9' : 'ORB-A7', 326, 271, 16, '#7fe8d8');
  // docking ring + cupola
  circ(ctx, 326, 202, 30, '#a9bccd');
  circ(ctx, 326, 202, 23, '#31445c');
  circ(ctx, 326, 202, 17, '#9fe0ff');
  ell(ctx, 318, 194, 7, 4.5, 'rgba(255,255,255,.85)', -0.6);
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4;
    circ(ctx, 326 + Math.cos(a) * 26.5, 202 + Math.sin(a) * 26.5, 2.6, '#5a7089');
  }
  // side modules, tanks, antenna farm
  rr(ctx, 186, 226, 48, 72, 16, grad(ctx, 0, 226, 0, 298, [[0, '#d5dee7'], [1, '#8499ad']]));
  rr(ctx, 418, 226, 48, 72, 16, grad(ctx, 0, 226, 0, 298, [[0, '#d5dee7'], [1, '#8499ad']]));
  circ(ctx, 210, 248, 9, '#5a7089'); circ(ctx, 210, 248, 6.5, '#ffe2a0');
  circ(ctx, 442, 248, 9, '#5a7089'); circ(ctx, 442, 248, 6.5, '#ffe2a0');
  rr(ctx, 196, 272, 28, 8, 3, '#e8873a'); rr(ctx, 428, 272, 28, 8, 3, '#57b6e6');
  for (const [x, c] of [[252, '#dfe7ee'], [400, '#dfe7ee']]) {
    ell(ctx, x, 344, 17, 24, c);
    rr(ctx, x - 17, 336, 34, 7, 3, '#e8873a');
    line(ctx, x, 320, x, 326, '#8fa6ba', 5);
  }
  line(ctx, 392, 210, 430, 158, '#a9bccd', 4);
  ell(ctx, 438, 150, 22, 10, '#dfe7ee', -0.7);
  ell(ctx, 438, 150, 14, 6, '#9db2c4', -0.7);
  line(ctx, 262, 208, 240, 162, '#a9bccd', 3.5);
  circ(ctx, 238, 158, 5, Math.sin(t * 4) > 0 ? '#ff5a5a' : '#8a2f2f');
  glow(ctx, 238, 158, 20, 'rgba(255,90,90,.3)');
  line(ctx, 326, 176, 326, 140, '#a9bccd', 3.5);
  circ(ctx, 326, 136, 4.5, Math.sin(t * 4 + 2) > 0 ? '#57e6c9' : '#1f6b5c');

  // Robot arm reaching for a crate
  ctx.strokeStyle = '#c8d2dc'; ctx.lineCap = 'round';
  ctx.lineWidth = 13;
  ctx.beginPath(); ctx.moveTo(420, 306); ctx.quadraticCurveTo(478, 330, 500, 376); ctx.stroke();
  ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(500, 376); ctx.quadraticCurveTo(524, 402, 516, 428); ctx.stroke();
  circ(ctx, 420, 306, 11, '#e8873a'); circ(ctx, 500, 376, 9, '#e8873a');
  line(ctx, 516, 428, 504, 444, '#c8d2dc', 6);
  line(ctx, 516, 428, 530, 442, '#c8d2dc', 6);
  rr(ctx, 496, 436, 42, 34, 5, '#b07c48');
  ctx.strokeStyle = 'rgba(70,45,18,.6)'; ctx.lineWidth = 2.5;
  ctx.strokeRect(500, 440, 34, 26);
  txt(ctx, 'O2', 517, 454, 14, '#5a3a18');

  // Docked shuttle, lower left
  ctx.save();
  ctx.translate(96, 414);
  ctx.rotate(-0.1 + Math.sin(t * 0.8) * 0.012);
  poly(ctx, [[-64, 10], [-30, -16], [38, -16], [66, 2], [52, 18], [-44, 18]], '#e8eef4');
  poly(ctx, [[-64, 10], [-88, 30], [-40, 20]], '#c8552f');
  poly(ctx, [[-20, 16], [8, 40], [30, 16]], '#9db2c4');
  ell(ctx, 44, -4, 15, 8, '#173a5e');
  ell(ctx, 40, -7, 6, 3.4, 'rgba(160,220,255,.8)', -0.4);
  for (let i = 0; i < 4; i++) circ(ctx, -34 + i * 17, -2, 4.6, '#ffe2a0');
  rr(ctx, -58, 4, 96, 6, 3, '#e8873a');
  txt(ctx, 'KESTREL', -6, 13, 10, '#31445c');
  const flame = 16 + Math.sin(t * 22) * 5;
  poly(ctx, [[-64, 2], [-64 - flame, 10], [-64, 18]], 'rgba(120,210,255,.85)');
  poly(ctx, [[-64, 6], [-64 - flame * 0.6, 10], [-64, 14]], 'rgba(255,255,255,.9)');
  ctx.restore();

  // Astronaut (mutation: suit accent colour)
  astronaut(ctx, 150, 352, t, mut('suit') ? '#37c978' : '#e8873a');

  // Inspection drone (mutation: vanishes)
  if (!mut('drone')) {
    const dx = 512 + Math.sin(t * 0.9) * 8, dy = 104 + Math.cos(t * 1.3) * 6;
    glow(ctx, dx, dy, 40, 'rgba(120,230,255,.25)');
    rr(ctx, dx - 20, dy - 12, 40, 24, 9, '#dfe7ee');
    circ(ctx, dx, dy, 9, '#22364e');
    circ(ctx, dx, dy, 5.5, '#57e6ff');
    circ(ctx, dx - 2, dy - 2, 2, '#ffffff');
    line(ctx, dx - 20, dy - 8, dx - 36, dy - 20, '#a9bccd', 4);
    line(ctx, dx + 20, dy - 8, dx + 36, dy - 20, '#a9bccd', 4);
    ell(ctx, dx - 40, dy - 23, 13, 4, 'rgba(190,220,245,.75)');
    ell(ctx, dx + 40, dy - 23, 13, 4, 'rgba(190,220,245,.75)');
    circ(ctx, dx - 14, dy + 14, 3.4, Math.sin(t * 5) > 0 ? '#ff5a5a' : '#7a2a2a');
    circ(ctx, dx + 14, dy + 14, 3.4, Math.sin(t * 5 + 3) > 0 ? '#57e6c9' : '#1f6b5c');
    line(ctx, dx, dy + 12, dx, dy + 24, '#a9bccd', 3.5);
    circ(ctx, dx, dy + 27, 4, '#e8873a');
  }

  // Hydroponics dome (mutation: alien plant appears inside)
  ell(ctx, 566, 424, 56, 10, 'rgba(0,0,0,.3)');
  ctx.beginPath();
  ctx.arc(566, 424, 52, Math.PI, 0);
  ctx.closePath();
  ctx.fillStyle = 'rgba(150,220,235,.20)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(190,240,250,.8)'; ctx.lineWidth = 3; ctx.stroke();
  for (const k of [-0.55, 0, 0.55]) {
    ctx.beginPath();
    ctx.ellipse(566, 424, Math.abs(k) * 80 + 8, 52, 0, Math.PI, Math.PI * 2);
    ctx.strokeStyle = 'rgba(190,240,250,.45)'; ctx.lineWidth = 2; ctx.stroke();
  }
  rr(ctx, 512, 420, 108, 10, 4, '#5a7089');
  // little green rows always present
  for (let i = 0; i < 5; i++) {
    const x = 532 + i * 17;
    line(ctx, x, 420, x, 406, '#3fa065', 3.5);
    ell(ctx, x - 5, 404, 6, 3.6, '#57c978', -0.6);
    ell(ctx, x + 5, 402, 6, 3.6, '#46b06e', 0.6);
  }
  if (mut('plant')) {
    line(ctx, 566, 420, 566, 382, '#8a4fd8', 6);
    for (const [ox, oy, r, c] of [[0, -46, 15, '#c86be8'], [-18, -32, 11, '#e58ad8'], [18, -32, 11, '#a86be8'],
      [-9, -56, 9, '#f2a8e8'], [11, -54, 9, '#d88af2']]) {
      ell(ctx, 566 + ox, 420 + oy, r, r * 0.62, c, ox * 0.02);
      circ(ctx, 566 + ox, 420 + oy, 3, '#ffe98a');
    }
    glow(ctx, 566, 386, 44, 'rgba(220,130,255,.35)');
  }
  // Floating tools and crates drifting nearby
  const drift = Math.sin(t * 0.7) * 4;
  ctx.save(); ctx.translate(300, 104 + drift); ctx.rotate(0.6 + Math.sin(t * 0.5) * 0.15);
  rr(ctx, -4, -20, 8, 34, 3, '#c8d2dc');
  circ(ctx, 0, -24, 9, '#c8d2dc'); circ(ctx, 3, -27, 5.5, '#0b1836');
  ctx.restore();
  rr(ctx, 352, 78 + drift, 30, 24, 4, '#8a6a9e');
  ctx.strokeStyle = 'rgba(40,25,60,.6)'; ctx.lineWidth = 2;
  ctx.strokeRect(356, 82 + drift, 22, 16);
  txt(ctx, 'LAB', 367, 91 + drift, 10, '#e8dcf5');
  circ(ctx, 430, 92 - drift, 10, '#e8873a');
  circ(ctx, 430, 92 - drift, 10, 'rgba(0,0,0,0)');
  ctx.strokeStyle = '#f4f0e6'; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.arc(430, 92 - drift, 10, 0.4, 1.5); ctx.stroke();
  ctx.beginPath(); ctx.arc(430, 92 - drift, 10, 3.5, 4.6); ctx.stroke();
}
