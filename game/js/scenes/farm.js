// Scene 3 — Autumn Farm （秋日农场）: golden-hour sky, red barn, harvest fields.
// Mutation ids: kite, windmill, sign, blanket, scarecrow, tractor, hay.
import { W, H, rng, grad, rr, circ, ell, poly, line, txt, glow } from '../engine/helpers.js';

function sunflower(ctx, x, y, s, t, phase) {
  const sway = Math.sin(t * 1.4 + phase) * 3;
  ctx.strokeStyle = '#3f7d3a'; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + sway * 0.4, y - s * 0.55, x + sway, y - s); ctx.stroke();
  ell(ctx, x - 11, y - s * 0.45, 12, 5.5, '#4c9440', -0.6);
  ell(ctx, x + 11, y - s * 0.62, 12, 5.5, '#57a848', 0.6);
  const hx = x + sway, hy = y - s;
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6 + phase;
    ell(ctx, hx + Math.cos(a) * s * 0.24, hy + Math.sin(a) * s * 0.24,
      s * 0.17, s * 0.085, i % 2 ? '#f7b733' : '#f9c74f', a);
  }
  circ(ctx, hx, hy, s * 0.21, '#6b4226');
  const seeds = rng(Math.floor(x));
  for (let i = 0; i < 14; i++) {
    const a = seeds() * Math.PI * 2, r = seeds() * s * 0.16;
    circ(ctx, hx + Math.cos(a) * r, hy + Math.sin(a) * r, 1.8, '#4a2c16');
  }
}

function pumpkin(ctx, x, y, r) {
  ell(ctx, x, y + r * 0.75, r * 1.05, r * 0.28, 'rgba(90,50,20,.3)');
  for (const k of [-0.62, -0.3, 0, 0.3, 0.62])
    ell(ctx, x + k * r, y, r * 0.52, r * 0.82, k === 0 ? '#ef8f3c' : '#e07f2e');
  ctx.strokeStyle = 'rgba(150,80,25,.55)'; ctx.lineWidth = 2;
  for (const k of [-0.45, 0.45]) {
    ctx.beginPath(); ctx.ellipse(x + k * r, y, r * 0.3, r * 0.8, 0, 0, Math.PI * 2); ctx.stroke();
  }
  poly(ctx, [[x - 3, y - r * 0.8], [x + 4, y - r * 0.8], [x + 7, y - r * 1.12], [x + 1, y - r * 1.14]], '#4c7d3a');
}

function chicken(ctx, x, y, s, flip, t, phase) {
  const peck = Math.max(0, Math.sin(t * 2.4 + phase)) * 4;
  ell(ctx, x, y, 15 * s, 11 * s, '#f6f1e4');
  circ(ctx, x + flip * 13 * s, y - 9 * s + peck, 7.5 * s, '#fbf7ec');
  poly(ctx, [[x + flip * 19 * s, y - 10 * s + peck], [x + flip * 27 * s, y - 7 * s + peck],
    [x + flip * 19 * s, y - 4 * s + peck]], '#f2a33c');
  circ(ctx, x + flip * 15 * s, y - 11 * s + peck, 1.8 * s, '#2c2c34');
  circ(ctx, x + flip * 11 * s, y - 16 * s + peck, 3.4 * s, '#d64541');
  circ(ctx, x + flip * 16 * s, y - 16 * s + peck, 3 * s, '#d64541');
  poly(ctx, [[x - flip * 13 * s, y - 4 * s], [x - flip * 24 * s, y - 14 * s], [x - flip * 18 * s, y + 2 * s]], '#e8dfca');
  ell(ctx, x - flip * 2 * s, y, 8 * s, 5.5 * s, '#e3d7bd', flip * 0.4);
  line(ctx, x - 4 * s, y + 10 * s, x - 4 * s, y + 17 * s, '#e8873a', 2.4);
  line(ctx, x + 5 * s, y + 10 * s, x + 5 * s, y + 17 * s, '#e8873a', 2.4);
}

export function drawFarm(ctx, t, mut) {
  // Golden sky, sun, clouds, birds, hills
  ctx.fillStyle = grad(ctx, 0, 0, 0, H, [[0, '#f7c873'], [0.4, '#f9a86b'], [0.68, '#e88a5f'], [1, '#c96f52']]);
  ctx.fillRect(0, 0, W, H);
  glow(ctx, 108, 92, 130, 'rgba(255,236,170,.55)');
  circ(ctx, 108, 92, 40, '#fff3c4');
  circ(ctx, 108, 92, 33, '#ffe89a');
  for (const [cx, cy, s] of [[300, 58, 1], [500, 42, 0.75], [170, 140, 0.6], [590, 116, 0.55]]) {
    const drift = Math.sin(t * 0.12 + cx) * 7;
    for (const [ox, oy, r] of [[0, 0, 24], [30, 5, 18], [-30, 6, 17], [10, -10, 16]])
      ell(ctx, cx + ox * s + drift, cy + oy * s, r * s * 1.6, r * s * 0.6, 'rgba(255,238,214,.85)');
  }
  ctx.strokeStyle = 'rgba(90,50,40,.8)'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  for (const [x, y, s] of [[238, 96, 1], [272, 82, 0.8], [430, 74, 0.9], [462, 92, 0.7]]) {
    const flap = Math.sin(t * 6 + x) * 3.5;
    ctx.beginPath();
    ctx.moveTo(x - 10 * s, y + flap);
    ctx.quadraticCurveTo(x - 3 * s, y - 5 * s, x, y);
    ctx.quadraticCurveTo(x + 3 * s, y - 5 * s, x + 10 * s, y + flap);
    ctx.stroke();
  }
  poly(ctx, [[0, 252], [150, 196], [330, 238], [500, 200], [640, 244], [640, 320], [0, 320]], '#a8a04e');
  poly(ctx, [[0, 282], [190, 238], [400, 272], [640, 240], [640, 340], [0, 340]], '#8f9448');
  // distant tree line
  const trees = rng(31);
  for (let i = 0; i < 22; i++) {
    const x = trees() * W, y = 238 + trees() * 26, s = 10 + trees() * 14;
    circ(ctx, x, y, s, ['#b85c38', '#c97b3f', '#9e8a3c', '#a84a34'][i % 4]);
    line(ctx, x, y + s * 0.6, x, y + s * 1.5, '#6b4a2e', 3.5);
  }

  // Kite (mutation: appears on the mutated panel)
  if (mut('kite')) {
    const kx = 352 + Math.sin(t * 0.9) * 7, ky = 86 + Math.cos(t * 1.2) * 5;
    ctx.strokeStyle = 'rgba(80,50,40,.65)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(kx, ky + 26);
    ctx.quadraticCurveTo(kx - 60, ky + 90, kx - 108, ky + 168); ctx.stroke();
    poly(ctx, [[kx, ky - 30], [kx + 24, ky], [kx, ky + 34], [kx - 24, ky]], '#d64541');
    poly(ctx, [[kx, ky - 30], [kx + 24, ky], [kx, ky]], '#f2c14e');
    poly(ctx, [[kx, ky], [kx - 24, ky], [kx, ky + 34]], '#3f8ca8');
    for (let i = 0; i < 4; i++) {
      const bx = kx - 8 - i * 13, by = ky + 44 + i * 17;
      poly(ctx, [[bx, by], [bx - 9, by - 5], [bx - 9, by + 6]], i % 2 ? '#f2c14e' : '#d64541');
      poly(ctx, [[bx, by], [bx + 9, by - 5], [bx + 9, by + 6]], i % 2 ? '#3f8ca8' : '#f2c14e');
    }
  }

  // Windmill (mutation: blade angle jumps)
  const wx = 540, wy = 150;
  poly(ctx, [[wx - 30, 300], [wx - 12, 168], [wx + 12, 168], [wx + 30, 300]], '#cbb59a');
  for (let i = 0; i < 5; i++) line(ctx, wx - 26 + i * 3, 286 - i * 26, wx + 26 - i * 3, 286 - i * 26, 'rgba(120,90,60,.45)', 3);
  poly(ctx, [[wx - 18, 170], [wx, 140], [wx + 18, 170]], '#8a5a3a');
  rr(ctx, wx - 10, 262, 20, 38, 8, '#6b4a2e');
  circ(ctx, wx, 210, 10, '#5a7089'); circ(ctx, wx, 210, 7, '#ffe2a0');
  const bladeAngle = t * 0.35 + (mut('windmill') ? Math.PI / 4 : 0);
  for (let i = 0; i < 4; i++) {
    const a = bladeAngle + i * Math.PI / 2;
    const tipX = wx + Math.cos(a) * 62, tipY = wy + Math.sin(a) * 62;
    line(ctx, wx, wy, tipX, tipY, '#7a5a3c', 5);
    ctx.save();
    ctx.translate(tipX, tipY);
    ctx.rotate(a + Math.PI / 2);
    rr(ctx, -3, -26, 20, 30, 3, 'rgba(246,238,220,.92)');
    ctx.strokeStyle = 'rgba(122,90,60,.7)'; ctx.lineWidth = 2;
    for (let k = 0; k < 3; k++) line(ctx, 0, -20 + k * 9, 15, -20 + k * 9, 'rgba(122,90,60,.6)', 2);
    ctx.restore();
  }
  circ(ctx, wx, wy, 9, '#8a5a3a');
  circ(ctx, wx, wy, 4, '#e8b34b');

  // Barn with sign (mutation: sign text changes) + silo
  rr(ctx, 448, 196, 44, 118, 8, '#b9c2cf');
  ell(ctx, 470, 198, 22, 12, '#8b95a1');
  for (let i = 0; i < 5; i++) line(ctx, 450, 222 + i * 20, 490, 222 + i * 20, 'rgba(90,105,120,.55)', 2.5);
  line(ctx, 470, 196, 470, 314, 'rgba(90,105,120,.35)', 2);
  rr(ctx, 236, 218, 196, 116, 4, '#b03a30');
  for (let i = 0; i < 9; i++) line(ctx, 248 + i * 22, 220, 248 + i * 22, 332, 'rgba(90,25,20,.4)', 3);
  poly(ctx, [[226, 222], [282, 168], [386, 168], [442, 222]], '#6e3a30');
  poly(ctx, [[282, 168], [386, 168], [402, 188], [266, 188]], '#7d4438');
  for (let i = 0; i < 8; i++) line(ctx, 240 + i * 26, 218, 286 + i * 14, 174, 'rgba(0,0,0,.18)', 2.5);
  rr(ctx, 292, 176, 84, 34, 6, '#f6ead2');
  ctx.strokeStyle = '#8a5a3a'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(292, 176, 84, 34, 6); ctx.stroke();
  txt(ctx, mut('sign') ? '春耕' : '秋收', 334, 194, 24, '#a83428');
  // hay loft + doors
  rr(ctx, 316, 222, 36, 32, 3, '#7d2a24');
  line(ctx, 316, 222, 352, 254, '#f6ead2', 4);
  line(ctx, 352, 222, 316, 254, '#f6ead2', 4);
  ctx.strokeStyle = '#f6ead2'; ctx.lineWidth = 4; ctx.strokeRect(316, 222, 36, 32);
  for (const dx of [262, 368]) {
    rr(ctx, dx, 268, 52, 66, 3, '#93302a');
    line(ctx, dx, 268, dx + 52, 334, '#f6ead2', 4.5);
    line(ctx, dx + 52, 268, dx, 334, '#f6ead2', 4.5);
    ctx.strokeStyle = '#f6ead2'; ctx.lineWidth = 4; ctx.strokeRect(dx, 268, 52, 66);
  }
  for (const dx of [250, 404]) {
    rr(ctx, dx, 232, 24, 24, 3, '#ffe2a0');
    line(ctx, dx + 12, 232, dx + 12, 256, '#7d2a24', 3);
    line(ctx, dx, 244, dx + 24, 244, '#7d2a24', 3);
    ctx.strokeStyle = '#f6ead2'; ctx.lineWidth = 3; ctx.strokeRect(dx, 232, 24, 24);
  }
  // weather vane rooster
  line(ctx, 334, 168, 334, 146, '#4a3a30', 3);
  ell(ctx, 334, 140, 11, 7, '#4a3a30');
  circ(ctx, 344, 134, 4.6, '#4a3a30');
  poly(ctx, [[324, 138], [312, 128], [322, 146]], '#4a3a30');
  poly(ctx, [[348, 134], [355, 136], [348, 139]], '#e8873a');

  // Apple tree, left
  line(ctx, 84, 330, 78, 258, '#6b4a2e', 13);
  line(ctx, 80, 282, 44, 240, '#6b4a2e', 8);
  line(ctx, 80, 276, 122, 238, '#6b4a2e', 8);
  const canopy = rng(17);
  for (let i = 0; i < 26; i++) {
    const a = canopy() * Math.PI * 2, r = canopy() * 52;
    circ(ctx, 84 + Math.cos(a) * r * 1.15, 216 + Math.sin(a) * r * 0.78, 17 + canopy() * 13,
      ['#c96a35', '#d98a3c', '#b85c38', '#a8a04e'][i % 4]);
  }
  const apples = rng(23);
  for (let i = 0; i < 22; i++) {
    const a = apples() * Math.PI * 2, r = 18 + apples() * 46;
    const x = 84 + Math.cos(a) * r * 1.12, y = 218 + Math.sin(a) * r * 0.76;
    circ(ctx, x, y, 5.4, '#d63c2f');
    circ(ctx, x - 1.8, y - 1.8, 1.7, 'rgba(255,255,255,.75)');
  }
  // swing hanging from a branch
  line(ctx, 122, 240, 116, 292, '#8a6a4a', 2.6);
  line(ctx, 138, 248, 140, 292, '#8a6a4a', 2.6);
  rr(ctx, 108, 292, 40, 7, 3, '#9a6b3f');

  // Fields: ploughed rows, wheat, path, pond
  ctx.fillStyle = grad(ctx, 0, 318, 0, H, [[0, '#c99a4e'], [1, '#a8743a']]);
  ctx.fillRect(0, 318, W, H - 318);
  for (let i = 0; i < 16; i++) {
    ctx.strokeStyle = i % 2 ? 'rgba(120,76,32,.55)' : 'rgba(232,190,110,.6)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-30 + i * 46, 480);
    ctx.quadraticCurveTo(120 + i * 30, 396, 250 + i * 16, 322);
    ctx.stroke();
  }
  poly(ctx, [[300, 480], [352, 480], [342, 336], [318, 336]], '#e3c491');
  for (let i = 0; i < 7; i++) ell(ctx, 326 + (i % 2) * 8 - 4, 352 + i * 19, 9 - i * 0.4, 3.6, 'rgba(160,120,70,.6)');
  ell(ctx, 574, 448, 58, 17, '#7fb8c9');
  ell(ctx, 556, 443, 26, 6, 'rgba(255,240,200,.65)');
  ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1.8;
  const rip = (t * 0.6) % 1;
  ctx.beginPath(); ctx.ellipse(588, 450, 6 + rip * 18, 2 + rip * 5, 0, 0, Math.PI * 2); ctx.stroke();
  // wheat tufts
  const wheat = rng(71);
  ctx.strokeStyle = '#e8c46a'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  for (let i = 0; i < 90; i++) {
    const x = wheat() * W, y = 336 + wheat() * 138, h = 12 + wheat() * 15;
    if (x > 292 && x < 362) continue;
    const sway = Math.sin(t * 1.8 + x * 0.05) * 2.4;
    ctx.beginPath(); ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + sway * 0.5, y - h * 0.6, x + sway, y - h); ctx.stroke();
    ell(ctx, x + sway, y - h, 2.8, 5.5, '#f2d488', sway * 0.06);
  }

  // Fence across the middle with a blanket (mutation: pattern changes)
  for (let x = 6; x < 640; x += 44) {
    if (x > 288 && x < 376) continue;
    rr(ctx, x, 318, 8, 44, 3, '#8a6242');
    poly(ctx, [[x, 318], [x + 4, 310], [x + 8, 318]], '#9a7050');
  }
  for (const y of [330, 348]) {
    rr(ctx, 0, y, 296, 7, 3, '#9a7050');
    rr(ctx, 372, y, 268, 7, 3, '#9a7050');
  }
  // blanket draped on the fence
  const bx = 196, by = 326;
  rr(ctx, bx, by, 64, 46, 4, mut('blanket') ? '#3f8ca8' : '#c8434f');
  if (mut('blanket')) {
    for (let r2 = 0; r2 < 3; r2++) for (let c = 0; c < 4; c++)
      circ(ctx, bx + 10 + c * 15, by + 10 + r2 * 14, 4.6, '#f6ead2');
  } else {
    for (let i = 0; i < 4; i++) rr(ctx, bx + i * 16, by, 8, 46, 2, 'rgba(246,234,210,.85)');
    for (let i = 0; i < 3; i++) rr(ctx, bx, by + i * 16, 64, 7, 2, 'rgba(246,234,210,.55)');
  }
  rr(ctx, bx, by, 64, 7, 3, 'rgba(0,0,0,.18)');
  for (let i = 0; i < 8; i++) line(ctx, bx + 4 + i * 8, by + 46, bx + 4 + i * 8, by + 53, '#e8dcc4', 2.4);

  // Scarecrow (mutation: shirt stripes become dots)
  const scx = 452, scy = 348;
  line(ctx, scx, scy + 66, scx, scy - 52, '#7a5a3c', 7);
  line(ctx, scx - 42, scy - 30, scx + 42, scy - 38, '#7a5a3c', 6);
  poly(ctx, [[scx - 24, scy + 34], [scx - 17, scy - 44], [scx + 17, scy - 44], [scx + 24, scy + 34]], '#4a6b8a');
  if (mut('scarecrow')) {
    for (let r2 = 0; r2 < 4; r2++) for (let c = 0; c < 3; c++)
      circ(ctx, scx - 13 + c * 13, scy - 32 + r2 * 17, 4.2, '#f2c14e');
  } else {
    for (let i = 0; i < 4; i++) rr(ctx, scx - 20, scy - 38 + i * 18, 40, 7, 2, '#f2c14e');
  }
  poly(ctx, [[scx - 17, scy - 42], [scx - 46, scy - 24], [scx - 38, scy - 12], [scx - 15, scy - 26]], '#4a6b8a');
  poly(ctx, [[scx + 17, scy - 42], [scx + 46, scy - 32], [scx + 38, scy - 20], [scx + 15, scy - 26]], '#4a6b8a');
  for (const hx of [scx - 44, scx + 44])
    for (let i = 0; i < 5; i++)
      line(ctx, hx, scy - 22, hx + (i - 2) * 4, scy - 8 + Math.abs(i - 2) * 2, '#e8c46a', 2.6);
  circ(ctx, scx, scy - 60, 17, '#e8c9a0');
  circ(ctx, scx - 6, scy - 62, 2.4, '#4a3a30');
  circ(ctx, scx + 6, scy - 62, 2.4, '#4a3a30');
  ctx.strokeStyle = '#4a3a30'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(scx, scy - 54, 7, 0.25, Math.PI - 0.25); ctx.stroke();
  ell(ctx, scx, scy - 74, 27, 7, '#e8c46a');
  poly(ctx, [[scx - 14, scy - 74], [scx - 10, scy - 94], [scx + 12, scy - 94], [scx + 15, scy - 74]], '#dcb45e');
  rr(ctx, scx - 14, scy - 79, 29, 6, 2, '#c8434f');
  // crow on the scarecrow arm
  ell(ctx, scx + 34, scy - 44, 11, 7.5, '#2c2c38', -0.3);
  circ(ctx, scx + 43, scy - 50, 5.4, '#2c2c38');
  poly(ctx, [[scx + 48, scy - 50], [scx + 56, scy - 47], [scx + 48, scy - 45]], '#e8a13c');
  poly(ctx, [[scx + 24, scy - 40], [scx + 12, scy - 34], [scx + 25, scy - 34]], '#22222c');
  circ(ctx, scx + 44.5, scy - 51.5, 1.5, '#ffd98a');

  // Cow behind the fence, right
  ell(ctx, 592, 338, 40, 24, '#f6f1e4');
  for (const [ox, oy, r] of [[-18, -8, 13], [8, 4, 15], [24, -10, 10], [-2, -14, 9]])
    ell(ctx, 592 + ox, 338 + oy, r, r * 0.72, '#4a3a34');
  ell(ctx, 548, 330, 17, 14, '#f6f1e4');
  ell(ctx, 542, 340, 12, 9, '#e8b8b0');
  circ(ctx, 538, 340, 2.4, '#b07a72'); circ(ctx, 547, 340, 2.4, '#b07a72');
  circ(ctx, 552, 324, 3, '#2c2c34');
  ell(ctx, 536, 318, 8, 4.5, '#e8dfca', -0.6);
  ell(ctx, 564, 316, 8, 4.5, '#e8dfca', 0.6);
  poly(ctx, [[540, 314], [534, 302], [544, 310]], '#e8dcc4');
  poly(ctx, [[562, 312], [568, 300], [558, 308]], '#e8dcc4');
  for (const lx of [566, 584, 606, 622]) rr(ctx, lx, 354, 9, 26, 4, '#efe6d4');
  ctx.strokeStyle = '#4a3a34'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(630, 326);
  ctx.quadraticCurveTo(640, 348, 634, 366 + Math.sin(t * 2.6) * 4); ctx.stroke();
  circ(ctx, 634, 370 + Math.sin(t * 2.6) * 4, 5, '#4a3a34');

  // Tractor (mutation: body colour)
  const body = mut('tractor') ? '#3f7fd2' : '#c0392b';
  ell(ctx, 150, 446, 86, 12, 'rgba(90,50,20,.35)');
  circ(ctx, 104, 420, 34, '#2c2c34');
  circ(ctx, 104, 420, 20, '#e8b34b');
  circ(ctx, 104, 420, 8, '#8a6a2a');
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4;
    line(ctx, 104 + Math.cos(a) * 30, 420 + Math.sin(a) * 30,
      104 + Math.cos(a) * 36, 420 + Math.sin(a) * 36, '#1c1c22', 7);
  }
  circ(ctx, 196, 434, 20, '#2c2c34');
  circ(ctx, 196, 434, 11, '#e8b34b');
  circ(ctx, 196, 434, 5, '#8a6a2a');
  rr(ctx, 128, 376, 84, 34, 8, body);
  rr(ctx, 128, 376, 84, 10, 5, 'rgba(255,255,255,.28)');
  poly(ctx, [[196, 380], [228, 392], [228, 416], [196, 416]], body);
  rr(ctx, 206, 392, 18, 16, 3, '#39424e');
  circ(ctx, 226, 398, 5, '#ffe6a8'); glow(ctx, 226, 398, 20, 'rgba(255,230,168,.35)');
  // cab
  rr(ctx, 92, 316, 58, 66, 8, body);
  rr(ctx, 100, 324, 42, 40, 5, '#bfe3ee');
  poly(ctx, [[104, 364], [124, 324], [136, 324], [118, 364]], 'rgba(255,255,255,.55)');
  line(ctx, 121, 324, 121, 364, body, 5);
  rr(ctx, 86, 308, 70, 12, 6, '#39424e');
  circ(ctx, 121, 306, 5, Math.sin(t * 5) > 0 ? '#ffb84d' : '#a86a1e');
  // exhaust puffs
  line(ctx, 172, 378, 172, 340, '#39424e', 7);
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.7 + i / 3) % 1;
    circ(ctx, 172 + ph * 16, 334 - ph * 34, 5 + ph * 8, `rgba(240,238,235,${0.55 * (1 - ph)})`);
  }
  // steering + seat hint through glass
  circ(ctx, 140, 352, 9, 'rgba(0,0,0,0)');
  ctx.strokeStyle = '#39424e'; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.arc(140, 352, 9, 0, Math.PI * 2); ctx.stroke();

  // Hay bale (mutation: grows), pumpkins, crates, sunflowers, chickens
  const hayR = mut('hay') ? 40 : 28;
  ell(ctx, 316, 440, hayR * 1.15, 9, 'rgba(90,50,20,.3)');
  circ(ctx, 316, 440 - hayR * 0.72, hayR, '#e8c46a');
  ctx.strokeStyle = 'rgba(170,125,50,.75)'; ctx.lineWidth = 3;
  for (const k of [0.78, 0.55, 0.32]) {
    ctx.beginPath(); ctx.arc(316, 440 - hayR * 0.72, hayR * k, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.beginPath();
  for (let a = 0; a < Math.PI * 5; a += 0.35) {
    const r = hayR * 0.9 * (1 - a / (Math.PI * 6.2));
    const x = 316 + Math.cos(a) * r, y = 440 - hayR * 0.72 + Math.sin(a) * r;
    if (a === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = 'rgba(150,105,40,.6)'; ctx.lineWidth = 2.4; ctx.stroke();
  pumpkin(ctx, 420, 438, 26); pumpkin(ctx, 462, 450, 19); pumpkin(ctx, 392, 456, 15);
  pumpkin(ctx, 516, 402, 17); pumpkin(ctx, 70, 458, 18);
  for (const [x, y] of [[486, 436], [512, 442]]) {
    rr(ctx, x, y, 34, 28, 3, '#9a6b3f');
    ctx.strokeStyle = 'rgba(70,45,18,.55)'; ctx.lineWidth = 2.4;
    ctx.strokeRect(x + 3, y + 3, 28, 22);
    circ(ctx, x + 10, y + 2, 7, '#d63c2f'); circ(ctx, x + 22, y + 1, 7, '#e8873a');
    circ(ctx, x + 16, y - 4, 7, '#d63c2f');
  }
  sunflower(ctx, 36, 430, 92, t, 0.4);
  sunflower(ctx, 618, 436, 104, t, 2.1);
  sunflower(ctx, 584, 424, 72, t, 4.0);
  sunflower(ctx, 150, 348, 58, t, 1.2);
  chicken(ctx, 262, 446, 1, 1, t, 0.5);
  chicken(ctx, 540, 462, 0.9, -1, t, 2.4);
  chicken(ctx, 366, 404, 0.8, -1, t, 4.2);
  // eggs in a nest by the fence
  ell(ctx, 96, 384, 22, 9, '#b07c48');
  for (const ox of [-9, 0, 9]) ell(ctx, 96 + ox, 378, 6.5, 8.5, '#fbf3e0');
  // falling leaves
  const leaves = rng(88);
  for (let i = 0; i < 26; i++) {
    const x = (leaves() * W + t * (14 + leaves() * 20)) % W;
    const y = (leaves() * H + t * (22 + leaves() * 26)) % H;
    ell(ctx, x, y, 6, 3.4, ['#d98a3c', '#c96a35', '#e8b34b', '#b85c38'][i % 4],
      t * 1.6 + i);
  }

  density(ctx, t);
}

// Extra density layer (identical on both panels, kept clear of the 7 diffs):
// balloon, rainbow, farmer, animals, corn frame, flowers and farm props.
function density(ctx, t) {
  // sun rays + faint rainbow + hot-air balloon + bird flock
  ctx.save(); ctx.translate(108, 92); ctx.rotate(t * 0.03);
  for (let i = 0; i < 12; i++) {
    ctx.rotate(Math.PI / 6);
    poly(ctx, [[52, -7], [96, 0], [52, 7]], 'rgba(255,238,180,.16)');
  }
  ctx.restore();
  const rainbow = ['#e5639e', '#f28a4a', '#f2c14e', '#7fb069', '#57b6e6'];
  rainbow.forEach((c, i) => {
    ctx.strokeStyle = c + '55'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(-6, 348, 302 - i * 8, Math.PI * 1.52, Math.PI * 1.94); ctx.stroke();
  });
  const bx = 222 + Math.sin(t * 0.45) * 6, by = 62 + Math.cos(t * 0.6) * 4;
  const balloonCols = ['#d64541', '#f2c14e', '#3f8ca8', '#e5639e', '#7fb069'];
  ctx.save();
  ctx.beginPath(); ctx.ellipse(bx, by, 27, 31, 0, 0, Math.PI * 2); ctx.clip();
  balloonCols.forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.fillRect(bx - 27 + i * 10.8, by - 31, 10.8, 62);
  });
  ctx.restore();
  poly(ctx, [[bx - 15, by + 23], [bx + 15, by + 23], [bx + 8, by + 42], [bx - 8, by + 42]], '#3f8ca8');
  ctx.strokeStyle = 'rgba(120,70,40,.45)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(bx, by, 27, 31, 0, 0, Math.PI * 2); ctx.stroke();
  ell(ctx, bx - 9, by - 12, 8, 13, 'rgba(255,255,255,.4)', -0.4);
  line(ctx, bx - 12, by + 28, bx - 8, by + 42, '#6b4a2e', 2.2);
  line(ctx, bx + 12, by + 28, bx + 8, by + 42, '#6b4a2e', 2.2);
  rr(ctx, bx - 10, by + 42, 20, 14, 3, '#9a6b3f');
  circ(ctx, bx, by + 40, 5, '#f0c8a0');
  ctx.strokeStyle = 'rgba(90,50,40,.75)'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) {
    const fx = 404 + i * 26 - Math.abs(i - 2) * 4, fy = 34 + Math.abs(i - 2) * 11;
    const flap = Math.sin(t * 6.5 + i * 1.4) * 3;
    ctx.beginPath();
    ctx.moveTo(fx - 8, fy + flap);
    ctx.quadraticCurveTo(fx - 2.5, fy - 4, fx, fy);
    ctx.quadraticCurveTo(fx + 2.5, fy - 4, fx + 8, fy + flap);
    ctx.stroke();
  }
  // butterflies
  for (const [fx, fy, c, ph] of [[196, 300, '#e5639e', 0], [500, 268, '#57b6e6', 2.2],
    [96, 392, '#f2c14e', 4.1], [576, 392, '#9b5de5', 1.3]]) {
    const x = fx + Math.sin(t * 1.7 + ph) * 13, y = fy + Math.cos(t * 2.3 + ph) * 8;
    const flap = 0.45 + Math.abs(Math.sin(t * 11 + ph)) * 0.55;
    ell(ctx, x - 6 * flap, y - 3, 6.5, 4.4, c, -0.6);
    ell(ctx, x + 6 * flap, y - 3, 6.5, 4.4, c, 0.6);
    ell(ctx, x - 4.6 * flap, y + 3.4, 4.6, 3.4, c, 0.5);
    ell(ctx, x + 4.6 * flap, y + 3.4, 4.6, 3.4, c, -0.5);
    ell(ctx, x, y, 2, 5.5, '#4a3a30');
  }

  // distant farmhouse, pine row, lavender + green crop strips on the hills
  rr(ctx, 22, 240, 44, 30, 3, '#e8dcc4');
  poly(ctx, [[16, 242], [44, 222], [72, 242]], '#a84a34');
  rr(ctx, 38, 252, 12, 18, 2, '#7d4f2c');
  rr(ctx, 26, 248, 9, 9, 2, '#ffe2a0'); rr(ctx, 54, 248, 9, 9, 2, '#ffe2a0');
  rr(ctx, 72, 228, 15, 42, 5, '#b9c2cf');
  ell(ctx, 79.5, 229, 7.5, 4.6, '#8b95a1');
  for (const [tx, ts] of [[596, 1], [618, 1.25], [574, 0.8]]) {
    line(ctx, tx, 282, tx, 258, '#6b4a2e', 4.5);
    for (let i = 0; i < 3; i++)
      poly(ctx, [[tx - (20 - i * 5) * ts, 264 - i * 15 * ts],
        [tx, 232 - i * 15 * ts], [tx + (20 - i * 5) * ts, 264 - i * 15 * ts]],
        i % 2 ? '#4c7d4a' : '#3f6b42');
  }
  poly(ctx, [[96, 292], [196, 268], [228, 288], [128, 314]], 'rgba(155,93,229,.5)');
  for (let i = 0; i < 22; i++) {
    const lr = rng(600 + i);
    circ(ctx, 108 + lr() * 104, 280 + lr() * 26, 2.6, '#c9a3dd');
  }
  poly(ctx, [[452, 282], [556, 262], [584, 284], [482, 306]], 'rgba(110,170,90,.5)');

  // clothesline from apple tree to barn
  ctx.strokeStyle = 'rgba(90,60,45,.8)'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(138, 264);
  ctx.quadraticCurveTo(188, 282, 238, 256); ctx.stroke();
  const clothes = ['#57b6e6', '#f6ead2', '#e5639e', '#f2c14e'];
  clothes.forEach((c, i) => {
    const p = 0.14 + i * 0.24;
    const x = (1 - p) * (1 - p) * 138 + 2 * (1 - p) * p * 188 + p * p * 238;
    const y = (1 - p) * (1 - p) * 264 + 2 * (1 - p) * p * 282 + p * p * 256;
    const sway = Math.sin(t * 2.2 + i * 1.5) * 2.4;
    poly(ctx, [[x - 9, y], [x + 9, y], [x + 9 + sway, y + 19], [x - 9 + sway, y + 19]], c);
    poly(ctx, [[x - 9, y], [x - 15, y + 6], [x - 9, y + 10]], c);
    poly(ctx, [[x + 9, y], [x + 15, y + 6], [x + 9, y + 10]], c);
  });
  // ladder + milk cans by the barn
  line(ctx, 424, 334, 444, 238, '#8a6242', 4.5);
  line(ctx, 438, 334, 458, 238, '#8a6242', 4.5);
  for (let i = 0; i < 6; i++)
    line(ctx, 427 + i * 3.2, 320 - i * 15.5, 441 + i * 3.2, 320 - i * 15.5, '#a87c52', 3.6);
  for (const mx of [446, 466]) {
    rr(ctx, mx, 308, 16, 26, 5, '#c8d2dc');
    rr(ctx, mx + 3, 300, 10, 9, 3, '#9db2c4');
    line(ctx, mx, 318, mx + 16, 318, 'rgba(90,105,120,.6)', 2.6);
  }

  // beehive + bees, mailbox, signpost
  rr(ctx, 248, 392, 30, 17, 4, '#f2c14e');
  rr(ctx, 251, 376, 24, 17, 4, '#e8b34b');
  poly(ctx, [[246, 377], [263, 364], [280, 377]], '#c98a2e');
  ell(ctx, 263, 400, 6, 3.6, '#6b4a16');
  for (let i = 0; i < 6; i++) {
    const a = t * 2.6 + i * 1.05;
    const x = 263 + Math.cos(a) * (24 + (i % 3) * 7), y = 382 + Math.sin(a * 1.3) * 13;
    ell(ctx, x, y, 3.6, 2.8, '#f2c14e');
    line(ctx, x - 1, y - 2.4, x - 1, y + 2.4, '#4a3a30', 1.6);
    ell(ctx, x, y - 3.6, 3, 1.8, 'rgba(255,255,255,.75)');
  }
  line(ctx, 296, 388, 296, 356, '#7a5a3c', 5);
  rr(ctx, 280, 336, 34, 22, 9, '#c8434f');
  rr(ctx, 280, 336, 34, 8, 4, '#e5636e');
  line(ctx, 312, 340, 312, 326, '#8a2f3a', 3);
  poly(ctx, [[312, 326], [324, 330], [312, 335]], '#f2c14e');
  txt(ctx, '✉', 297, 348, 13, '#f6ead2');
  line(ctx, 372, 470, 372, 424, '#7a5a3c', 6);
  rr(ctx, 346, 424, 54, 17, 4, '#9a6b3f');
  txt(ctx, '农场 →', 373, 433, 12, '#f6ead2');
  rr(ctx, 350, 444, 48, 16, 4, '#8a5f36');
  txt(ctx, '← 市集', 374, 453, 11.5, '#f6ead2');

  // farmer with pitchfork
  const fx = 398, fy = 402;
  ell(ctx, fx, fy + 52, 24, 5.5, 'rgba(90,50,20,.3)');
  line(ctx, fx - 5, fy + 22, fx - 8, fy + 50, '#3f5a7a', 8);
  line(ctx, fx + 6, fy + 22, fx + 11, fy + 50, '#3f5a7a', 8);
  ell(ctx, fx - 9, fy + 52, 7, 3.6, '#5a3a22');
  ell(ctx, fx + 13, fy + 52, 7, 3.6, '#5a3a22');
  poly(ctx, [[fx - 13, fy + 26], [fx - 11, fy - 14], [fx + 11, fy - 14], [fx + 13, fy + 26]], '#4a6b9e');
  rr(ctx, fx - 11, fy - 14, 22, 12, 3, '#c8434f');
  line(ctx, fx - 10, fy - 8, fx - 24, fy + 12, '#c8434f', 7);
  line(ctx, fx + 10, fy - 8, fx + 22, fy + 6, '#c8434f', 7);
  circ(ctx, fx - 25, fy + 14, 4.6, '#f0c8a0');
  circ(ctx, fx + 23, fy + 8, 4.6, '#f0c8a0');
  circ(ctx, fx, fy - 25, 11, '#f0c8a0');
  circ(ctx, fx - 4, fy - 26, 1.7, '#4a3a30');
  circ(ctx, fx + 4.5, fy - 26, 1.7, '#4a3a30');
  ctx.strokeStyle = '#a86a4a'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(fx, fy - 20, 5, 0.3, Math.PI - 0.3); ctx.stroke();
  ell(ctx, fx, fy - 35, 19, 5.4, '#e8c46a');
  poly(ctx, [[fx - 10, fy - 35], [fx - 7, fy - 50], [fx + 8, fy - 50], [fx + 11, fy - 35]], '#dcb45e');
  rr(ctx, fx - 10, fy - 39, 21, 5, 2, '#c8434f');
  line(ctx, fx + 23, fy + 8, fx + 30, fy - 34, '#8a6242', 4);
  for (const ox of [-6, 0, 6])
    line(ctx, fx + 30 + ox, fy - 34, fx + 30 + ox, fy - 50, '#9db2c4', 2.8);
  line(ctx, fx + 24, fy - 34, fx + 36, fy - 34, '#9db2c4', 3);

  // goat, pig, ducks, rooster + chicks, dog
  const gx = 64, gy = 368;
  ell(ctx, gx, gy, 21, 13, '#f2ead8');
  ell(ctx, gx - 6, gy - 3, 9, 6.5, '#c9b18a');
  circ(ctx, gx + 21, gy - 12, 9, '#f6f0e0');
  ell(ctx, gx + 26, gy - 6, 6, 4.6, '#e8dcc4');
  poly(ctx, [[gx + 16, gy - 19], [gx + 10, gy - 30], [gx + 21, gy - 21]], '#c9b18a');
  poly(ctx, [[gx + 24, gy - 20], [gx + 22, gy - 31], [gx + 28, gy - 21]], '#c9b18a');
  circ(ctx, gx + 23, gy - 13, 1.9, '#4a3a30');
  poly(ctx, [[gx + 24, gy - 3], [gx + 27, gy + 6], [gx + 20, gy - 2]], '#e8dcc4');
  for (const lx of [-14, -6, 9, 16]) line(ctx, gx + lx, gy + 11, gx + lx, gy + 26, '#e8dcc4', 5);
  line(ctx, gx - 20, gy - 6, gx - 27, gy - 16, '#f2ead8', 4.5);
  circ(ctx, gx + 19, gy + 1, 3.6, '#e8b34b');
  const pgx = 604, pgy = 372;
  ell(ctx, pgx, pgy, 23, 15, '#f2a8b8');
  circ(ctx, pgx - 22, pgy - 4, 11, '#f6b8c6');
  ell(ctx, pgx - 31, pgy - 2, 6, 5, '#e88aa0');
  circ(ctx, pgx - 33, pgy - 3.4, 1.5, '#b85a72'); circ(ctx, pgx - 29.5, pgy - 3.4, 1.5, '#b85a72');
  poly(ctx, [[pgx - 26, pgy - 14], [pgx - 21, pgy - 21], [pgx - 18, pgy - 13]], '#e88aa0');
  circ(ctx, pgx - 23, pgy - 7, 1.9, '#4a3a30');
  for (const lx of [-13, -4, 9, 17]) line(ctx, pgx + lx, pgy + 13, pgx + lx, pgy + 25, '#e88aa0', 5.5);
  ctx.strokeStyle = '#e88aa0'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(pgx + 25, pgy - 8, 5.5, 0, Math.PI * 1.7); ctx.stroke();
  for (const [dux, duy, c] of [[552, 446, '#f6f1e4'], [594, 454, '#f7d774']]) {
    const swim = Math.sin(t * 1.6 + dux) * 4;
    ell(ctx, dux + swim, duy, 13, 7.5, c);
    circ(ctx, dux + 12 + swim, duy - 7, 6, c);
    poly(ctx, [[dux + 17 + swim, duy - 7], [dux + 24 + swim, duy - 5], [dux + 17 + swim, duy - 3]], '#f2a33c');
    circ(ctx, dux + 13.5 + swim, duy - 8.4, 1.5, '#4a3a30');
    ell(ctx, dux - 2 + swim, duy - 1, 7, 4, 'rgba(160,130,90,.45)', -0.25);
    ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.ellipse(dux + swim, duy + 7, 17, 3.6, 0, 0, Math.PI * 2); ctx.stroke();
  }
  const rx = 252, ry = 464;
  ell(ctx, rx, ry, 14, 10, '#e8e0d0');
  ell(ctx, rx + 2, ry - 2, 9, 6.5, '#c8552f', -0.3);
  circ(ctx, rx + 13, ry - 10, 6.8, '#f2ead8');
  circ(ctx, rx + 10, ry - 16.5, 3.4, '#d64541');
  circ(ctx, rx + 15, ry - 17, 3.8, '#d64541');
  circ(ctx, rx + 19, ry - 15, 3, '#d64541');
  poly(ctx, [[rx + 19, ry - 10], [rx + 27, ry - 7.6], [rx + 19, ry - 5.6]], '#f2a33c');
  circ(ctx, rx + 14.6, ry - 11.4, 1.7, '#4a3a30');
  for (let i = 0; i < 4; i++) {
    ctx.strokeStyle = ['#2e7d6e', '#3f8ca8', '#57a848', '#2e7d6e'][i];
    ctx.lineWidth = 4.6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(rx - 12, ry - 4);
    ctx.quadraticCurveTo(rx - 26 - i * 2, ry - 20 - i * 3, rx - 20 - i * 4, ry - 30 + i * 4);
    ctx.stroke();
  }
  line(ctx, rx - 3, ry + 9, rx - 3, ry + 16, '#e8873a', 2.6);
  line(ctx, rx + 5, ry + 9, rx + 5, ry + 16, '#e8873a', 2.6);
  for (const [chx, chy, ph] of [[218, 470, 0], [232, 476, 2], [204, 462, 4]]) {
    const hop = Math.abs(Math.sin(t * 5 + ph)) * 2.6;
    ell(ctx, chx, chy - hop, 7.5, 6, '#f7d774');
    circ(ctx, chx + 6.6, chy - 5.6 - hop, 4.4, '#f9e08a');
    poly(ctx, [[chx + 10.6, chy - 5.6 - hop], [chx + 15, chy - 4.2 - hop], [chx + 10.6, chy - 3 - hop]], '#f2a33c');
    circ(ctx, chx + 7.6, chy - 6.6 - hop, 1.2, '#4a3a30');
  }
  const dgx = 356, dgy = 466;
  ell(ctx, dgx, dgy, 15, 9, '#8a5f36');
  circ(ctx, dgx + 14, dgy - 7, 7.6, '#9a6b3f');
  ell(ctx, dgx + 10.5, dgy - 12, 3.6, 6.4, '#5f3f22', 0.5);
  circ(ctx, dgx + 16.6, dgy - 8, 1.6, '#2c2118');
  circ(ctx, dgx + 21, dgy - 4.4, 2.1, '#2c2118');
  ell(ctx, dgx + 18, dgy + 1, 3.4, 2, '#e58a9e', 0.4);
  for (const lx of [-9.5, -3.5, 7, 12]) line(ctx, dgx + lx, dgy + 7, dgx + lx, dgy + 16, '#7a5230', 4);
  ctx.strokeStyle = '#8a5f36'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(dgx - 14, dgy - 3.6);
  ctx.quadraticCurveTo(dgx - 24, dgy - 10, dgx - 21, dgy - 18 + Math.sin(t * 8) * 3); ctx.stroke();
  rr(ctx, dgx + 7, dgy - 3.4, 8, 5.4, 2.6, '#3f8ca8');

  // corn-stalk frame at both edges
  for (const [cx, flip] of [[10, 1], [630, -1], [30, 1], [610, -1]]) {
    const sway = Math.sin(t * 1.5 + cx) * 3;
    ctx.strokeStyle = '#5a8a3c'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, 480);
    ctx.quadraticCurveTo(cx + sway * 0.5, 400, cx + sway, 330); ctx.stroke();
    for (let i = 0; i < 5; i++) {
      const ly = 452 - i * 27, dir = i % 2 ? flip : -flip;
      ell(ctx, cx + dir * 15, ly, 17, 5, i % 2 ? '#6da34a' : '#7fb069', dir * -0.55);
    }
    ell(ctx, cx + flip * 9, 402, 6.4, 15, '#f2c14e', flip * 0.35);
    ell(ctx, cx + flip * 9, 402, 3.4, 12, '#f7d774', flip * 0.35);
    for (let i = 0; i < 4; i++)
      line(ctx, cx + sway, 332, cx + sway + (i - 1.5) * 6, 314, '#e8c46a', 2.4);
  }
  // wildflowers, grass tufts, mushrooms, watering can, wheelbarrow, apple crate
  const fl = rng(3141);
  for (let i = 0; i < 40; i++) {
    const x = fl() * W, y = 428 + fl() * 48;
    if (x > 292 && x < 366) continue;
    line(ctx, x, y + 6, x, y, '#5a8a3c', 2);
    circ(ctx, x, y - 2, 3.4, ['#ff7a9e', '#ffffff', '#c9a3dd', '#f28a4a'][i % 4]);
    circ(ctx, x, y - 2, 1.4, '#f2c14e');
  }
  const gr = rng(2718);
  ctx.strokeStyle = '#7a9a44'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  for (let i = 0; i < 34; i++) {
    const x = gr() * W, y = 420 + gr() * 56;
    for (const ox of [-4, 0, 4]) {
      ctx.beginPath(); ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + ox * 0.6, y - 8, x + ox + Math.sin(t * 2 + x) * 1.6, y - 13 - gr() * 5);
      ctx.stroke();
    }
  }
  for (const [mx, my, s] of [[432, 470, 1], [448, 474, 0.7], [420, 475, 0.55]]) {
    rr(ctx, mx - 3.4 * s, my - 9 * s, 6.8 * s, 10 * s, 3, '#f6ead2');
    ctx.beginPath(); ctx.ellipse(mx, my - 9 * s, 11 * s, 7.6 * s, 0, Math.PI, 0);
    ctx.closePath(); ctx.fillStyle = '#c8434f'; ctx.fill();
    circ(ctx, mx - 4 * s, my - 13 * s, 1.9 * s, '#f6ead2');
    circ(ctx, mx + 3.6 * s, my - 11 * s, 1.5 * s, '#f6ead2');
  }
  poly(ctx, [[452, 474], [478, 474], [474, 452], [456, 452]], '#3f8ca8');
  line(ctx, 456, 458, 440, 448, '#35708a', 5);
  circ(ctx, 438, 447, 5, '#35708a');
  ctx.strokeStyle = '#35708a'; ctx.lineWidth = 3.6;
  ctx.beginPath(); ctx.arc(465, 452, 10, Math.PI, 0); ctx.stroke();
  poly(ctx, [[482, 462], [532, 462], [522, 480], [492, 480]], '#7a9a44');
  circ(ctx, 498, 458, 10, '#ef8f3c'); circ(ctx, 516, 456, 9, '#e07f2e');
  circ(ctx, 507, 448, 8.6, '#f28a4a');
  circ(ctx, 507, 484, 7.5, '#39424e'); circ(ctx, 507, 484, 3, '#9db2c4');
  line(ctx, 522, 476, 540, 486, '#6b4a2e', 4.4);
  rr(ctx, 14, 448, 40, 32, 3, '#9a6b3f');
  ctx.strokeStyle = 'rgba(70,45,18,.55)'; ctx.lineWidth = 2.4;
  ctx.strokeRect(17, 451, 34, 26);
  for (let i = 0; i < 6; i++)
    circ(ctx, 23 + (i % 3) * 12, 444 - Math.floor(i / 3) * 9, 6, i % 2 ? '#d63c2f' : '#e8873a');

  // pollen sparkles, warm glow, vignette
  const po = rng(1618);
  for (let i = 0; i < 36; i++) {
    const x = (po() * W + t * 9) % W, y = (po() * H + Math.sin(t * 1.4 + i) * 6 + H) % H;
    circ(ctx, x, y, 1.8, 'rgba(255,240,190,.65)');
  }
  glow(ctx, 108, 92, 210, 'rgba(255,230,160,.22)');
  glow(ctx, 560, 420, 200, 'rgba(255,160,90,.12)');
  const vg = ctx.createRadialGradient(320, 240, 260, 320, 240, 470);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(80,35,15,.26)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
}
