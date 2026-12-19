const test = require('node:test');
const assert = require('node:assert/strict');
const frameBudget = require('./budget.js');

test('at 60 FPS, the example leaves 2.17 ms of headroom', () => {
  const result = frameBudget(60, [2.2, 3.8, 4.4, 2.6, 1.5]);
  assert.equal(result.total, 14.5);
  assert.equal(result.remaining.toFixed(2), '2.17');
  assert.equal(result.fps.toFixed(1), '69.0');
  assert.equal(result.marker, 1);
  assert.ok(Math.abs(result.utilization - 0.87) < Number.EPSILON);
});

test('an overrun fits the chart and moves the target line', () => {
  const result = frameBudget(100, [4, 12]);
  assert.equal(result.remaining, -6);
  assert.equal(result.marker, 0.625);
  assert.deepEqual(result.segments, [0.25, 0.75]);
});

test('exact fit and an empty workload are distinct', () => {
  assert.equal(frameBudget(125, [3, 5]).remaining, 0);
  const empty = frameBudget(60, [0, 0]);
  assert.equal(empty.fps, null);
  assert.equal(empty.utilization, 0);
  assert.deepEqual(empty.segments, [0, 0]);
});

test('reject invalid frame rates and pass times', () => {
  for (const target of [NaN, 0, -60, 59.5, 1001]) assert.throws(() => frameBudget(target, [5]), RangeError);
  for (const times of [[], [-1], [NaN], [Infinity], [1001], ['1']]) assert.throws(() => frameBudget(60, times), RangeError);
});
