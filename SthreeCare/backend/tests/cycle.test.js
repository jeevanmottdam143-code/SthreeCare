const test = require('node:test');
const assert = require('node:assert');
const { computeStats } = require('../utils/cycle');
const { toContents } = require('../services/geminiService');

const rec = (s, e) => ({ startDate: s, endDate: e });

test('no records -> no estimate', () => {
  const s = computeStats([]);
  assert.strictEqual(s.nextPeriodEstimate, null);
  assert.strictEqual(s.averageCycleLength, null);
});

test('single record uses default cycle length', () => {
  const s = computeStats([rec('2026-01-01')], 30);
  assert.strictEqual(s.cycleLengthUsed, 30);
  assert.strictEqual(s.nextPeriodEstimate.toISOString().slice(0, 10), '2026-01-31');
});

test('average cycle length and next period from several records', () => {
  const s = computeStats([rec('2026-01-01', '2026-01-05'), rec('2026-01-29', '2026-02-02'), rec('2026-02-26')]);
  assert.strictEqual(s.averageCycleLength, 28);
  assert.strictEqual(s.averagePeriodLength, 5);
  assert.strictEqual(s.nextPeriodEstimate.toISOString().slice(0, 10), '2026-03-26');
});

test('implausible gaps are ignored', () => {
  const s = computeStats([rec('2026-01-01'), rec('2026-01-05')]);
  assert.strictEqual(s.averageCycleLength, null);
});

test('gemini history mapping', () => {
  const c = toContents([{ role: 'assistant', text: 'hi' }, { role: 'user', text: 'q' }], 'next');
  assert.deepStrictEqual(c.map((x) => x.role), ['model', 'user', 'user']);
});
