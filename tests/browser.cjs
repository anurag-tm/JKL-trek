const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const service = require('../server/index.cjs').createApp(':memory:');
const server = service.app;
(async () => {
  const listener = server.listen(0, '127.0.0.1');
  await new Promise(resolve => listener.once('listening', resolve));
  let browser;
  try {
    browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ||
      'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
    const context = await browser.newContext({ serviceWorkers: 'block', permissions: ['geolocation'],
      geolocation: { latitude: 34, longitude: 75 } });
    await context.addInitScript(() => {
      Object.defineProperty(navigator, 'canShare', { value: () => false });
      // Emulate APIs missing in older Android WebViews before the app loads.
      Promise.allSettled = undefined;
      Element.prototype.replaceChildren = undefined;
      Element.prototype.append = undefined;
      Blob.prototype.text = undefined;
      window.fetch = undefined;
    });
    await context.route('**/*', route => {
      const u = new URL(route.request().url());
      return u.hostname === '127.0.0.1' ? route.continue() : route.abort();
    });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto('http://127.0.0.1:' + listener.address().port);
    await page.waitForFunction(() => window.app && document.getElementById('loading').style.display === 'none');
    await page.locator('[data-tab="community"]').click();
    const gpx = '<?xml version="1.0"?><gpx><trk><trkseg>' +
      '<trkpt lat="34" lon="75"/><trkpt lat="34.01" lon="75"/></trkseg></trk></gpx>';
    page.once('dialog', d => d.accept('Test trail'));
    await page.locator('#gpx-input').setInputFiles({ name: 'test.gpx', mimeType: 'application/gpx+xml', buffer: Buffer.from(gpx) });
    await page.getByText('Test trail', { exact: true }).waitFor();
    await page.getByRole('button', { name: 'Live follow' }).click();
    await page.waitForFunction(() => document.getElementById('follow-status').textContent.includes('remaining'));
    assert.equal(await page.locator('#follow-panel').isVisible(), true);
    await page.getByRole('button', { name: 'Stop follow' }).click();
    assert.equal(await page.locator('#follow-panel').isVisible(), false);
    await page.locator('[data-tab="community"]').click();
    await page.evaluate(() => app.setDestination(34.01, 75));
    await page.getByText('Shortest matching trail', { exact: false }).waitFor();
    await page.locator('[data-tab="trail"]').click();
    await page.locator('#record-btn').click();
    await page.waitForFunction(() => app.track.points.length > 0);
    await context.setGeolocation({ latitude: 34.002, longitude: 75 });
    await page.waitForFunction(() => app.track.points.length > 1);
    await page.locator('#record-btn').click();
    page.once('dialog', d => d.accept('Recorded trail'));
    await page.locator('#save-route-btn').click();
    const download = page.waitForEvent('download');
    page.once('dialog', d => d.accept('Recorded trail'));
    await page.locator('#share-track-btn').click();
    assert.equal((await download).suggestedFilename(), 'Recorded_trail.gpx');
    page.on('dialog', d => d.type() === 'prompt' ? d.accept('Published trail') : d.accept());
    await page.locator('#publish-track-btn').click();
    await page.getByText('Published trail', { exact: true }).waitFor();
    await page.locator('[data-tab="community"]').click();
    await page.locator('#clear-destination-btn').click();
    await page.getByText('Recorded trail', { exact: true }).waitFor();
    assert.deepEqual(errors, []);
    const broken = await context.newPage();
    await broken.route('**/app.compat.js', route => route.abort());
    await broken.goto('http://127.0.0.1:' + listener.address().port);
    await broken.getByRole('button', { name: 'Retry' }).waitFor();
    await broken.close();
    console.log('Browser trail import, GPS recording, sharing, ranking and live follow passed');
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => listener.close(resolve));
    service.close();
  }
})().catch(e => { console.error(e); process.exitCode = 1; });
