const db = require('../config/db');
const { asyncH } = require('../utils/helpers');

exports.list = asyncH(async (_, res) => {
  const [rows] = await db.query('SELECT * FROM education ORDER BY sort_order, id');
  res.json(rows);
});
