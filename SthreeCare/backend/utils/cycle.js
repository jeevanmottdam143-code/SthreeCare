const DAY = 86400000;

// Estimates only. Not a medical guarantee.
function computeStats(records, defaultCycle = 28) {
  const sorted = [...records].sort((a, b) => new Date(a.startDate) - new Date(b.startDate));
  const cycles = [];
  for (let i = 1; i < sorted.length; i++) {
    const diff = Math.round((new Date(sorted[i].startDate) - new Date(sorted[i - 1].startDate)) / DAY);
    if (diff >= 15 && diff <= 90) cycles.push(diff);
  }
  const recent = cycles.slice(-6);
  const averageCycleLength = recent.length ? Math.round(recent.reduce((a, b) => a + b, 0) / recent.length) : null;
  const durations = sorted.filter((r) => r.endDate).map((r) => Math.round((new Date(r.endDate) - new Date(r.startDate)) / DAY) + 1);
  const averagePeriodLength = durations.length ? Math.round(durations.reduce((a, b) => a + b, 0) / durations.length) : null;
  const cycleUsed = averageCycleLength || defaultCycle;
  let nextPeriodEstimate = null;
  if (sorted.length) {
    nextPeriodEstimate = new Date(new Date(sorted[sorted.length - 1].startDate).getTime() + cycleUsed * DAY);
  }
  return {
    averageCycleLength,
    averagePeriodLength,
    cycleLengthUsed: cycleUsed,
    basedOnCycles: recent.length,
    nextPeriodEstimate,
    disclaimer: 'Predictions are estimates, not medical guarantees.',
  };
}
module.exports = { computeStats };
