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

// ---- Session history -------------------------------------------------------
// Ring buffer of recent sessions, persisted in localStorage. Pure helpers here,
// storage wiring in the app.

export const HISTORY_LIMIT = 20;

export function historyKey() {
  return 'typeforge_history';
}

// Build one history record from a completed session. `score` is the headline
// number for the mode (WPM for typing modes, word count for Falling Words).
export function makeHistoryRecord({ mode, subOption, score, accuracy, elapsedSec, at = Date.now() }) {
  return {
    mode,
    subOption: subOption === undefined || subOption === null ? '' : String(subOption),
    score: Math.round(score),
    accuracy: Math.round(accuracy),
    elapsedSec: Math.round(elapsedSec * 10) / 10,
    at
  };
}

// Parse stored history; tolerate corrupt/legacy data by falling back to [].
export function loadHistory(storage) {
  let data;
  try {
    data = JSON.parse(storage.getItem(historyKey()) || 'null');
  } catch {
    return [];
  }
  if (!Array.isArray(data)) return [];
  return data.filter(r => r && typeof r === 'object' && typeof r.score === 'number');
}

// Prepend a record and cap the list at HISTORY_LIMIT. Returns the new list.
export function addHistoryRecord(list, record) {
  return [record, ...list].slice(0, HISTORY_LIMIT);
}

export function saveHistory(storage, list) {
  try {
    storage.setItem(historyKey(), JSON.stringify(list));
    return true;
  } catch {
    return false;
  }
}

// Personal-best status within history: true when `score` strictly beats every
// prior record in the same mode (subOption ignored — any difficulty counts).
export function isHistoryBest(list, mode, score) {
  return !list.some(r => r.mode === mode && r.score >= score);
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
