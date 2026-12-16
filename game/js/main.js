// Spot Hunt — game engine: state, timer, scoring, input, overlays, render loop.
// Both panels are painted from the same scene function; the right panel passes
// a mutation predicate so exactly the level's 7 differences appear.
import { LEVELS } from './scenes/index.js';
import { Effects, drawFoundRing, drawCrosshair } from './engine/effects.js';
import { renderLevelMap, saveResult, loadProgress, formatTime } from './ui/level-map.js';
import { sound } from './audio/sound.js';

const $ = (id) => document.getElementById(id);
const canvases = [$('canvas-a'), $('canvas-b')];
const panels = [$('panel-a'), $('panel-b')];
for (const canvas of canvases) {
  canvas.width = 1280;   // 2x backing store for crisp lines
  canvas.height = 960;
}
const contexts = canvases.map((c) => c.getContext('2d'));
const effects = new Effects();

const state = {
  levelIndex: 0,
  found: new Set(),
  score: 0,
  combo: 0,
  bestCombo: 0,
  misses: 0,
  hintsLeft: 3,
  hintsUsed: 0,
  elapsed: 0,          // seconds, penalty included
  penalty: 0,
  playing: false,
  paused: false,
  finished: false,
  lastFindAt: -99,
  crosshair: { panel: 1, x: 320, y: 240, visible: false },
  shotMode: null,
};

const level = () => LEVELS[state.levelIndex];
const now = () => performance.now() / 1000;

let toastTimer = 0;
function toast(message, bad = false) {
  const el = $('toast');
  el.textContent = message;
  el.classList.toggle('bad', bad);
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 1900);
}

function updateHud() {
  $('hud-level').textContent = `${state.levelIndex + 1}. ${level().name}`;
  $('hud-found').textContent = `${state.found.size} / ${level().diffs.length}`;
  $('hud-time').textContent = formatTime(state.elapsed);
  $('hud-score').textContent = state.score;
  $('versus-count').textContent = level().diffs.length - state.found.size;
  $('hint-count').textContent = `×${state.hintsLeft}`;
  $('hud-progress').style.width = `${state.found.size / level().diffs.length * 100}%`;
  const comboEl = $('hud-combo');
  comboEl.textContent = state.combo >= 2 ? `🔥 连击 ×${state.combo}` : '';
  comboEl.classList.toggle('show', state.combo >= 2);
  const pips = $('hud-pips');
  if (pips.childElementCount !== level().diffs.length) {
    pips.innerHTML = level().diffs.map(() => '<i></i>').join('');
  }
  [...pips.children].forEach((pip, i) => pip.classList.toggle('on', i < state.found.size));
  const record = loadProgress()[level().id];
  $('foot-best').textContent = record
    ? `本关最佳 ${formatTime(record.bestSeconds)} · ${record.bestScore} 分 · ${'★'.repeat(record.stars)}`
    : '';
}

function showOverlay(id) {
  for (const name of ['overlay-map', 'overlay-pause', 'overlay-victory']) {
    $(name).hidden = name !== id;
  }
}

function startLevel(index) {
  state.levelIndex = index;
  state.found = new Set();
  state.score = 0;
  state.combo = 0;
  state.bestCombo = 0;
  state.misses = 0;
  state.hintsLeft = 3;
  state.hintsUsed = 0;
  state.elapsed = 0;
  state.penalty = 0;
  state.playing = true;
  state.paused = false;
  state.finished = false;
  state.lastFindAt = -99;
  effects.clear();
  showOverlay(null);
  updateHud();
}

function openMap(demoProgress = null) {
  state.paused = true;
  renderLevelMap($('level-cards'), LEVELS, (index) => {
    sound.click();
    startLevel(index);
  }, demoProgress);
  showOverlay('overlay-map');
}

function accuracy() {
  const clicks = state.found.size + state.misses;
  return clicks === 0 ? 1 : state.found.size / clicks;
}

function finishLevel() {
  state.finished = true;
  state.playing = false;
  const seconds = Math.floor(state.elapsed);
  const timeBonus = Math.max(0, Math.round((level().par * 1.6 - seconds) * 2));
  state.score += timeBonus;
  let stars = 1;
  if (seconds <= level().par) stars += 1;
  if (accuracy() >= 0.8 && state.hintsUsed <= 1) stars += 1;
  if (!state.shotMode) saveResult(level().id, { stars, seconds, score: state.score });
  sound.victory();
  $('victory-stars').innerHTML = [1, 2, 3]
    .map((i) => `<span class="${i <= stars ? 'on' : ''}">★</span>`).join('');
  $('victory-level').textContent =
    `${level().name} · ${level().en} — 7 处不同全部找到${timeBonus ? `，时间奖励 +${timeBonus}` : ''}`;
  $('victory-time').textContent = formatTime(seconds);
  $('victory-accuracy').textContent = `${Math.round(accuracy() * 100)}%`;
  $('victory-combo').textContent = `×${Math.max(1, state.bestCombo)}`;
  $('victory-score').textContent = state.score;
  $('victory-list').innerHTML = level().diffs
    .map((d) => `<li><span class="tag">${d.type}</span>${d.label}</li>`).join('');
  $('btn-next').textContent = state.levelIndex < LEVELS.length - 1 ? '下一关 →' : '☰ 回到选关';
  updateHud();
  showOverlay('overlay-victory');
}

function guess(panel, x, y) {
  if (!state.playing || state.paused || state.finished) return false;
  sound.unlock();
  const hit = level().diffs
    .filter((d) => !state.found.has(d.id))
    .map((d) => ({ d, dist: Math.hypot(d.x - x, d.y - y) }))
    .filter(({ d, dist }) => dist <= d.r)
    .sort((a, b) => a.dist - b.dist)[0];
  if (hit) {
    const t = now();
    state.combo = t - state.lastFindAt <= 9 ? state.combo + 1 : 1;
    state.lastFindAt = t;
    state.bestCombo = Math.max(state.bestCombo, state.combo);
    const points = 100 + (state.combo - 1) * 25;
    state.score += points;
    state.found.add(hit.d.id);
    effects.found(hit.d, t);
    sound.found(state.combo);
    toast(`✓ ${hit.d.label}　+${points}${state.combo >= 2 ? `　连击 ×${state.combo}` : ''}`);
    updateHud();
    if (state.found.size === level().diffs.length) {
      setTimeout(finishLevel, 750);
    }
    return true;
  }
  state.misses += 1;
  state.combo = 0;
  state.penalty += 5;
  state.elapsed += 5;
  state.score = Math.max(0, state.score - 30);
  effects.miss(x, y, panel, now());
  sound.miss();
  panels[panel].classList.remove('shake');
  void panels[panel].offsetWidth;
  panels[panel].classList.add('shake');
  toast('✗ 这里没有不同，+5 秒', true);
  updateHud();
  return false;
}

function useHint() {
  if (!state.playing || state.paused || state.finished) return;
  if (state.hintsLeft <= 0) {
    toast('提示已经用完了', true);
    return;
  }
  const remaining = level().diffs.filter((d) => !state.found.has(d.id));
  if (!remaining.length) return;
  const diff = remaining[Math.floor(Math.random() * remaining.length)];
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - 50);
  effects.showHint(diff, now());
  sound.hint();
  toast('💡 看金色光圈的位置');
  updateHud();
}

function togglePause(force) {
  if (!state.playing || state.finished) return;
  state.paused = force !== undefined ? force : !state.paused;
  showOverlay(state.paused ? 'overlay-pause' : null);
  $('btn-pause').textContent = state.paused ? '▶ 继续' : '⏸ 暂停';
}

// ---- Pointer input ----
canvases.forEach((canvas, panel) => {
  canvas.addEventListener('pointerdown', (event) => {
    const rect = canvas.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width * 640;
    const y = (event.clientY - rect.top) / rect.height * 480;
    state.crosshair = { panel, x, y, visible: false };
    guess(panel, x, y);
  });
});

// ---- Keyboard input ----
document.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'h') { useHint(); return; }
  if (key === 'p') { togglePause(); return; }
  if (key === 'r') { startLevel(state.levelIndex); return; }
  if (key === 'm') { toggleSound(); return; }
  if (key === 'escape') {
    if (!$('overlay-map').hidden) { state.paused = false; showOverlay(null); }
    else openMap();
    return;
  }
  if (!state.playing || state.paused) return;
  const step = event.shiftKey ? 48 : 18;
  const cross = state.crosshair;
  if (event.key.startsWith('Arrow')) {
    event.preventDefault();
    cross.visible = true;
    if (event.key === 'ArrowLeft') cross.x = Math.max(8, cross.x - step);
    if (event.key === 'ArrowRight') cross.x = Math.min(632, cross.x + step);
    if (event.key === 'ArrowUp') cross.y = Math.max(8, cross.y - step);
    if (event.key === 'ArrowDown') cross.y = Math.min(472, cross.y + step);
  } else if (key === 'tab') {
    event.preventDefault();
    cross.panel = 1 - cross.panel;
    cross.visible = true;
    canvases[cross.panel].focus();
  } else if ((event.key === ' ' || event.key === 'Enter') && cross.visible) {
    event.preventDefault();
    guess(cross.panel, cross.x, cross.y);
  }
});

// ---- Buttons ----
function toggleSound() {
  const muted = sound.toggleMute();
  $('btn-sound').textContent = muted ? '♪̶' : '♪';
  $('btn-sound').setAttribute('aria-pressed', String(!muted));
  if (!muted) sound.click();
}
$('btn-hint').addEventListener('click', useHint);
$('btn-pause').addEventListener('click', () => togglePause());
$('btn-restart').addEventListener('click', () => { sound.click(); startLevel(state.levelIndex); });
$('btn-map').addEventListener('click', () => { sound.click(); openMap(); });
$('btn-sound').addEventListener('click', toggleSound);
$('btn-resume').addEventListener('click', () => togglePause(false));
$('btn-pause-restart').addEventListener('click', () => startLevel(state.levelIndex));
$('btn-pause-map').addEventListener('click', () => openMap());
$('btn-again').addEventListener('click', () => startLevel(state.levelIndex));
$('btn-victory-map').addEventListener('click', () => openMap());
$('btn-next').addEventListener('click', () => {
  if (state.levelIndex < LEVELS.length - 1) startLevel(state.levelIndex + 1);
  else openMap();
});

// ---- Render loop ----
let lastTick = now();
let hudSecond = -1;
function frame() {
  const t = now();
  const dt = Math.min(0.1, t - lastTick);
  lastTick = t;
  if (state.playing && !state.paused && !state.shotMode) {
    state.elapsed += dt;
    if (Math.floor(state.elapsed) !== hudSecond) {
      hudSecond = Math.floor(state.elapsed);
      $('hud-time').textContent = formatTime(state.elapsed);
      if (state.combo > 0 && t - state.lastFindAt > 9) {
        state.combo = 0;
        updateHud();
      }
    }
  }
  const sceneT = t;
  contexts.forEach((ctx, panel) => {
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    level().draw(ctx, sceneT, (id) => panel === 1);
    for (const diff of level().diffs) {
      if (state.found.has(diff.id)) drawFoundRing(ctx, diff, sceneT);
    }
    effects.draw(ctx, panel, t);
    if (state.crosshair.visible && state.crosshair.panel === panel) {
      drawCrosshair(ctx, state.crosshair.x, state.crosshair.y, sceneT);
    }
  });
  requestAnimationFrame(frame);
}

// ---- Screenshot staging (?shot=cover|map|farm|victory) ----
// Deterministic mid-game states for the entry screenshots; the timer is
// frozen and nothing is written to localStorage in shot mode.
function stageShot(mode) {
  state.shotMode = mode;
  if (mode === 'cover' || mode === 'play' || mode === 'start') {
    startLevel(0);
    state.shotMode = mode;
    for (const id of ['lantern', 'sign', 'cone']) state.found.add(id);
    state.score = 375;
    state.combo = 3;
    state.bestCombo = 3;
    state.elapsed = 42;
    toast('✓ 多了一个路锥　+150　连击 ×3');
  } else if (mode === 'map') {
    startLevel(0);
    state.shotMode = mode;
    openMap({
      street: { stars: 3, bestSeconds: 58, bestScore: 940 },
      station: { stars: 2, bestSeconds: 96, bestScore: 760 },
      farm: { stars: 3, bestSeconds: 71, bestScore: 1010 },
    });
  } else if (mode === 'farm') {
    startLevel(2);
    state.shotMode = mode;
    for (const id of ['sign', 'tractor']) state.found.add(id);
    state.score = 250;
    state.combo = 2;
    state.bestCombo = 2;
    state.elapsed = 57;
    toast('✓ 拖拉机换了颜色　+125　连击 ×2');
  } else if (mode === 'victory' || mode === 'end') {
    startLevel(3);
    state.shotMode = mode;
    for (const diff of level().diffs) state.found.add(diff.id);
    state.score = 875;
    state.bestCombo = 5;
    state.misses = 1;
    state.elapsed = 83;
    finishLevel();
  }
  updateHud();
}

const shot = new URLSearchParams(location.search).get('shot');
if (shot) stageShot(shot);
else startLevel(0);
requestAnimationFrame(frame);

// Small public API: handy for automated smoke tests and curious players.
window.SpotHunt = {
  levels: LEVELS.map((l) => ({ id: l.id, name: l.name, diffs: l.diffs })),
  state: () => ({
    level: level().id,
    found: [...state.found],
    score: state.score,
    misses: state.misses,
    elapsed: Math.floor(state.elapsed),
    playing: state.playing,
    finished: state.finished,
  }),
  startLevel,
  guessAt: (x, y, panel = 1) => guess(panel, x, y),
};
