const test = require('node:test');
const assert = require('node:assert');
const R = require('../web/route-core.js');

// Walk from a start point by a list of [bearingDegrees, metres] legs.
function path(legs, start = { lat: 33.0, lng: 75.0 }) {
  const pts = [start];
  let cur = start;
  for (const [brg, metres] of legs) {
    const steps = Math.ceil(metres / 5);
    for (let i = 0; i < steps; i++) {
      const d = metres / steps, rad = Math.PI / 180;
      cur = {
        lat: cur.lat + (d * Math.cos(brg * rad)) / 111320,
        lng: cur.lng + (d * Math.sin(brg * rad)) / (111320 * Math.cos(cur.lat * rad))
      };
      pts.push(cur);
    }
  }
  return pts;
}

test('straight trail has no turns', () => {
  assert.deepStrictEqual(R.turns(path([[0, 500]])), []);
});

test('right then left turns are found at the bend', () => {
  const t = R.turns(path([[0, 200], [90, 200], [0, 200]]));
  assert.strictEqual(t.length, 2);
  assert.strictEqual(t[0].dir, 'right');
  assert.strictEqual(t[0].kind, 'turn');
  assert.ok(Math.abs(t[0].at - 200) <= 20, 'first bend near 200 m, got ' + t[0].at);
  assert.strictEqual(t[1].dir, 'left');
  assert.ok(Math.abs(t[1].at - 400) <= 20, 'second bend near 400 m, got ' + t[1].at);
});

test('gentle and hairpin bends are classed', () => {
  const slight = R.turns(path([[0, 200], [45, 200]]));
  assert.strictEqual(slight.length, 1);
  assert.strictEqual(slight[0].kind, 'slight');
  assert.strictEqual(slight[0].dir, 'right');
  const hairpin = R.turns(path([[0, 200], [200, 200]]));
  assert.strictEqual(hairpin.length, 1);
  assert.strictEqual(hairpin[0].kind, 'sharp');
});

test('small GPS wobble is ignored', () => {
  const legs = [];
  for (let i = 0; i < 20; i++) legs.push([i % 2 ? 10 : 350, 25]);
  assert.deepStrictEqual(R.turns(path(legs)), []);
});
