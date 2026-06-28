// Safely parse a JSON column that may already be an object/array (mysql2 sometimes returns parsed).
function parseJSON(value, fallback = null) {
  if (value == null) return fallback;
  if (typeof value === 'object') return value;
  try { return JSON.parse(value); } catch { return fallback; }
}

function asyncH(fn) {
  return (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
}

module.exports = { parseJSON, asyncH };
