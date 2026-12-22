const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const acorn = require('acorn');

test('startup scripts parse as ES5 for older Android WebViews', () => {
  for (const file of ['polyfills.js', 'app.compat.js', 'route-core.compat.js', 'vendor/leaflet/leaflet.js']) {
    assert.doesNotThrow(() => acorn.parse(fs.readFileSync('web/' + file, 'utf8'), {
      ecmaVersion: 5, allowReserved: true
    }), file);
  }
});
