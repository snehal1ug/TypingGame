// Pure logic shared by the standalone TypeForge app and Node regression tests.
export function calculateMetrics(typed, target, elapsedSec) {
  let correct = 0;
  let incorrect = 0;
  const comparedLength = Math.min(typed.length, target.length);
  for (let i = 0; i < comparedLength; i++) {
    if (typed[i] === target[i]) correct++;
    else incorrect++;
  }
  incorrect += typed.length - comparedLength;
  const minutes = Math.max(elapsedSec / 60, 0.001);
  return {
    wpm: Math.round((correct / 5) / minutes),
    rawWpm: Math.round((typed.length / 5) / minutes),
    cpm: Math.round(correct / minutes),
    accuracy: typed.length > 0 ? Math.round((correct / typed.length) * 100) : 100,
    progress: target.length > 0 ? Math.min(100, Math.round((typed.length / target.length) * 100)) : 0,
    correct,
    incorrect
  };
}

export function elapsedSeconds(startTime, now, pausedAccumMs, pauseStartedAt = null) {
  if (startTime === null || startTime === undefined) return 0;
  const effectiveNow = pauseStartedAt === null ? now : pauseStartedAt;
  return Math.max(0, (effectiveNow - startTime - pausedAccumMs) / 1000);
}

export function filterFallingWords(words, stageHeight, advanceWord = (word) => { word.y += word.speed; }) {
  const survivors = [];
  const missed = [];
  for (const word of words) {
    advanceWord(word);
    if (word.y > stageHeight - 30) missed.push(word);
    else survivors.push(word);
  }
  return { survivors, missed };
}

export function academyProgressKey(module) {
  return `typeforge_academy_progress_${module === 'pte' ? 'pte' : 'ielts'}`;
}

export function loadAcademyProgress(storage, module) {
  const key = academyProgressKey(module);
  let data;
  try {
    data = JSON.parse(storage.getItem(key) || 'null');
  } catch {
    data = null;
  }
  if (data && Array.isArray(data.cleared)) return data.cleared;

  // Preserve existing shared progress for both curricula on first upgrade.
  try {
    const legacy = JSON.parse(storage.getItem('typeforge_pte_progress') || 'null');
    const cleared = legacy && Array.isArray(legacy.cleared) ? legacy.cleared : [];
    try {
      storage.setItem(key, JSON.stringify({ cleared }));
    } catch { /* unavailable storage: retain the in-memory legacy progress */ }
    return cleared;
  } catch {
    return [];
  }
}
