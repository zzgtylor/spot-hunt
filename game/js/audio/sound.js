// Tiny WebAudio synth: no audio files, every effect is an oscillator envelope.
let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur, type = 'sine', gain = 0.12, delay = 0, slideTo = null) {
  if (muted) return;
  const ac = ensure();
  if (!ac) return;
  const t0 = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  amp.gain.setValueAtTime(0, t0);
  amp.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export const sound = {
  unlock() { ensure(); },
  toggleMute() { muted = !muted; return muted; },
  get muted() { return muted; },
  found(combo = 1) {
    const base = 620 + Math.min(combo, 6) * 60;
    tone(base, 0.16, 'sine', 0.14);
    tone(base * 1.5, 0.22, 'sine', 0.11, 0.07);
    tone(base * 2, 0.3, 'triangle', 0.07, 0.14);
  },
  miss() { tone(180, 0.22, 'sawtooth', 0.05, 0, 110); },
  hint() { tone(880, 0.35, 'sine', 0.08, 0, 1320); },
  click() { tone(440, 0.06, 'triangle', 0.06); },
  victory() {
    [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, 0.32, 'triangle', 0.12, i * 0.13));
  },
};
