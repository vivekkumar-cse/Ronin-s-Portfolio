const db = require('../config/db');
const { parseJSON, asyncH } = require('../utils/helpers');

const jsonFields = ['technical_skills','internships','leadership','basketball',
  'certifications','languages','soft_skills','achievements'];

exports.get = asyncH(async (_, res) => {
  const [rows] = await db.query('SELECT * FROM resume ORDER BY id LIMIT 1');
  if (!rows.length) return res.json(null);
  const r = rows[0];
  for (const f of jsonFields) r[f] = parseJSON(r[f], []);
  res.json(r);
});

exports.update = asyncH(async (req, res) => {
  const body = { ...req.body };
  for (const f of jsonFields) {
    if (body[f] !== undefined) body[f] = JSON.stringify(body[f]);
  }
  const [existing] = await db.query('SELECT id FROM resume ORDER BY id LIMIT 1');
  if (existing.length) {
    const fields = Object.keys(body);
    const set = fields.map(k => `${k}=?`).join(', ');
    const values = fields.map(k => body[k]);
    await db.query(`UPDATE resume SET ${set} WHERE id=?`, [...values, existing[0].id]);
  } else {
    const fields = Object.keys(body);
    const placeholders = fields.map(() => '?').join(', ');
    await db.query(
      `INSERT INTO resume (${fields.join(',')}) VALUES (${placeholders})`,
      fields.map(k => body[k])
    );
  }
  res.json({ ok: true });
});
