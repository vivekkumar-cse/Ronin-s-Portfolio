const db = require('../config/db');
const { parseJSON, asyncH } = require('../utils/helpers');

exports.list = asyncH(async (_, res) => {
  const [rows] = await db.query('SELECT * FROM experiences ORDER BY sort_order, id');
  res.json(rows.map(r => ({
    ...r,
    responsibilities: parseJSON(r.responsibilities, []),
    technologies: parseJSON(r.technologies, []),
  })));
});
