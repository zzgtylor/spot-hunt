// Level-select map: one card per level, each thumbnail painted live by the
// level's own scene painter (original panel, frozen at a flattering moment),
// plus stars / best time / best score from localStorage.
const STORAGE_KEY = 'spot-hunt-progress-v1';

export function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

export function saveResult(levelId, { stars, seconds, score }) {
  const progress = loadProgress();
  const prev = progress[levelId] || { stars: 0, bestSeconds: null, bestScore: 0 };
  progress[levelId] = {
    stars: Math.max(prev.stars, stars),
    bestSeconds: prev.bestSeconds == null ? seconds : Math.min(prev.bestSeconds, seconds),
    bestScore: Math.max(prev.bestScore, score),
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch { /* private mode: progress simply does not persist */ }
  return progress[levelId];
}

export function formatTime(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function starRow(stars) {
  return [1, 2, 3].map((i) => `<span class="${i <= stars ? 'on' : ''}">★</span>`).join('');
}

export function renderLevelMap(container, levels, onPick, progressOverride = null) {
  const progress = progressOverride || loadProgress();
  container.innerHTML = '';
  levels.forEach((level, index) => {
    const record = progress[level.id];
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'level-card';
    card.style.setProperty('--card-accent', level.accent);
    card.setAttribute('aria-label', `开始第 ${index + 1} 关：${level.name}`);

    const thumbWrap = document.createElement('span');
    thumbWrap.className = 'level-card-thumb';
    const thumb = document.createElement('canvas');
    thumb.width = 640;
    thumb.height = 480;
    level.draw(thumb.getContext('2d'), 2.4 + index * 1.7, () => false);
    const badge = document.createElement('span');
    badge.className = 'level-badge';
    badge.textContent = `第 ${index + 1} 关`;
    const play = document.createElement('span');
    play.className = 'level-play';
    play.textContent = record ? '▶ 再玩一次' : '▶ 开始找茬';
    thumbWrap.append(thumb, badge, play);

    const body = document.createElement('div');
    body.className = 'level-card-body';
    body.innerHTML = `
      <h3>${index + 1}. ${level.name}<small>${level.en}</small></h3>
      <p>${level.tagline} · 7 处不同</p>
      <div class="level-card-meta">
        <span class="stars">${starRow(record ? record.stars : 0)}</span>
        ${record
          ? `<span class="best">最佳 ${formatTime(record.bestSeconds)} · ${record.bestScore} 分</span>`
          : '<span class="best none">尚未通关</span>'}
      </div>`;

    card.append(thumbWrap, body);
    card.addEventListener('click', () => onPick(index));
    container.append(card);
  });
}
