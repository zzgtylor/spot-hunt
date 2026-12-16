// Scene 4 — Sunken Wreck （深海沉船）: abyssal teal, god rays, glowing treasure.
// Mutation ids: turtle, jellyfish, lantern, hull, compass, starfish, octopus.
import { W, H, rng, grad, rr, circ, ell, poly, line, txt, glow } from '../engine/helpers.js';

function fish(ctx, x, y, s, color, flip, t, phase) {
  const wag = Math.sin(t * 7 + phase) * 0.35;
  ell(ctx, x, y, 15 * s, 8 * s, color);
  poly(ctx, [[x - flip * 13 * s, y],
    [x - flip * 24 * s, y - 9 * s + wag * 8 * s],
    [x - flip * 24 * s, y + 9 * s + wag * 8 * s]], color);
  poly(ctx, [[x - flip * 2 * s, y - 7 * s], [x + flip * 5 * s, y - 14 * s], [x + flip * 8 * s, y - 6 * s]], color);
  circ(ctx, x + flip * 9 * s, y - 2 * s, 2.2 * s, '#0c2436');
  circ(ctx, x + flip * 9.8 * s, y - 2.8 * s, 0.9 * s, '#ffffff');
  ctx.strokeStyle = 'rgba(255,255,255,.45)'; ctx.lineWidth = 2 * s;
  ctx.beginPath(); ctx.arc(x + flip * 4 * s, y, 6.5 * s, -1.1, 1.1, flip < 0); ctx.stroke();
}

function jellyfish(ctx, x, y, s, color, t, phase) {
  const pulse = 1 + Math.sin(t * 2.2 + phase) * 0.08;
  glow(ctx, x, y, 46 * s, 'rgba(240,160,230,.22)');
  ctx.beginPath();
  ctx.ellipse(x, y, 24 * s * pulse, 19 * s, 0, Math.PI, 0);
  ctx.quadraticCurveTo(x + 12 * s, y + 7 * s, x, y + 4 * s);
  ctx.quadraticCurveTo(x - 12 * s, y + 7 * s, x - 24 * s * pulse, y);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ell(ctx, x - 8 * s, y - 10 * s, 8 * s, 5 * s, 'rgba(255,255,255,.55)', -0.5);
  circ(ctx, x + 6 * s, y - 6 * s, 3.4 * s, 'rgba(255,255,255,.4)');
  ctx.strokeStyle = color; ctx.lineWidth = 3 * s; ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const ox = (i - 2.5) * 8 * s;
    ctx.beginPath();
    ctx.moveTo(x + ox, y + 4 * s);
    ctx.quadraticCurveTo(x + ox + Math.sin(t * 2.6 + phase + i) * 7 * s, y + 26 * s,
      x + ox + Math.cos(t * 2.2 + phase + i * 1.3) * 9 * s, y + 48 * s);
    ctx.stroke();
  }
}

function coral(ctx, x, y, s, color, seed) {
  const rand = rng(seed);
  ctx.strokeStyle = color; ctx.lineCap = 'round';
  const branch = (bx, by, angle, len, width, depth) => {
    if (depth === 0 || len < 4) { circ(ctx, bx, by, width * 0.75, color); return; }
    const ex = bx + Math.cos(angle) * len, ey = by + Math.sin(angle) * len;
    ctx.lineWidth = width;
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(ex, ey); ctx.stroke();
    branch(ex, ey, angle - 0.42 - rand() * 0.3, len * 0.72, width * 0.72, depth - 1);
    branch(ex, ey, angle + 0.42 + rand() * 0.3, len * 0.72, width * 0.72, depth - 1);
    if (rand() > 0.55) branch(ex, ey, angle + (rand() - 0.5) * 0.3, len * 0.8, width * 0.8, depth - 1);
  };
  branch(x, y, -Math.PI / 2, s, s * 0.2, 4);
}

function seaweed(ctx, x, y, h, color, t, phase) {
  ctx.strokeStyle = color; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    ctx.lineWidth = 6 - i * 1.4;
    ctx.beginPath();
    ctx.moveTo(x + (i - 1) * 9, y);
    ctx.bezierCurveTo(x + (i - 1) * 9 + Math.sin(t * 1.3 + phase + i) * 12, y - h * 0.4,
      x + (i - 1) * 9 - Math.sin(t * 1.1 + phase + i) * 14, y - h * 0.75,
      x + (i - 1) * 9 + Math.sin(t * 1.5 + phase + i * 2) * 16, y - h);
    ctx.stroke();
  }
}

export function drawWreck(ctx, t, mut) {
  // Water column, god rays, distant silhouettes
  ctx.fillStyle = grad(ctx, 0, 0, 0, H, [[0, '#14607e'], [0.45, '#0d4468'], [0.8, '#082e4e'], [1, '#062238']]);
  ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 6; i++) {
    const x = 40 + i * 108 + Math.sin(t * 0.3 + i * 1.4) * 12;
    poly(ctx, [[x, -10], [x + 34, -10], [x + 96, 400], [x + 30, 400]],
      `rgba(170,235,245,${0.055 + (i % 3) * 0.02})`);
  }
  glow(ctx, 320, 30, 300, 'rgba(150,230,240,.20)');
  // far rock spires + submarine silhouette
  ctx.fillStyle = 'rgba(8,42,66,.85)';
  poly(ctx, [[0, 480], [0, 300], [46, 220], [92, 330], [120, 480]], 'rgba(8,42,66,.85)');
  poly(ctx, [[640, 480], [640, 270], [592, 200], [548, 320], [524, 480]], 'rgba(8,42,66,.85)');
  const subX = 470 + Math.sin(t * 0.16) * 26;
  ctx.fillStyle = 'rgba(6,32,52,.75)';
  ell(ctx, subX, 66, 58, 13, 'rgba(6,32,52,.75)');
  rr(ctx, subX - 12, 44, 26, 14, 5, 'rgba(6,32,52,.75)');
  poly(ctx, [[subX - 56, 66], [subX - 74, 52], [subX - 74, 80]], 'rgba(6,32,52,.75)');
  for (let i = 0; i < 5; i++) circ(ctx, subX - 34 + i * 17, 66, 3.2, 'rgba(255,226,160,.8)');
  // plankton sparkle
  const plank = rng(2024);
  for (let i = 0; i < 110; i++) {
    const x = (plank() * W + t * (3 + plank() * 6)) % W;
    const y = (plank() * H + Math.sin(t + i) * 4 + H) % H;
    circ(ctx, x, y, plank() * 1.8 + 0.5, `rgba(200,245,250,${0.18 + plank() * 0.4})`);
  }

  // Turtle (mutation: grows)
  const ts = mut('turtle') ? 1.45 : 1.0;
  const tx = 128 + Math.sin(t * 0.5) * 9, ty = 132 + Math.cos(t * 0.7) * 6;
  ctx.save();
  ctx.translate(tx, ty);
  ctx.scale(ts, ts);
  const paddle = Math.sin(t * 2.4) * 0.4;
  ell(ctx, -26, 16, 17, 8, '#3f8a6e', 0.7 + paddle);
  ell(ctx, 30, 18, 16, 7.5, '#35755e', 0.5 - paddle);
  ell(ctx, -24, -18, 15, 7, '#35755e', -0.7 - paddle);
  ell(ctx, 0, 0, 42, 29, '#2e6b52');
  ell(ctx, 0, -3, 36, 24, '#3f8a6e');
  for (const [ox, oy, r] of [[0, -4, 13], [-19, 4, 10], [19, 4, 10], [-10, -15, 9], [12, -14, 9], [0, 13, 10]]) {
    poly(ctx, [[ox - r, oy], [ox - r * 0.5, oy - r * 0.85], [ox + r * 0.5, oy - r * 0.85],
      [ox + r, oy], [ox + r * 0.5, oy + r * 0.85], [ox - r * 0.5, oy + r * 0.85]], 'rgba(24,74,56,.55)');
  }
  circ(ctx, 48, -6, 12, '#4c9a7a');
  circ(ctx, 53, -9, 2.6, '#0c2436');
  circ(ctx, 54, -10, 1, '#ffffff');
  ctx.strokeStyle = '#2e6b52'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(52, -2, 5, 0.3, 1.6); ctx.stroke();
  ell(ctx, 34, 22, 16, 7.5, '#3f8a6e', 0.45 + paddle);
  ctx.restore();

  // Jellyfish pair; the right one is the mutation (appears)
  jellyfish(ctx, 238, 92 + Math.sin(t * 0.8) * 7, 0.85, 'rgba(120,200,245,.75)', t, 1.2);
  if (mut('jellyfish')) jellyfish(ctx, 478, 118 + Math.cos(t * 0.7) * 7, 1.05, 'rgba(245,150,225,.8)', t, 3.4);
  jellyfish(ctx, 586, 210 + Math.sin(t * 0.6 + 2) * 8, 0.62, 'rgba(160,240,220,.7)', t, 5.1);

  // Fish schools
  const school = rng(64);
  for (let i = 0; i < 13; i++) {
    const fx = 60 + school() * 180 + Math.sin(t * 0.9 + i) * 7;
    const fy = 216 + school() * 64 + Math.cos(t * 1.2 + i * 1.7) * 4;
    fish(ctx, fx, fy, 0.62 + school() * 0.3, ['#f2a33c', '#f7c74f', '#e8873a'][i % 3], 1, t, i * 1.3);
  }
  for (let i = 0; i < 9; i++) {
    const fx = 448 + school() * 150 + Math.cos(t * 0.8 + i) * 6;
    const fy = 286 + school() * 52;
    fish(ctx, fx, fy, 0.55 + school() * 0.28, ['#57b6e6', '#7fd4f2', '#4a9fd8'][i % 3], -1, t, i * 2.1);
  }
  fish(ctx, 356, 148 + Math.sin(t * 1.4) * 5, 1.15, '#e5639e', 1, t, 0.7);
  fish(ctx, 84, 330 + Math.cos(t * 1.1) * 5, 1.3, '#9b5de5', 1, t, 2.9);

  // Seabed
  ctx.fillStyle = grad(ctx, 0, 396, 0, H, [[0, '#c9b183'], [1, '#8a744e']]);
  ctx.beginPath();
  ctx.moveTo(0, 424);
  ctx.quadraticCurveTo(160, 398, 330, 416);
  ctx.quadraticCurveTo(500, 432, 640, 408);
  ctx.lineTo(640, 480); ctx.lineTo(0, 480);
  ctx.closePath(); ctx.fill();
  const sand = rng(9);
  for (let i = 0; i < 130; i++)
    ell(ctx, sand() * W, 414 + sand() * 62, 3 + sand() * 9, 1.6 + sand() * 2.4,
      sand() > 0.5 ? 'rgba(255,240,205,.35)' : 'rgba(110,88,55,.35)');
  for (const [x, y, rx] of [[70, 432, 44], [196, 452, 34], [470, 446, 48], [596, 428, 40]]) {
    ell(ctx, x, y, rx, rx * 0.42, '#5a6b74');
    ell(ctx, x - rx * 0.3, y - rx * 0.16, rx * 0.55, rx * 0.26, '#71828c');
    circ(ctx, x + rx * 0.34, y - rx * 0.1, 4, '#42525c');
  }
  // shells
  for (const [x, y, c] of [[150, 462, '#f2c9c0'], [262, 468, '#e8dcc4'], [428, 464, '#f2c9c0'], [548, 458, '#d8c9e8']]) {
    ctx.beginPath(); ctx.ellipse(x, y, 13, 10, 0, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = c; ctx.fill();
    ctx.strokeStyle = 'rgba(150,110,90,.6)'; ctx.lineWidth = 1.8;
    for (let i = -2; i <= 2; i++) line(ctx, x, y, x + i * 6, y - 9 + Math.abs(i) * 1.6, 'rgba(150,110,90,.55)', 1.8);
  }

  // The wreck: hull tilted on the sand
  ctx.save();
  ctx.translate(320, 348);
  ctx.rotate(-0.055);
  // hull planks
  poly(ctx, [[-196, -64], [188, -64], [150, 52], [60, 78], [-110, 78], [-178, 30]], '#6b4a34');
  poly(ctx, [[-196, -64], [188, -64], [180, -38], [-186, -38]], '#7d5840');
  for (let i = 0; i < 5; i++)
    line(ctx, -188 + i * 8, -36 + i * 24, 182 - i * 10, -36 + i * 24, 'rgba(46,30,18,.55)', 3.4);
  for (let i = 0; i < 11; i++)
    line(ctx, -176 + i * 36, -62, -168 + i * 33, 66 - Math.abs(i - 5) * 4, 'rgba(46,30,18,.35)', 2.6);
  const rivets = rng(4);
  for (let i = 0; i < 36; i++) circ(ctx, -180 + rivets() * 356, -56 + rivets() * 118, 2.2, 'rgba(30,20,12,.6)');
  // algae patches
  for (const [ox, oy, r] of [[-140, 30, 26], [-40, 56, 30], [90, 44, 24], [150, -6, 18], [-90, -20, 16]])
    ell(ctx, ox, oy, r, r * 0.5, 'rgba(63,150,110,.5)');
  // portholes with glow
  for (let i = 0; i < 5; i++) {
    const x = -140 + i * 66, y = -14;
    circ(ctx, x, y, 15, '#3a2c1e');
    circ(ctx, x, y, 11.5, '#c9a24d');
    circ(ctx, x, y, 8.5, i === 2 ? '#ffe9a8' : '#173a4e');
    if (i === 2) glow(ctx, x, y, 34, 'rgba(255,225,150,.35)');
    ell(ctx, x - 3, y - 3.5, 3.4, 2.2, 'rgba(255,255,255,.6)', -0.6);
  }
  // hull name (mutation: registry number changes)
  rr(ctx, -58, 18, 116, 30, 6, 'rgba(38,26,16,.85)');
  txt(ctx, mut('hull') ? 'SS-9 · 1897' : 'SS-7 · 1897', 0, 34, 19, '#e8cf9a');
  // broken bow + figurehead
  poly(ctx, [[188, -64], [238, -96], [206, -30], [180, -38]], '#7d5840');
  circ(ctx, 222, -88, 11, '#c9a24d');
  poly(ctx, [[214, -96], [196, -116], [226, -104]], '#a8843c');
  // stern castle
  rr(ctx, -206, -118, 76, 58, 5, '#7d5840');
  poly(ctx, [[-212, -118], [-168, -142], [-124, -118]], '#5a3f2a');
  for (let i = 0; i < 3; i++) {
    rr(ctx, -196 + i * 24, -106, 15, 20, 3, '#ffe2a0');
    ctx.strokeStyle = '#3a2c1e'; ctx.lineWidth = 2.6;
    ctx.strokeRect(-196 + i * 24, -106, 15, 20);
  }
  rr(ctx, -206, -72, 76, 9, 3, '#c9a24d');
  // masts, tattered sails, rigging
  line(ctx, -30, -60, -44, -238, '#4a3421', 9);
  line(ctx, 104, -60, 118, -196, '#4a3421', 7);
  line(ctx, -44, -238, -196, -128, 'rgba(220,230,235,.5)', 2);
  line(ctx, -44, -238, 118, -196, 'rgba(220,230,235,.5)', 2);
  line(ctx, 118, -196, 226, -96, 'rgba(220,230,235,.5)', 2);
  line(ctx, -44, -238, 60, -64, 'rgba(220,230,235,.35)', 1.8);
  // crow's nest
  poly(ctx, [[-62, -216], [-26, -216], [-32, -194], [-56, -194]], '#5a3f2a');
  rr(ctx, -64, -222, 40, 8, 3, '#6b4a34');
  // tattered sail with stripes
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(-112, -206);
  ctx.quadraticCurveTo(-44, -186 + Math.sin(t * 1.2) * 4, 24, -206);
  ctx.lineTo(10, -128);
  ctx.quadraticCurveTo(-16, -148, -30, -122);
  ctx.quadraticCurveTo(-52, -150, -70, -126);
  ctx.quadraticCurveTo(-92, -152, -104, -130);
  ctx.closePath();
  ctx.clip();
  ctx.fillStyle = '#e8dcc0';
  ctx.fillRect(-116, -212, 144, 96);
  for (let i = 0; i < 5; i++) ctx.fillRect(-116 + i * 29, -212, 14, 96),
    ctx.fillStyle = i % 2 ? '#b8452f' : '#e8dcc0';
  for (let i = 0; i < 5; i += 2) { ctx.fillStyle = '#b8452f'; ctx.fillRect(-116 + i * 29, -212, 14, 96); }
  ctx.fillStyle = 'rgba(90,110,90,.35)';
  ell(ctx, -70, -150, 30, 16, 'rgba(90,130,100,.35)');
  ell(ctx, -20, -186, 22, 12, 'rgba(90,130,100,.3)');
  ctx.restore();
  line(ctx, -116, -208, 28, -208, '#4a3421', 6);
  // second smaller sail remnant
  poly(ctx, [[76, -182], [158, -182], [146, -128], [122, -146], [104, -124], [86, -144]], 'rgba(232,220,192,.9)');
  line(ctx, 72, -184, 162, -184, '#4a3421', 5);
  // lantern on the main mast (mutation: vanishes)
  if (!mut('lantern')) {
    line(ctx, -44, -238, -44, -252, '#39424e', 3);
    glow(ctx, -44, -262, 42, 'rgba(255,205,110,.5)');
    rr(ctx, -56, -276, 24, 28, 5, '#39424e');
    rr(ctx, -52, -272, 16, 20, 3, '#ffd98a');
    poly(ctx, [[-58, -276], [-44, -288], [-30, -276]], '#2c343e');
    circ(ctx, -44, -262, 5, '#fff3c4');
  }
  // anchor + chain off the bow
  ctx.strokeStyle = 'rgba(60,70,78,.9)'; ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(196, -40);
  ctx.quadraticCurveTo(252, 6, 246, 66);
  ctx.stroke();
  for (let i = 0; i < 7; i++) {
    const cxp = 208 + i * 7, cyp = -22 + i * 13;
    ctx.beginPath(); ctx.ellipse(cxp, cyp, 5, 8, 0.5, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.strokeStyle = '#4a565e'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(246, 62); ctx.lineTo(246, 118); ctx.stroke();
  ctx.beginPath(); ctx.arc(246, 100, 30, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
  poly(ctx, [[218, 112], [204, 92], [228, 94]], '#4a565e');
  poly(ctx, [[274, 112], [288, 92], [264, 94]], '#4a565e');
  circ(ctx, 246, 56, 9, 'rgba(0,0,0,0)');
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(246, 56, 9, 0, Math.PI * 2); ctx.stroke();
  line(ctx, 222, 76, 270, 76, '#4a565e', 7);
  ctx.restore();

  // Treasure chest spilling coins, front-left of the hull
  glow(ctx, 238, 428, 76, 'rgba(255,210,110,.35)');
  rr(ctx, 196, 420, 84, 44, 7, '#6b4226');
  for (let i = 0; i < 3; i++) line(ctx, 198, 434 + i * 13, 278, 434 + i * 13, 'rgba(40,24,10,.55)', 3);
  ctx.save();
  ctx.translate(198, 422);
  ctx.rotate(-0.62);
  rr(ctx, 0, -26, 84, 28, 12, '#7d4f2c');
  rr(ctx, 36, -26, 12, 28, 3, '#c9a24d');
  ctx.restore();
  rr(ctx, 232, 420, 13, 44, 3, '#c9a24d');
  rr(ctx, 230, 436, 17, 18, 4, '#e8c46a');
  circ(ctx, 238.5, 443, 4, '#6b4a16');
  const coins = rng(12);
  for (let i = 0; i < 34; i++) {
    const x = 200 + coins() * 82, y = 408 + coins() * 20 - Math.abs(x - 240) * 0.22;
    circ(ctx, x, y, 5.5, '#f2c14e');
    circ(ctx, x - 1.6, y - 1.6, 2, '#ffe9a8');
  }
  for (const [x, y, c] of [[216, 404, '#e5639e'], [244, 398, '#57e6c9'], [264, 406, '#9b5de5']]) {
    poly(ctx, [[x, y - 9], [x + 7, y], [x, y + 9], [x - 7, y]], c);
    poly(ctx, [[x, y - 9], [x + 7, y], [x, y]], 'rgba(255,255,255,.55)');
  }
  for (let i = 0; i < 16; i++)
    circ(ctx, 176 + coins() * 130, 458 + coins() * 14, 4.6, '#e8b34b');
  // barrels and crates around the wreck
  for (const [x, y, rot] of [[120, 428, 0], [156, 440, 0.2], [452, 430, -0.15]]) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    rr(ctx, -17, -24, 34, 48, 9, '#7a5230');
    line(ctx, -17, -10, 17, -10, '#4a2f18', 4);
    line(ctx, -17, 10, 17, 10, '#4a2f18', 4);
    ell(ctx, 0, -24, 17, 5.5, '#96683e');
    ctx.restore();
  }
  rr(ctx, 96, 386, 40, 36, 4, '#8a6242');
  ctx.strokeStyle = 'rgba(50,32,14,.6)'; ctx.lineWidth = 2.6;
  ctx.strokeRect(100, 390, 32, 28);
  line(ctx, 100, 390, 132, 418, 'rgba(50,32,14,.5)', 2.6);

  // Compass rose on a rock (mutation: needle rotates)
  const compX = 556, compY = 330;
  ell(ctx, compX, compY + 34, 40, 16, '#54666f');
  circ(ctx, compX, compY, 30, '#31445c');
  circ(ctx, compX, compY, 26, '#e8dcc0');
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4, long = i % 2 === 0;
    poly(ctx, [[compX + Math.cos(a) * (long ? 24 : 16), compY + Math.sin(a) * (long ? 24 : 16)],
      [compX + Math.cos(a + 0.32) * 7, compY + Math.sin(a + 0.32) * 7],
      [compX + Math.cos(a - 0.32) * 7, compY + Math.sin(a - 0.32) * 7]],
      i % 2 ? '#8a9aa8' : '#b8452f');
  }
  const needle = mut('compass') ? Math.PI * 0.75 : -Math.PI / 2;
  poly(ctx, [[compX + Math.cos(needle) * 21, compY + Math.sin(needle) * 21],
    [compX + Math.cos(needle + 2.5) * 6, compY + Math.sin(needle + 2.5) * 6],
    [compX + Math.cos(needle - 2.5) * 6, compY + Math.sin(needle - 2.5) * 6]], '#22364e');
  circ(ctx, compX, compY, 4.5, '#c9a24d');
  txt(ctx, 'N', compX, compY - 37, 13, '#e8dcc0');

  // Octopus (mutation: colour) guarding the right side
  const octo = mut('octopus') ? '#2ea8a0' : '#9b5de5';
  const ox = 512, oy = 414;
  for (let i = 0; i < 6; i++) {
    const a = Math.PI * (0.08 + i * 0.17);
    const ex = ox + Math.cos(a) * 44, ey = oy + 30 + Math.sin(t * 2.4 + i * 1.4) * 4;
    ctx.strokeStyle = octo; ctx.lineWidth = 11; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(ox + Math.cos(a) * 16, oy + 16);
    ctx.quadraticCurveTo(ox + Math.cos(a) * 38, oy + 34, ex, ey);
    ctx.stroke();
    circ(ctx, ex, ey, 5.5, octo);
    circ(ctx, (ox + ex) / 2, oy + 32, 3, 'rgba(255,255,255,.5)');
  }
  ell(ctx, ox, oy - 8, 31, 34, octo);
  ell(ctx, ox - 10, oy - 26, 12, 9, 'rgba(255,255,255,.35)', -0.5);
  for (const [px, py] of [[-16, -34], [8, -40], [20, -22], [-24, -14]])
    circ(ctx, ox + px, oy + py, 4.2, 'rgba(255,255,255,.4)');
  circ(ctx, ox - 11, oy - 8, 7.5, '#ffffff');
  circ(ctx, ox + 11, oy - 8, 7.5, '#ffffff');
  circ(ctx, ox - 10, oy - 7, 3.8, '#1c2430');
  circ(ctx, ox + 12, oy - 7, 3.8, '#1c2430');
  circ(ctx, ox - 11.5, oy - 9, 1.4, '#ffffff');
  circ(ctx, ox + 10.5, oy - 9, 1.4, '#ffffff');
  ell(ctx, ox - 20, oy + 4, 6, 3.6, 'rgba(245,150,190,.65)');
  ell(ctx, ox + 20, oy + 4, 6, 3.6, 'rgba(245,150,190,.65)');
  ctx.strokeStyle = 'rgba(30,20,50,.7)'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.arc(ox, oy + 2, 7, 0.3, Math.PI - 0.3); ctx.stroke();

  // Starfish (mutation: vanishes), clam with pearl, corals, seaweed
  if (!mut('starfish')) {
    const sx2 = 104, sy2 = 452;
    ctx.fillStyle = '#f28a4a';
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5;
      const r = i % 2 === 0 ? 24 : 10.5;
      const x = sx2 + Math.cos(a) * r, y = sy2 + Math.sin(a) * r * 0.88;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath(); ctx.fill();
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + i * Math.PI * 2 / 5;
      circ(ctx, sx2 + Math.cos(a) * 13, sy2 + Math.sin(a) * 11, 2.6, '#ffd9a8');
    }
    circ(ctx, sx2, sy2, 3.4, '#ffd9a8');
  }
  // clam
  ell(ctx, 336, 458, 30, 10, 'rgba(60,45,30,.35)');
  ctx.beginPath(); ctx.ellipse(336, 456, 30, 15, 0, 0, Math.PI); ctx.closePath();
  ctx.fillStyle = '#b08ac9'; ctx.fill();
  ctx.save();
  ctx.translate(310, 452);
  ctx.rotate(-0.5);
  ctx.beginPath(); ctx.ellipse(26, 0, 30, 15, 0, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = '#c9a3dd'; ctx.fill();
  ctx.restore();
  glow(ctx, 336, 446, 30, 'rgba(255,240,250,.5)');
  circ(ctx, 336, 446, 10, '#fdf6ee');
  ell(ctx, 332, 442, 3.6, 2.6, 'rgba(255,255,255,.95)', -0.6);
  coral(ctx, 52, 448, 30, '#f27d9d', 5);
  coral(ctx, 606, 452, 34, '#f28a4a', 8);
  coral(ctx, 416, 462, 22, '#e5639e', 13);
  coral(ctx, 180, 466, 18, '#f2a65a', 21);
  // anemones
  for (const [x, y, c] of [[84, 416, '#57e6c9'], [584, 402, '#f27dd8'], [386, 440, '#7fd4f2']]) {
    for (let i = 0; i < 9; i++) {
      const a = -Math.PI / 2 + (i - 4) * 0.3;
      line(ctx, x, y, x + Math.cos(a) * 15, y + Math.sin(a) * 15 + Math.sin(t * 2 + i) * 2, c, 3.6);
      circ(ctx, x + Math.cos(a) * 15, y + Math.sin(a) * 15 + Math.sin(t * 2 + i) * 2, 3, c);
    }
    ell(ctx, x, y + 3, 12, 6, c);
  }
  seaweed(ctx, 36, 470, 118, '#2e8a6e', t, 0.4);
  seaweed(ctx, 618, 472, 132, '#35755e', t, 2.2);
  seaweed(ctx, 286, 472, 74, '#3f9a7a', t, 4.1);
  seaweed(ctx, 468, 470, 88, '#2e8a6e', t, 5.6);

  // Rising bubbles
  const bubbles = rng(777);
  for (let i = 0; i < 42; i++) {
    const bx = bubbles() * W;
    const speed = 26 + bubbles() * 40;
    const by = H - ((bubbles() * H + t * speed) % (H + 30));
    const r = 2 + bubbles() * 5.5;
    ctx.strokeStyle = 'rgba(210,245,250,.65)';
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(bx + Math.sin(t * 2 + i * 2.3) * 4, by, r, 0, Math.PI * 2); ctx.stroke();
    circ(ctx, bx - r * 0.35, by - r * 0.35, r * 0.26, 'rgba(255,255,255,.8)');
  }
}
