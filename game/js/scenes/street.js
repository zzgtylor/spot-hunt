// Scene 1 — Rainy Old Street （雨后老街）: dusk teal sky, warm shop light,
// wet cobblestones. Mutation ids: lantern, birds, sign, flag, clock, cone, bike.
import { W, H, rng, grad, rr, circ, ell, poly, line, txt, glow, windows } from '../engine/helpers.js';

function lantern(ctx, x, y, r, body, t, sway) {
  const dx = Math.sin(t * 1.3 + sway) * 3;
  line(ctx, x, y - r - 14, x + dx, y - r, 'rgba(20,16,30,.8)', 2);
  glow(ctx, x + dx, y, r * 2.6, 'rgba(255,170,80,.20)');
  ell(ctx, x + dx, y, r * 0.82, r, body);
  ctx.strokeStyle = 'rgba(90,20,20,.45)';
  ctx.lineWidth = 1.4;
  for (const k of [-0.5, 0, 0.5]) {
    ctx.beginPath();
    ctx.ellipse(x + dx, y, Math.abs(k) * r * 1.5 + 2, r, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  rr(ctx, x + dx - r * 0.4, y - r - 4, r * 0.8, 6, 2, '#3a2430');
  rr(ctx, x + dx - r * 0.4, y + r - 2, r * 0.8, 6, 2, '#3a2430');
  line(ctx, x + dx, y + r + 4, x + dx, y + r + 16, '#e8b34b', 3);
  txt(ctx, '福', x + dx, y + 1, r * 0.95, 'rgba(255,240,200,.92)');
}

function awning(ctx, x, y, w, c1, c2) {
  for (let i = 0; i < 8; i++) {
    poly(ctx, [[x + i * w / 8, y], [x + (i + 1) * w / 8, y],
      [x + (i + 1) * w / 8 + 6, y + 20], [x + i * w / 8 + 6, y + 20]], i % 2 ? c1 : c2);
  }
  for (let i = 0; i < 8; i++) circ(ctx, x + (i + 0.5) * w / 8 + 6, y + 20, w / 16, i % 2 ? c1 : c2);
}

function crate(ctx, x, y, s, color) {
  rr(ctx, x, y, s, s, 3, color);
  ctx.strokeStyle = 'rgba(60,35,15,.55)';
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 3, y + 3, s - 6, s - 6);
  line(ctx, x + 3, y + 3, x + s - 3, y + s - 3, 'rgba(60,35,15,.4)', 2);
  line(ctx, x + s - 3, y + 3, x + 3, y + s - 3, 'rgba(60,35,15,.4)', 2);
}

function plant(ctx, x, y, s) {
  poly(ctx, [[x - s * 0.4, y], [x + s * 0.4, y], [x + s * 0.28, y + s * 0.7], [x - s * 0.28, y + s * 0.7]], '#a8502f');
  rr(ctx, x - s * 0.46, y - 5, s * 0.92, 8, 3, '#c2613a');
  const rand = rng(x * 7 + y);
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI / 2 + (rand() - 0.5) * 1.9;
    const len = s * (0.7 + rand() * 0.7);
    line(ctx, x, y - 4, x + Math.cos(a) * len, y - 4 + Math.sin(a) * len,
      i % 2 ? '#2e7d4f' : '#3fa065', 4);
    ell(ctx, x + Math.cos(a) * len, y - 4 + Math.sin(a) * len, 7, 4, '#46b06e', a);
  }
}

export function drawStreet(ctx, t, mut) {
  // Sky, moon, clouds, distant rooftops
  ctx.fillStyle = grad(ctx, 0, 0, 0, H, [[0, '#1d3550'], [0.45, '#2e5a6e'], [0.75, '#7a6a72'], [1, '#3c3548']]);
  ctx.fillRect(0, 0, W, H);
  glow(ctx, 566, 58, 70, 'rgba(240,230,190,.35)');
  circ(ctx, 566, 58, 24, '#f2e7c4');
  circ(ctx, 556, 50, 5, '#ddd0a8'); circ(ctx, 576, 66, 4, '#ddd0a8'); circ(ctx, 570, 46, 3, '#e6d9b4');
  const rand = rng(41);
  for (let i = 0; i < 46; i++) circ(ctx, rand() * W, rand() * 150, rand() * 1.6 + 0.5, 'rgba(255,255,255,.55)');
  for (const [cx, cy, s] of [[90, 44, 1], [300, 30, 0.8], [470, 62, 0.65]]) {
    ctx.fillStyle = 'rgba(24,38,58,.75)';
    for (const [ox, oy, r] of [[0, 0, 26], [30, 4, 20], [-30, 5, 19], [12, -9, 18]])
      ell(ctx, cx + ox * s + Math.sin(t * 0.1 + cx) * 4, cy + oy * s, r * s * 1.5, r * s * 0.62, 'rgba(24,38,58,.75)');
  }
  ctx.fillStyle = '#22344c';
  for (const [x, w, h] of [[0, 90, 120], [80, 70, 150], [430, 80, 135], [500, 140, 105], [210, 90, 95], [330, 70, 118]]) {
    ctx.fillRect(x, 235 - h, w, h);
    poly(ctx, [[x - 4, 235 - h], [x + w / 2, 235 - h - 20], [x + w + 4, 235 - h]], '#1a2a40');
  }
  windows(ctx, 18, 140, 3, 3, 13, 16, 14, 14, 'rgba(255,196,110,.85)', 'rgba(30,48,70,.9)', 7);
  windows(ctx, 452, 128, 3, 3, 13, 16, 14, 14, 'rgba(255,196,110,.8)', 'rgba(30,48,70,.9)', 9);
  windows(ctx, 540, 152, 4, 2, 13, 16, 13, 14, 'rgba(255,196,110,.8)', 'rgba(30,48,70,.9)', 11);

  // Flag on the far roof (mutation: direction flips)
  line(ctx, 470, 96, 470, 58, '#d8d2c4', 3);
  const dir = mut('flag') ? -1 : 1;
  const wave = Math.sin(t * 4) * 3;
  poly(ctx, [[470, 58], [470 + dir * 34, 64 + wave], [470, 76]], '#e4572e');
  circ(ctx, 470, 56, 3.5, '#e8b34b');

  // Wires with birds (mutation: one bird vanishes)
  ctx.strokeStyle = 'rgba(12,14,24,.85)';
  ctx.lineWidth = 2;
  for (const sag of [0, 14]) {
    ctx.beginPath();
    ctx.moveTo(-5, 52 + sag);
    ctx.quadraticCurveTo(320, 108 + sag, 645, 40 + sag);
    ctx.stroke();
  }
  const birds = [[168, 74], [206, 80], [244, 83], [392, 76]];
  birds.forEach(([x, y], i) => {
    if (i === 1 && mut('birds')) return;
    ell(ctx, x, y, 9, 6.5, '#141c2c', -0.25);
    circ(ctx, x + 8, y - 5, 4.6, '#141c2c');
    poly(ctx, [[x + 12, y - 5], [x + 18, y - 3], [x + 12, y - 1]], '#e8a13c');
    poly(ctx, [[x - 8, y + 1], [x - 19, y + 7], [x - 7, y + 6]], '#101826');
    circ(ctx, x + 9.5, y - 6, 1.3, '#ffd98a');
  });

  // Left building block
  rr(ctx, 8, 150, 196, 218, 4, '#5d4356');
  rr(ctx, 8, 150, 196, 14, 4, '#4a3444');
  poly(ctx, [[0, 152], [106, 118], [212, 152]], '#33262f');
  for (let i = 0; i < 9; i++) line(ctx, 14 + i * 23, 148 - Math.abs(i - 4) * -2, 30 + i * 20, 128, 'rgba(0,0,0,.25)', 2);
  windows(ctx, 26, 178, 4, 2, 26, 34, 16, 18, '#ffca7a', '#2c3e55', 21);
  // balcony + laundry
  rr(ctx, 22, 246, 120, 8, 3, '#3c2c38');
  for (let i = 0; i < 10; i++) line(ctx, 28 + i * 12, 218, 28 + i * 12, 246, '#2c2028', 2.5);
  line(ctx, 24, 218, 142, 218, '#2c2028', 3);
  const laundry = ['#e8e3d5', '#7fb3c8', '#e58a7a', '#f2c14e'];
  laundry.forEach((c, i) => {
    const x = 34 + i * 27, sway = Math.sin(t * 2 + i) * 2;
    poly(ctx, [[x, 219], [x + 20, 219], [x + 20 + sway, 240], [x + sway, 240]], c);
  });
  // AC units + pipes
  for (const [x, y] of [[156, 196], [156, 252]]) {
    rr(ctx, x, y, 36, 28, 3, '#9aa5ad');
    circ(ctx, x + 18, y + 14, 9, '#6d7880');
    circ(ctx, x + 18, y + 14, 3.5, '#525c63');
  }
  line(ctx, 200, 164, 200, 368, '#7d8891', 5);
  line(ctx, 200, 240, 184, 240, '#7d8891', 4);

  // Right building block + clock (mutation: clock grows)
  rr(ctx, 452, 158, 180, 210, 4, '#4e4a63');
  poly(ctx, [[444, 160], [542, 124], [640, 160]], '#2f2c40');
  windows(ctx, 468, 186, 4, 2, 24, 32, 15, 16, '#ffd38a', '#2c3e55', 33);
  const clockR = mut('clock') ? 30 : 21;
  glow(ctx, 560, 146, clockR * 2.2, 'rgba(255,220,150,.25)');
  circ(ctx, 560, 146, clockR + 4, '#2c2434');
  circ(ctx, 560, 146, clockR, '#f4ead2');
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    line(ctx, 560 + Math.cos(a) * (clockR - 4), 146 + Math.sin(a) * (clockR - 4),
      560 + Math.cos(a) * (clockR - 1.5), 146 + Math.sin(a) * (clockR - 1.5), '#5a4a3a', 2);
  }
  line(ctx, 560, 146, 560 + clockR * 0.45, 146 - clockR * 0.4, '#3a2f2a', 3.5);
  line(ctx, 560, 146, 560 - clockR * 0.2, 146 - clockR * 0.78, '#3a2f2a', 2.5);
  circ(ctx, 560, 146, 3, '#c0392b');

  // Centre shopfront with the big sign (mutation: sign character changes)
  rr(ctx, 212, 196, 232, 172, 4, '#6b4a3f');
  poly(ctx, [[204, 198], [328, 162], [452, 198]], '#3d2c30');
  for (let i = 0; i < 11; i++) line(ctx, 216 + i * 21, 194, 328 + (i - 5) * 9, 168, 'rgba(0,0,0,.22)', 2);
  rr(ctx, 246, 206, 164, 52, 8, '#20303e');
  ctx.strokeStyle = '#e8b34b'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(246, 206, 164, 52, 8); ctx.stroke();
  glow(ctx, 328, 232, 90, 'rgba(255,190,90,.18)');
  txt(ctx, mut('sign') ? '老酒馆' : '老茶馆', 328, 233, 34, '#ffd98a');
  txt(ctx, '· SINCE 1987 ·', 328, 252, 10, '#c8a86a');
  awning(ctx, 222, 268, 212, '#b8452f', '#e8dcc4');
  // shop windows with shelves of jars
  for (const wx of [226, 348]) {
    rr(ctx, wx, 296, 82, 62, 4, '#f7c873');
    rr(ctx, wx, 296, 82, 62, 4, 'rgba(255,240,200,.25)');
    const jr = rng(wx);
    for (let shelf = 0; shelf < 2; shelf++) {
      line(ctx, wx + 4, 322 + shelf * 26, wx + 78, 322 + shelf * 26, '#8a5a34', 3);
      for (let j = 0; j < 5; j++) {
        const jx = wx + 9 + j * 15, jh = 12 + jr() * 7;
        rr(ctx, jx, 322 + shelf * 26 - jh, 10, jh, 3,
          ['#7fb069', '#c86b4a', '#5b8e7d', '#e0b458', '#9b5de5'][Math.floor(jr() * 5)]);
        rr(ctx, jx + 1, 322 + shelf * 26 - jh - 3, 8, 4, 2, '#5a3a22');
      }
    }
    ctx.strokeStyle = '#4a3226'; ctx.lineWidth = 4;
    ctx.strokeRect(wx, 296, 82, 62);
  }
  // door with curtain
  rr(ctx, 314, 292, 28, 76, 3, '#4a3226');
  rr(ctx, 317, 295, 22, 40, 2, '#a83c32');
  for (let i = 0; i < 4; i++) line(ctx, 321 + i * 5, 296, 321 + i * 5, 334, 'rgba(0,0,0,.3)', 2);
  circ(ctx, 337, 338, 3, '#e8b34b');

  // Vertical neon signs
  for (const [x, chars, color] of [[186, '面馆', '#ff7a59'], [452, '旅店', '#59d8c9']]) {
    rr(ctx, x, 196, 30, 84, 6, '#1d2733');
    ctx.strokeStyle = color; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.roundRect(x, 196, 30, 84, 6); ctx.stroke();
    glow(ctx, x + 15, 238, 46, color === '#ff7a59' ? 'rgba(255,110,80,.16)' : 'rgba(80,220,200,.16)');
    txt(ctx, chars[0], x + 15, 218, 22, color);
    txt(ctx, chars[1], x + 15, 252, 22, color);
  }

  // String of lanterns across the street (mutation: hero lantern colour)
  ctx.strokeStyle = 'rgba(15,12,20,.8)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, 128); ctx.quadraticCurveTo(320, 176, 640, 120); ctx.stroke();
  const lanternSpots = [[52, 138], [140, 150], [232, 156], [328, 157], [424, 152], [516, 142], [600, 130]];
  lanternSpots.forEach(([x, y], i) => {
    if (i === 1) lantern(ctx, x, y + 16, 21, mut('lantern') ? '#1f9e8f' : '#d63c2f', t, i);
    else lantern(ctx, x, y + 13, 15, i % 2 ? '#e8873a' : '#d63c2f', t, i * 1.7);
  });

  // Street: wet cobblestones, puddles, reflections
  ctx.fillStyle = grad(ctx, 0, 364, 0, H, [[0, '#4a4258'], [1, '#2c2838']]);
  ctx.fillRect(0, 364, W, H - 364);
  const cob = rng(99);
  for (let row = 0; row < 5; row++) {
    const y = 372 + row * 22, h = 13 + row * 2.5;
    for (let i = 0; i < 14; i++) {
      const x = i * 48 + (row % 2) * 24 - 12 + cob() * 6;
      ell(ctx, x, y, 21, h / 2, `rgba(${86 + cob() * 30},${78 + cob() * 24},${102 + cob() * 26},.85)`);
      ell(ctx, x - 5, y - 2, 9, 2.6, 'rgba(255,255,255,.10)');
    }
  }
  for (const [x, y, rx] of [[150, 438, 74], [420, 452, 92], [560, 420, 52]]) {
    ell(ctx, x, y, rx, 13, 'rgba(120,170,205,.34)');
    ell(ctx, x - rx * 0.3, y - 2, rx * 0.4, 4, 'rgba(255,205,130,.4)');
    ctx.strokeStyle = 'rgba(200,230,250,.5)'; ctx.lineWidth = 1.6;
    const ripple = (t * 0.7 + x) % 1;
    ctx.beginPath(); ctx.ellipse(x + 18, y + 2, 6 + ripple * 20, 2 + ripple * 5, 0, 0, Math.PI * 2); ctx.stroke();
  }
  // reflected lantern streaks
  for (const [x, c] of [[140, 'rgba(214,60,47,.4)'], [328, 'rgba(255,200,110,.45)'], [516, 'rgba(232,135,58,.4)']]) {
    ctx.fillStyle = c;
    for (let i = 0; i < 5; i++) ctx.fillRect(x - 9 + (i % 2) * 5, 384 + i * 15, 14 - i * 1.6, 6);
  }

  // Foreground props: crates, barrels, plants, scooter, cat, bins
  crate(ctx, 26, 330, 38, '#9a6b3f'); crate(ctx, 66, 338, 30, '#b07c48'); crate(ctx, 34, 296, 32, '#8a5f36');
  for (const [x, y] of [[112, 344], [140, 350]]) {
    rr(ctx, x, y, 26, 34, 6, '#7a4a2e');
    line(ctx, x, y + 10, x + 26, y + 10, '#4a2c18', 3);
    line(ctx, x, y + 24, x + 26, y + 24, '#4a2c18', 3);
    ell(ctx, x + 13, y + 2, 13, 4, '#96603a');
  }
  plant(ctx, 196, 352, 34); plant(ctx, 470, 356, 30); plant(ctx, 606, 348, 36);
  // scooter
  circ(ctx, 540, 386, 15, '#22262e'); circ(ctx, 540, 386, 6, '#8b95a1');
  circ(ctx, 596, 386, 15, '#22262e'); circ(ctx, 596, 386, 6, '#8b95a1');
  poly(ctx, [[536, 384], [556, 350], [584, 350], [598, 384], [578, 384], [570, 366], [552, 384]], '#3f7f8c');
  rr(ctx, 548, 340, 34, 10, 5, '#2c2c34');
  line(ctx, 588, 352, 600, 330, '#39424e', 5);
  circ(ctx, 602, 328, 6, '#39424e');
  circ(ctx, 606, 342, 7, '#ffe6a8'); glow(ctx, 606, 342, 26, 'rgba(255,230,168,.3)');
  rr(ctx, 516, 330, 26, 24, 4, '#c8552f');
  // cat on the crate
  ell(ctx, 50, 290, 17, 11, '#2e2a33');
  circ(ctx, 64, 282, 9, '#2e2a33');
  poly(ctx, [[57, 276], [59, 266], [64, 274]], '#2e2a33');
  poly(ctx, [[65, 274], [71, 266], [72, 277]], '#2e2a33');
  circ(ctx, 61, 282, 1.8, '#ffd98a'); circ(ctx, 68, 282, 1.8, '#ffd98a');
  ctx.strokeStyle = '#2e2a33'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(34, 292);
  ctx.quadraticCurveTo(18, 286, 22, 268 + Math.sin(t * 2.2) * 3); ctx.stroke();
  // bins + umbrella stand
  rr(ctx, 584, 300, 30, 44, 4, '#3f6b57');
  rr(ctx, 580, 294, 38, 9, 4, '#33584a');
  rr(ctx, 248, 356, 20, 30, 3, '#5a4a6b');
  line(ctx, 254, 358, 246, 322, '#8a2f3a', 4);
  poly(ctx, [[246, 322], [232, 348], [258, 346]], '#c8434f');
  line(ctx, 262, 358, 268, 326, '#2f5a6b', 4);
  poly(ctx, [[268, 326], [256, 350], [280, 348]], '#3f8ca8');

  // Bicycle (mutation: frame colour)
  const bike = mut('bike') ? '#e5639e' : '#3f8fd2';
  circ(ctx, 398, 414, 24, 'rgba(0,0,0,0)');
  ctx.strokeStyle = '#20242e'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(398, 414, 24, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(468, 414, 24, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(200,210,220,.5)'; ctx.lineWidth = 1.4;
  for (const cx of [398, 468]) for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3;
    line(ctx, cx, 414, cx + Math.cos(a) * 22, 414 + Math.sin(a) * 22, 'rgba(200,210,220,.45)', 1.4);
  }
  line(ctx, 398, 414, 428, 380, bike, 6);
  line(ctx, 428, 380, 460, 382, bike, 6);
  line(ctx, 460, 382, 468, 414, bike, 6);
  line(ctx, 428, 380, 436, 414, bike, 6);
  line(ctx, 436, 414, 398, 414, bike, 5);
  line(ctx, 436, 414, 460, 382, bike, 5);
  circ(ctx, 436, 414, 7, '#39424e');
  line(ctx, 428, 380, 424, 368, '#39424e', 4);
  rr(ctx, 410, 362, 26, 8, 4, '#4a3226');
  line(ctx, 460, 382, 466, 364, '#39424e', 4);
  ctx.strokeStyle = '#39424e'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(470, 362, 9, Math.PI * 0.9, Math.PI * 2.1); ctx.stroke();
  // basket with baguettes
  poly(ctx, [[470, 378], [498, 378], [493, 402], [475, 402]], '#b07c48');
  for (let i = 0; i < 4; i++) line(ctx, 474 + i * 7, 380, 470 + i * 7, 400, 'rgba(90,55,20,.6)', 2);
  ell(ctx, 482, 366, 5, 15, '#e0aa5e', 0.35);
  ell(ctx, 492, 368, 5, 14, '#d19a4a', 0.5);

  // Traffic cone (mutation: appears only on the mutated panel)
  if (mut('cone')) {
    ell(ctx, 150, 442, 26, 7, 'rgba(0,0,0,.35)');
    poly(ctx, [[150, 392], [168, 440], [132, 440]], '#e86a2a');
    poly(ctx, [[141, 416], [159, 416], [163, 428], [137, 428]], '#f4f0e6');
    rr(ctx, 126, 438, 48, 8, 3, '#c8541e');
    circ(ctx, 150, 394, 4, '#f28a4a');
  }

  // Rain streaks + drifting mist (identical on both panels)
  ctx.strokeStyle = 'rgba(190,220,240,.34)';
  ctx.lineWidth = 1.6;
  const rain = rng(7);
  ctx.beginPath();
  for (let i = 0; i < 90; i++) {
    const x = (rain() * (W + 80) + t * 60) % (W + 80) - 40;
    const y = (rain() * H + t * 340) % H;
    ctx.moveTo(x, y);
    ctx.lineTo(x - 4, y + 15);
  }
  ctx.stroke();
  for (const [x, y] of [[120, 356], [420, 348], [590, 360]])
    ell(ctx, x + Math.sin(t * 0.4 + x) * 8, y, 90, 12, 'rgba(220,232,242,.10)');
}
