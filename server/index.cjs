const express = require('express');
const { DatabaseSync } = require('node:sqlite');
const fs = require('node:fs');
const path = require('node:path');
const geometry = require('../web/route-core.js');

function createApp(databaseFile) {
  const db = new DatabaseSync(databaseFile);
  db.exec('CREATE TABLE IF NOT EXISTS trails (id INTEGER PRIMARY KEY, name TEXT NOT NULL, points TEXT NOT NULL, created_at INTEGER NOT NULL)');
  const insert = db.prepare('INSERT INTO trails (name, points, created_at) VALUES (?, ?, ?)');
  const recent = db.prepare('SELECT id, name, points, created_at FROM trails ORDER BY id DESC LIMIT 100');
  const app = express();
  app.use(express.json({ limit: '1mb' }));
  app.get('/api/trails', (req, res) => {
    res.json(recent.all().map(r => ({
      id: String(r.id), name: r.name, points: JSON.parse(r.points), createdAt: r.created_at
    })));
  });
  app.post('/api/trails', (req, res) => {
    const { name, points } = req.body || {};
    if (typeof name !== 'string' || !name.trim() || name.trim().length > 80 ||
        !Array.isArray(points) || points.length < 2 || points.length > 4000 ||
        !points.every(geometry.validPoint)) {
      return res.status(400).json({ error: 'Provide a name and 2 to 4000 valid trail points.' });
    }
    const clean = points.map(p => ({
      lat: p.lat, lng: p.lng,
      ele: Number.isFinite(p.ele) ? p.ele : null,
      time: Number.isFinite(p.time) ? p.time : null
    }));
    const createdAt = Date.now();
    const result = insert.run(name.trim(), JSON.stringify(clean), createdAt);
    res.status(201).json({ id: String(result.lastInsertRowid), createdAt });
  });
  app.use(express.static(path.join(__dirname, '../web')));
  app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    res.status(err.status || 500).json({ error: 'The trail request could not be completed.' });
  });
  return { app, close: () => db.close() };
}

if (require.main === module) {
  const dir = path.join(__dirname, 'data');
  fs.mkdirSync(dir, { recursive: true });
  const service = createApp(path.join(dir, 'trails.sqlite'));
  const port = Number(process.env.PORT || 8000);
  service.app.listen(port, () => console.log('JKL Trekker listening on port ' + port));
}
module.exports = { createApp };
