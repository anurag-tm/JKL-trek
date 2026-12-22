const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../server/index.cjs');

test('publish and retrieve a trail', async () => {
  const service = createApp(':memory:');
  const server = service.app.listen(0, '127.0.0.1');
  await new Promise(resolve => server.once('listening', resolve));
  const url = 'http://127.0.0.1:' + server.address().port + '/api/trails';
  try {
    const points = [{ lat: 34, lng: 75 }, { lat: 34.01, lng: 75 }];
    const result = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Ridge', points }) });
    assert.equal(result.status, 201);
    const list = await (await fetch(url)).json();
    assert.equal(list[0].name, 'Ridge');
    assert.equal(list[0].points.length, 2);
    const invalid = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Bad', points: [{ lat: 100, lng: 0 }] }) });
    assert.equal(invalid.status, 400);
  } finally {
    await new Promise(resolve => server.close(resolve));
    service.close();
  }
});
