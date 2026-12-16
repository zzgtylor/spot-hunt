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

  density(ctx, t);
}

// Extra density layer (identical on both panels, kept clear of the 7 diffs):
// whale, manta, diver, more sea life, crystals, caustics and marine snow.
function density(ctx, t) {
  // surface shimmer + extra god-ray fans
  for (let i = 0; i < 9; i++) {
    const x = i * 76 + Math.sin(t * 1.1 + i * 2) * 9;
    ell(ctx, x, 8 + (i % 3) * 5, 34, 5.5, 'rgba(210,250,252,.34)');
  }
  for (let i = 0; i < 4; i++) {
    const x = 90 + i * 150 + Math.sin(t * 0.35 + i * 1.8) * 10;
    poly(ctx, [[x, -8], [x + 20, -8], [x + 74, 360], [x + 34, 360]], 'rgba(190,245,250,.05)');
  }
  // distant ship silhouette + tiny fish school, top left
  ctx.fillStyle = 'rgba(7,38,60,.7)';
  poly(ctx, [[22, 66], [104, 66], [92, 80], [34, 80]], 'rgba(7,38,60,.7)');
  line(ctx, 48, 66, 48, 30, 'rgba(7,38,60,.7)', 4);
  line(ctx, 78, 66, 78, 38, 'rgba(7,38,60,.7)', 3.4);
  poly(ctx, [[50, 32], [50, 58], [70, 58]], 'rgba(7,38,60,.55)');
  poly(ctx, [[80, 40], [80, 60], [94, 60]], 'rgba(7,38,60,.55)');
  for (let i = 0; i < 8; i++) {
    const x = 150 + (i % 4) * 26 + Math.sin(t * 0.9 + i) * 5;
    const y = 34 + Math.floor(i / 4) * 17 + Math.cos(t * 1.2 + i * 1.6) * 3;
    ell(ctx, x, y, 8, 3.6, 'rgba(10,50,78,.75)');
    poly(ctx, [[x - 7, y], [x - 13, y - 4.6], [x - 13, y + 4.6]], 'rgba(10,50,78,.75)');
  }
  // whale + calf silhouette, top right
  const wx = 566 + Math.sin(t * 0.22) * 12, wy = 46 + Math.cos(t * 0.4) * 4;
  ell(ctx, wx, wy, 52, 15, 'rgba(8,44,72,.8)');
  poly(ctx, [[wx - 48, wy], [wx - 72, wy - 15], [wx - 68, wy + 3], [wx - 72, wy + 17]],
    'rgba(8,44,72,.8)');
  poly(ctx, [[wx + 6, wy + 12], [wx + 24, wy + 26], [wx + 28, wy + 10]], 'rgba(8,44,72,.8)');
  circ(ctx, wx + 38, wy - 3, 2.4, 'rgba(210,240,250,.85)');
  for (let i = 0; i < 3; i++)
    circ(ctx, wx + 30 + i * 4, wy - 18 - i * 8 - ((t * 14 + i * 9) % 16), 2.4 + i,
      'rgba(200,240,250,.5)');
  ell(ctx, wx - 66, wy + 38, 26, 8, 'rgba(8,44,72,.65)');
  poly(ctx, [[wx - 90, wy + 38], [wx - 103, wy + 30], [wx - 101, wy + 46]], 'rgba(8,44,72,.65)');
  // manta ray gliding top-centre
  const mx = 372 + Math.sin(t * 0.35) * 16, my = 56 + Math.cos(t * 0.55) * 5;
  const flap = Math.sin(t * 2.6) * 9;
  poly(ctx, [[mx - 52, my + flap], [mx - 14, my - 11], [mx + 16, my - 11], [mx + 54, my + flap],
    [mx + 18, my + 9], [mx - 16, my + 9]], 'rgba(24,70,104,.88)');
  ell(ctx, mx, my, 17, 8.5, 'rgba(36,96,138,.9)');
  circ(ctx, mx - 7, my + 3, 2.2, 'rgba(230,250,255,.8)');
  circ(ctx, mx + 7, my + 3, 2.2, 'rgba(230,250,255,.8)');
  ctx.strokeStyle = 'rgba(24,70,104,.85)'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(mx, my + 8);
  ctx.quadraticCurveTo(mx - 8, my + 34, mx + 6, my + 56); ctx.stroke();

  // diver with flashlight beam, left-mid water
  const dvx = 92 + Math.sin(t * 0.6) * 6, dvy = 252 + Math.cos(t * 0.85) * 6;
  poly(ctx, [[dvx + 34, dvy + 8], [dvx + 132, dvy + 44], [dvx + 126, dvy + 74], [dvx + 32, dvy + 18]],
    'rgba(255,238,170,.16)');
  glow(ctx, dvx + 118, dvy + 58, 42, 'rgba(255,238,170,.18)');
  const kick = Math.sin(t * 4.6) * 7;
  ctx.strokeStyle = '#22364e'; ctx.lineCap = 'round'; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(dvx - 16, dvy + 6);
  ctx.quadraticCurveTo(dvx - 38, dvy + 12 + kick * 0.5, dvx - 56, dvy + 6 + kick); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(dvx - 14, dvy + 13);
  ctx.quadraticCurveTo(dvx - 34, dvy + 24 - kick * 0.5, dvx - 52, dvy + 26 - kick); ctx.stroke();
  poly(ctx, [[dvx - 56, dvy + 6 + kick], [dvx - 76, dvy + 1 + kick], [dvx - 74, dvy + 13 + kick]], '#f2c14e');
  poly(ctx, [[dvx - 52, dvy + 26 - kick], [dvx - 72, dvy + 24 - kick], [dvx - 68, dvy + 35 - kick]], '#e8b34b');
  ell(ctx, dvx, dvy + 4, 27, 13.5, '#2e4a6e', -0.16);
  ell(ctx, dvx - 2, dvy - 8, 19, 7.5, '#c8d2dc', -0.16);
  rr(ctx, dvx - 16, dvy - 15, 30, 7, 3.4, '#e8873a');
  circ(ctx, dvx + 27, dvy - 4, 11, '#f0c8a0');
  ell(ctx, dvx + 30, dvy - 6, 9.5, 6.4, '#173a5e');
  ell(ctx, dvx + 27, dvy - 8.4, 4, 2.6, 'rgba(160,230,255,.85)', -0.4);
  line(ctx, dvx + 18, dvy - 12, dvx + 38, dvy - 11, '#22364e', 3.4);
  circ(ctx, dvx + 22, dvy + 5, 4.6, '#39424e');
  ctx.strokeStyle = '#2e4a6e'; ctx.lineWidth = 8.6;
  ctx.beginPath(); ctx.moveTo(dvx + 14, dvy + 10);
  ctx.quadraticCurveTo(dvx + 27, dvy + 17, dvx + 36, dvy + 13); ctx.stroke();
  rr(ctx, dvx + 33, dvy + 8, 11, 8, 2.6, '#39424e');
  circ(ctx, dvx + 44, dvy + 12, 3.6, '#fff3c4');
  glow(ctx, dvx + 46, dvy + 12, 18, 'rgba(255,240,180,.45)');
  for (let i = 0; i < 5; i++) {
    const ph = (t * 0.5 + i / 5) % 1;
    ctx.strokeStyle = `rgba(215,245,250,${0.75 * (1 - ph)})`; ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(dvx + 30 + Math.sin(ph * 9 + i) * 5, dvy - 14 - ph * 58, 2.4 + ph * 4.4, 0, Math.PI * 2);
    ctx.stroke();
  }

  // pufferfish, angelfish, squid, seahorses
  const pfx = 420 + Math.sin(t * 0.8) * 7, pfy = 188 + Math.cos(t * 1.05) * 6;
  for (let i = 0; i < 14; i++) {
    const a = i / 14 * Math.PI * 2;
    line(ctx, pfx + Math.cos(a) * 17, pfy + Math.sin(a) * 15,
      pfx + Math.cos(a) * 24, pfy + Math.sin(a) * 21, '#e8c46a', 2.6);
  }
  ell(ctx, pfx, pfy, 20, 17, '#f2d488');
  ell(ctx, pfx + 4, pfy + 6, 13, 9, '#f9e8b8');
  for (const [ox, oy] of [[-9, -7], [3, -11], [-13, 3], [9, -3]])
    circ(ctx, pfx + ox, pfy + oy, 2.8, 'rgba(170,125,50,.7)');
  circ(ctx, pfx + 12, pfy - 4, 3.4, '#0c2436');
  circ(ctx, pfx + 13.2, pfy - 5.2, 1.2, '#ffffff');
  ell(ctx, pfx + 18, pfy + 3, 3.4, 2.6, '#e8873a');
  ell(ctx, pfx - 19, pfy + 2, 6.4, 9, '#e8b34b', 0.5 + Math.sin(t * 8) * 0.3);
  for (const [afx, afy, c1, c2, ph] of [[392, 244, '#57b6e6', '#f2c14e', 0],
    [428, 268, '#f2c14e', '#31445c', 2.4]]) {
    const x = afx + Math.sin(t * 0.95 + ph) * 8, y = afy + Math.cos(t * 1.3 + ph) * 5;
    poly(ctx, [[x - 16, y - 17], [x + 13, y - 6], [x + 15, y + 8], [x - 12, y + 19], [x - 19, y]], c1);
    poly(ctx, [[x - 4, y - 13], [x + 3, y - 10], [x + 4, y + 12], [x - 3, y + 15]], c2);
    poly(ctx, [[x - 17, y - 3], [x - 28, y - 11], [x - 27, y + 9]], c1);
    line(ctx, x - 8, y + 16, x - 15, y + 30, c2, 2.4);
    circ(ctx, x + 9, y - 3, 2.6, '#0c2436');
  }
  const sqx = 542 + Math.sin(t * 0.7) * 6, sqy = 196 + Math.cos(t * 0.95) * 7;
  poly(ctx, [[sqx, sqy - 30], [sqx + 15, sqy - 2], [sqx + 11, sqy + 14], [sqx - 11, sqy + 14],
    [sqx - 15, sqy - 2]], 'rgba(201,163,221,.92)');
  poly(ctx, [[sqx, sqy - 30], [sqx + 15, sqy - 2], [sqx, sqy + 2]], 'rgba(232,210,248,.8)');
  for (const [ox, oy] of [[-6, -14], [5, -8], [-2, 2]])
    circ(ctx, sqx + ox, sqy + oy, 2.6, 'rgba(140,90,190,.65)');
  circ(ctx, sqx - 6.4, sqy + 8, 3.6, '#ffffff');
  circ(ctx, sqx + 6.4, sqy + 8, 3.6, '#ffffff');
  circ(ctx, sqx - 6.4, sqy + 8.6, 1.9, '#241a38');
  circ(ctx, sqx + 6.4, sqy + 8.6, 1.9, '#241a38');
  ctx.strokeStyle = 'rgba(201,163,221,.92)'; ctx.lineWidth = 3.6; ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const ox = (i - 2.5) * 4.4;
    ctx.beginPath(); ctx.moveTo(sqx + ox, sqy + 14);
    ctx.quadraticCurveTo(sqx + ox + Math.sin(t * 3 + i * 1.4) * 6, sqy + 30,
      sqx + ox + Math.cos(t * 2.6 + i) * 8, sqy + 44);
    ctx.stroke();
  }
  for (const [shx, shy, c, ph] of [[452, 266, '#f2c14e', 0], [176, 332, '#f27dd8', 2.6]]) {
    const x = shx + Math.sin(t * 1.1 + ph) * 5, y = shy + Math.cos(t * 1.4 + ph) * 6;
    ctx.strokeStyle = c; ctx.lineCap = 'round'; ctx.lineWidth = 7.5;
    ctx.beginPath(); ctx.moveTo(x + 3, y - 16);
    ctx.quadraticCurveTo(x - 9, y - 2, x - 3, y + 12);
    ctx.quadraticCurveTo(x + 2, y + 22, x + 11, y + 18);
    ctx.stroke();
    ell(ctx, x - 2, y + 2, 8.5, 11, c, 0.25);
    circ(ctx, x + 5, y - 19, 6.4, c);
    poly(ctx, [[x + 10, y - 21], [x + 20, y - 18], [x + 10, y - 15]], c);
    poly(ctx, [[x + 1, y - 24], [x - 3, y - 32], [x + 6, y - 26]], c);
    circ(ctx, x + 6.6, y - 20.4, 1.7, '#241a38');
    ell(ctx, x - 11, y - 4, 7.5, 4.4, 'rgba(255,255,255,.55)', -0.7 + Math.sin(t * 9 + ph) * 0.35);
    for (let i = 0; i < 3; i++)
      line(ctx, x - 8, y - 6 + i * 8, x + 4, y - 8 + i * 8, 'rgba(120,70,20,.4)', 2);
  }
  // fan coral, left-mid
  ctx.strokeStyle = 'rgba(201,120,220,.75)'; ctx.lineWidth = 2.2;
  for (let i = 0; i < 11; i++) {
    const a = -Math.PI / 2 + (i - 5) * 0.17;
    line(ctx, 84, 332, 84 + Math.cos(a) * 44, 332 + Math.sin(a) * 44, 'rgba(201,120,220,.75)', 2.2);
  }
  for (const r of [16, 28, 40]) {
    ctx.beginPath(); ctx.arc(84, 332, r, Math.PI * 1.18, Math.PI * 1.82); ctx.stroke();
  }
  ell(ctx, 84, 334, 13, 6, '#8a5aa8');

  // ship wheel, cannonballs, crab, urchins, bottles, goblet, necklace
  const whx = 168, why = 376;
  ctx.strokeStyle = '#6b4a34'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(whx, why, 25, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4 + 0.3;
    line(ctx, whx, why, whx + Math.cos(a) * 33, why + Math.sin(a) * 33, '#7d5840', 4.4);
    circ(ctx, whx + Math.cos(a) * 34, why + Math.sin(a) * 34, 3.4, '#8a6242');
  }
  circ(ctx, whx, why, 7, '#c9a24d');
  for (const [cx2, cy2] of [[442, 462], [460, 464], [451, 450]])
    circ(ctx, cx2, cy2, 9.5, '#39424e'), circ(ctx, cx2 - 3, cy2 - 3.4, 3, 'rgba(255,255,255,.4)');
  const crx = 428 + Math.sin(t * 0.9) * 9, cry = 470;
  ell(ctx, crx, cry, 16, 9.5, '#d64541');
  ell(ctx, crx, cry - 3, 11, 6, '#e86a5a');
  for (const dir of [-1, 1]) {
    const snap = Math.sin(t * 3.2 + dir) * 3;
    circ(ctx, crx + dir * 23, cry - 9 + snap * 0.4, 8, '#d64541');
    poly(ctx, [[crx + dir * 23, cry - 15 + snap * 0.4], [crx + dir * 33, cry - 19 + snap],
      [crx + dir * 30, cry - 9 + snap * 0.4]], '#e86a5a');
    line(ctx, crx + dir * 13, cry - 3, crx + dir * 21, cry - 8 + snap * 0.4, '#b83a36', 5.5);
    for (let i = 0; i < 3; i++)
      line(ctx, crx + dir * (12 + i * 3), cry + 6, crx + dir * (20 + i * 5), cry + 11, '#b83a36', 3.6);
  }
  line(ctx, crx - 5, cry - 8, crx - 6, cry - 16, '#b83a36', 3);
  line(ctx, crx + 5, cry - 8, crx + 6, cry - 16, '#b83a36', 3);
  circ(ctx, crx - 6, cry - 17.5, 3, '#241a20');
  circ(ctx, crx + 6, cry - 17.5, 3, '#241a20');
  for (const [ux, uy] of [[60, 418], [248, 472], [602, 466]]) {
    circ(ctx, ux, uy, 8.5, '#2c2438');
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * Math.PI * 2;
      line(ctx, ux + Math.cos(a) * 7, uy + Math.sin(a) * 7,
        ux + Math.cos(a) * 15, uy + Math.sin(a) * 15, '#3d3150', 2.4);
    }
    circ(ctx, ux - 2.6, uy - 2.6, 2, 'rgba(255,255,255,.5)');
  }
  ctx.save(); ctx.translate(178, 456); ctx.rotate(1.25);
  rr(ctx, -7, -20, 14, 34, 6, 'rgba(70,160,120,.85)');
  rr(ctx, -3.4, -30, 6.8, 12, 3, 'rgba(70,160,120,.85)');
  rr(ctx, -7, -8, 14, 12, 2, 'rgba(246,234,210,.85)');
  ctx.restore();
  poly(ctx, [[284, 440], [300, 440], [296, 456], [288, 456]], '#e8c46a');
  line(ctx, 292, 456, 292, 466, '#c9a24d', 4.4);
  ell(ctx, 292, 468, 10, 3.4, '#c9a24d');
  circ(ctx, 292, 443, 3.6, '#e5639e');
  ctx.strokeStyle = 'rgba(232,196,106,.8)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(358, 462, 17, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * (0.2 + i * 0.1);
    circ(ctx, 358 + Math.cos(a) * 17, 462 + Math.sin(a) * 17, 3, '#fdf6ee');
  }
  poly(ctx, [[358, 466], [363, 473], [358, 480], [353, 473]], '#57e6c9');

  // glowing crystal clusters + tube sponges + kelp frame
  for (const [clx, cly, cols] of [[34, 456, ['#57e6c9', '#7fd4f2', '#9b5de5']],
    [622, 434, ['#f27dd8', '#e5639e', '#c9a3dd']]]) {
    glow(ctx, clx, cly - 16, 52, 'rgba(140,230,230,.24)');
    const shards = [[0, 46, 0], [-15, 32, -0.35], [15, 36, 0.3], [-7, 24, -0.15], [8, 26, 0.16]];
    shards.forEach(([ox, h, tilt], i) => {
      poly(ctx, [[clx + ox - 7, cly], [clx + ox + tilt * h, cly - h], [clx + ox + 7, cly]], cols[i % 3]);
      poly(ctx, [[clx + ox, cly], [clx + ox + tilt * h, cly - h], [clx + ox + 7, cly]],
        'rgba(255,255,255,.4)');
    });
    ell(ctx, clx, cly + 2, 24, 6.5, '#54666f');
  }
  for (const [spx, spy, c, h] of [[514, 470, '#e8873a', 26], [528, 472, '#f2a65a', 19],
    [404, 434, '#9b5de5', 22], [418, 436, '#c86be8', 16]]) {
    poly(ctx, [[spx - 7, spy], [spx - 5.4, spy - h], [spx + 5.4, spy - h], [spx + 7, spy]], c);
    ell(ctx, spx, spy - h, 5.6, 3, 'rgba(30,20,40,.65)');
    ell(ctx, spx - 2, spy - h * 0.55, 2, h * 0.3, 'rgba(255,255,255,.3)');
  }
  for (const [kx, flip] of [[8, 1], [632, -1]]) {
    ctx.strokeStyle = 'rgba(46,138,110,.85)'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(kx, 480);
    ctx.bezierCurveTo(kx + flip * 16, 400, kx - flip * 10, 330, kx + flip * 14 + Math.sin(t * 1.2 + kx) * 6, 262);
    ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const ly = 452 - i * 34;
      ell(ctx, kx + flip * 15, ly, 16, 5.4, i % 2 ? 'rgba(63,154,122,.9)' : 'rgba(46,138,110,.9)',
        flip * -0.6 + Math.sin(t * 1.5 + i + kx) * 0.12);
    }
  }

  // caustics on the sand, marine snow, vent bubble streams, vignette
  const ca = rng(4242);
  ctx.strokeStyle = 'rgba(255,246,210,.4)'; ctx.lineWidth = 2.2;
  for (let i = 0; i < 20; i++) {
    const x = ca() * W, y = 420 + ca() * 54;
    ctx.beginPath();
    ctx.ellipse(x, y, 12 + ca() * 20, 3 + ca() * 3.4, 0, Math.PI * 1.08, Math.PI * 1.72);
    ctx.stroke();
  }
  const snow = rng(1357);
  for (let i = 0; i < 52; i++) {
    const x = (snow() * W + t * (4 + snow() * 7)) % W;
    const y = (snow() * H + t * (7 + snow() * 10)) % H;
    circ(ctx, x, y, snow() * 2 + 0.7, `rgba(230,250,252,${0.25 + snow() * 0.45})`);
  }
  for (const vx of [238, 482]) {
    for (let i = 0; i < 7; i++) {
      const ph = (t * 0.42 + i / 7) % 1;
      ctx.strokeStyle = `rgba(215,245,250,${0.8 * (1 - ph)})`; ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.arc(vx + Math.sin(ph * 11 + i * 2) * 6, 472 - ph * 128, 2.2 + ph * 5.4, 0, Math.PI * 2);
      ctx.stroke();
      circ(ctx, vx - 2 + Math.sin(ph * 11 + i * 2) * 6, 470 - ph * 128, 1.4, 'rgba(255,255,255,.8)');
    }
  }
  glow(ctx, 320, 120, 320, 'rgba(140,235,245,.12)');
  glow(ctx, 238, 428, 110, 'rgba(255,210,110,.16)');
  const vg = ctx.createRadialGradient(320, 240, 250, 320, 240, 470);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(2,16,32,.42)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
}
