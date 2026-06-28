const db = require('../config/db');
const { asyncH } = require('../utils/helpers');

exports.list = asyncH(async (_, res) => {
  const [rows] = await db.query('SELECT * FROM skills ORDER BY category, sort_order, id');
  res.json(rows);
});
