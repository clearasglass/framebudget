// Add only non-overlapping intervals from the same frame.
function frameBudget(target, times) {
  if (!Number.isInteger(target) || target < 1 || target > 1000) {
    throw new RangeError('Enter a whole target between 1 and 1000 FPS.');
  }
  if (!Array.isArray(times) || !times.length ||
      !times.every(ms => Number.isFinite(ms) && ms >= 0 && ms <= 1000)) {
    throw new RangeError('Enter each pass time between 0 and 1000 ms.');
  }
  const limit = 1000 / target;
  const total = times.reduce((sum, ms) => sum + ms, 0);
  const scale = Math.max(limit, total);
  return {
    limit, total, remaining: limit - total,
    fps: total === 0 ? null : 1000 / total,
    utilization: total / limit,
    marker: limit / scale,
    segments: times.map(ms => ms / scale)
  };
}

if (typeof module !== 'undefined') module.exports = frameBudget;
