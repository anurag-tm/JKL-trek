const test = require('node:test');
const assert = require('node:assert/strict');
const routes = require('../web/route-core.js');

test('distance, length and bearing use geographic coordinates', () => {
  const a = { lat: 0, lng: 0 }, b = { lat: 0, lng: 1 };
  assert.ok(Math.abs(routes.distance(a, b) - 111195) < 5);
  assert.equal(routes.bearing(a, b), 90);
  assert.equal(routes.length([a, b, a]), 2 * routes.distance(a, b));
});

test('progress reports remaining distance and distance from the trail', () => {
  const p = routes.progress([{ lat: 34, lng: 75 }, { lat: 34, lng: 75.02 }],
    { lat: 34.001, lng: 75.01 });
  assert.ok(p.offRoute > 100 && p.offRoute < 120);
  assert.ok(p.remaining > 900 && p.remaining < 950);
  assert.equal(p.nextIndex, 1);
});

test('destination ranking excludes distant endpoints and sorts by trail length', () => {
  const a = { lat: 34, lng: 75 }, b = { lat: 34, lng: 75.01 };
  const list = routes.nearby([
    { name: 'long', points: [a, b, a, b] },
    { name: 'far', points: [a, { lat: 35, lng: 75 }] },
    { name: 'short', points: [a, b] }
  ], b);
  assert.deepEqual(list.map(x => x.route.name), ['short', 'long']);
});

test('sampling retains endpoints and invalid fixes are rejected', () => {
  const points = Array.from({ length: 100 }, (_, i) => ({ lat: 34, lng: i / 10 }));
  const sampled = routes.sample(points, 10);
  assert.equal(sampled.length, 10);
  assert.deepEqual(sampled[0], points[0]);
  assert.deepEqual(sampled[9], points[99]);
  assert.equal(routes.validPoint({ lat: NaN, lng: 1 }), false);
  assert.equal(routes.validPoint({ lat: 91, lng: 1 }), false);
});
