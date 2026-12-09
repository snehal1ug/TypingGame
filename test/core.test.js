import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateMetrics,
  elapsedSeconds,
  filterFallingWords,
  academyProgressKey,
  loadAcademyProgress
} from '../src/typeforge-core.js';

test('metrics calculate correct, incorrect, WPM, accuracy, and progress', () => {
  assert.deepEqual(calculateMetrics('abX', 'abcd', 60), {
    wpm: 0, rawWpm: 1, cpm: 2, accuracy: 67, progress: 75,
    correct: 2, incorrect: 1
  });
});

test('metrics handle empty target and zero elapsed time', () => {
  const metrics = calculateMetrics('', '', 0);
  assert.equal(metrics.accuracy, 100);
  assert.equal(metrics.progress, 0);
  assert.equal(metrics.wpm, 0);
  assert.equal(calculateMetrics('abcd', 'abc', 10).incorrect, 1);
});

test('elapsed time uses monotonic values and excludes pause intervals', () => {
  assert.equal(elapsedSeconds(null, 5000, 0), 0);
  assert.equal(elapsedSeconds(1000, 11000, 0), 10);
  assert.equal(elapsedSeconds(1000, 20000, 3000), 16);
  assert.equal(elapsedSeconds(1000, 25000, 3000, 14000), 10);
});

test('falling-word update removes all misses without skipping survivors', () => {
  const words = [
    { id: 'miss-1', y: 470, speed: 10 },
    { id: 'miss-2', y: 480, speed: 10 },
    { id: 'stay', y: 100, speed: 10 }
  ];
  const result = filterFallingWords(words, 500);
  assert.deepEqual(result.missed.map(word => word.id), ['miss-1', 'miss-2']);
  assert.deepEqual(result.survivors.map(word => word.id), ['stay']);
  assert.equal(result.survivors[0].y, 110);
});

test('academy progress keys are isolated by module', () => {
  assert.notEqual(academyProgressKey('ielts'), academyProgressKey('pte'));
});

test('academy progress loads module save and migrates legacy save once', () => {
  const entries = new Map([
    [academyProgressKey('pte'), JSON.stringify({ cleared: ['pte-stage'] })],
    ['typeforge_pte_progress', JSON.stringify({ cleared: ['legacy-stage'] })]
  ]);
  const storage = {
    getItem: key => entries.get(key) ?? null,
    setItem: (key, value) => entries.set(key, value)
  };
  assert.deepEqual(loadAcademyProgress(storage, 'pte'), ['pte-stage']);
  assert.deepEqual(loadAcademyProgress(storage, 'ielts'), ['legacy-stage']);
  assert.deepEqual(JSON.parse(entries.get(academyProgressKey('ielts'))).cleared, ['legacy-stage']);
});

test('academy progress recovers from malformed storage', () => {
  const storage = { getItem: () => '{not json' };
  assert.deepEqual(loadAcademyProgress(storage, 'pte'), []);
});
