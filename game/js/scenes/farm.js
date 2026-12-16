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
}
