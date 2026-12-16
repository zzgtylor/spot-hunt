// Transient canvas effects drawn over both panels: found rings with a check
// badge, expanding shockwaves, particle bursts, miss crosses and hint pulses.
import { circ, line } from './helpers.js';

export function drawFoundRing(ctx, diff, t) {
  const pulse = 1 + Math.sin(t * 3.2) * 0.045;
  const r = (diff.r - 6) * pulse;
  ctx.save();
  ctx.shadowColor = 'rgba(87,230,201,.9)';
  ctx.shadowBlur = 12;
  ctx.strokeStyle = '#57e6c9';
  ctx.lineWidth = 4.5;
  ctx.beginPath(); ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = 'rgba(255,255,255,.92)';
  ctx.lineWidth = 2;
  ctx.setLineDash([7, 6]);
  ctx.lineDashOffset = -t * 22;
  ctx.beginPath(); ctx.arc(diff.x, diff.y, r + 5, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  // check badge at the ring's upper right
  const bx = diff.x + r * 0.72, by = diff.y - r * 0.72;
  circ(ctx, bx, by, 11, '#1fae8c');
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(bx, by, 11, 0, Math.PI * 2); ctx.stroke();
  line(ctx, bx - 5, by + 0.5, bx - 1.5, by + 4.5, '#ffffff', 3);
  line(ctx, bx - 1.5, by + 4.5, bx + 5.5, by - 4.5, '#ffffff', 3);
  ctx.restore();
}

export class Effects {
  constructor() {
    this.bursts = [];   // {x, y, born, color, seeds}
    this.waves = [];    // {x, y, born}
    this.misses = [];   // {x, y, born, panel}
    this.hint = null;   // {diff, born}
  }

  found(diff, now) {
    this.waves.push({ x: diff.x, y: diff.y, born: now });
    const seeds = Array.from({ length: 26 }, (_, i) => ({
      angle: (i / 26) * Math.PI * 2 + Math.random() * 0.3,
      speed: 55 + Math.random() * 95,
      size: 2.4 + Math.random() * 3.4,
      color: ['#57e6c9', '#ffd98a', '#ff9a5c', '#ffffff'][i % 4],
    }));
    this.bursts.push({ x: diff.x, y: diff.y, born: now, seeds });
  }

  miss(x, y, panel, now) {
    this.misses.push({ x, y, panel, born: now });
  }

  showHint(diff, now) {
    this.hint = { diff, born: now };
  }

  clear() {
    this.bursts = [];
    this.waves = [];
    this.misses = [];
    this.hint = null;
  }

  draw(ctx, panel, now) {
    this.waves = this.waves.filter((w) => now - w.born < 0.65);
    for (const w of this.waves) {
      const p = (now - w.born) / 0.65;
      ctx.strokeStyle = `rgba(87,230,201,${0.85 * (1 - p)})`;
      ctx.lineWidth = 5 * (1 - p) + 1;
      ctx.beginPath(); ctx.arc(w.x, w.y, 14 + p * 58, 0, Math.PI * 2); ctx.stroke();
    }
    this.bursts = this.bursts.filter((b) => now - b.born < 0.9);
    for (const b of this.bursts) {
      const age = now - b.born;
      for (const s of b.seeds) {
        const dist = s.speed * age * (1 - age * 0.45);
        const x = b.x + Math.cos(s.angle) * dist;
        const y = b.y + Math.sin(s.angle) * dist + age * age * 90;
        ctx.globalAlpha = Math.max(0, 1 - age / 0.9);
        circ(ctx, x, y, s.size * (1 - age * 0.5), s.color);
      }
      ctx.globalAlpha = 1;
    }
    this.misses = this.misses.filter((m) => now - m.born < 0.8);
    for (const m of this.misses) {
      if (m.panel !== panel) continue;
      const p = (now - m.born) / 0.8;
      ctx.strokeStyle = `rgba(255,90,90,${1 - p})`;
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      const r = 13 + p * 6;
      line(ctx, m.x - r, m.y - r, m.x + r, m.y + r, ctx.strokeStyle, 5);
      line(ctx, m.x + r, m.y - r, m.x - r, m.y + r, ctx.strokeStyle, 5);
      ctx.beginPath(); ctx.arc(m.x, m.y, r + 7, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255,90,90,${0.5 * (1 - p)})`;
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }
    if (this.hint) {
      const age = now - this.hint.born;
      if (age > 2.6) {
        this.hint = null;
      } else {
        const { diff } = this.hint;
        const p = (age % 0.85) / 0.85;
        ctx.strokeStyle = `rgba(255,184,77,${0.95 * (1 - p * 0.55)})`;
        ctx.lineWidth = 4.5;
        ctx.beginPath();
        ctx.arc(diff.x, diff.y, diff.r - 2 + p * 20, 0, Math.PI * 2);
        ctx.stroke();
        circ(ctx, diff.x, diff.y, 4.5, 'rgba(255,184,77,.95)');
      }
    }
  }
}

export function drawCrosshair(ctx, x, y, t) {
  ctx.save();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2.6;
  ctx.shadowColor = 'rgba(0,0,0,.65)';
  ctx.shadowBlur = 5;
  const r = 17 + Math.sin(t * 4) * 1.6;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]])
    line(ctx, x + dx * (r + 3), y + dy * (r + 3), x + dx * (r + 11), y + dy * (r + 11), '#ffffff', 2.6);
  circ(ctx, x, y, 2.6, '#ffb84d');
  ctx.restore();
}
