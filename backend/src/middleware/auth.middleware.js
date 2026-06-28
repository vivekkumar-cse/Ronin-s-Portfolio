// Single shared-password admin gate. Send `x-admin-password` header.
module.exports = function adminAuth(req, res, next) {
  const provided = req.header('x-admin-password');
  if (!process.env.ADMIN_PASSWORD) {
    return res.status(500).json({ error: 'ADMIN_PASSWORD not configured on server' });
  }
  if (!provided || provided !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
};
