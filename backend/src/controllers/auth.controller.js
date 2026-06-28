exports.login = (req, res) => {
  const { password } = req.body || {};
  if (!process.env.ADMIN_PASSWORD)
    return res.status(500).json({ error: 'Admin password not configured' });
  if (password === process.env.ADMIN_PASSWORD) return res.json({ ok: true });
  res.status(401).json({ error: 'Invalid password' });
};
