const db = require('../config/db');
const { parseJSON, asyncH } = require('../utils/helpers');

const mapRow = (r) => ({
  ...r,
  tech_stack: parseJSON(r.tech_stack, []),
  features: parseJSON(r.features, []),
  featured: !!r.featured,
});

exports.list = asyncH(async (_, res) => {
  const [rows] = await db.query('SELECT * FROM projects ORDER BY sort_order ASC, id DESC');
  res.json(rows.map(mapRow));
});

exports.get = asyncH(async (req, res) => {
  const [rows] = await db.query('SELECT * FROM projects WHERE id = ?', [req.params.id]);
  if (!rows.length) return res.status(404).json({ error: 'Not found' });
  res.json(mapRow(rows[0]));
});

exports.create = asyncH(async (req, res) => {
  const { title, description, image_url, tech_stack, features,
          github_url, live_url, featured = 0, sort_order = 0 } = req.body;
  if (!title || !description) return res.status(400).json({ error: 'title and description required' });
  const [r] = await db.query(
    `INSERT INTO projects (title,description,image_url,tech_stack,features,github_url,live_url,featured,sort_order)
     VALUES (?,?,?,?,?,?,?,?,?)`,
    [title, description, image_url || null,
     JSON.stringify(tech_stack || []), JSON.stringify(features || []),
     github_url || null, live_url || null, featured ? 1 : 0, sort_order]
  );
  res.status(201).json({ id: r.insertId });
});

exports.update = asyncH(async (req, res) => {
  const { title, description, image_url, tech_stack, features,
          github_url, live_url, featured, sort_order } = req.body;
  await db.query(
    `UPDATE projects SET title=?, description=?, image_url=?, tech_stack=?, features=?,
       github_url=?, live_url=?, featured=?, sort_order=? WHERE id=?`,
    [title, description, image_url || null,
     JSON.stringify(tech_stack || []), JSON.stringify(features || []),
     github_url || null, live_url || null, featured ? 1 : 0, sort_order || 0,
     req.params.id]
  );
  res.json({ ok: true });
});

exports.remove = asyncH(async (req, res) => {
  await db.query('DELETE FROM projects WHERE id=?', [req.params.id]);
  res.json({ ok: true });
});

exports.upload = asyncH(async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file' });
  res.json({ url: `/uploads/${req.file.filename}` });
});
