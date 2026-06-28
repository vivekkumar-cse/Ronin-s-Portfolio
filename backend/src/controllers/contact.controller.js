const db = require('../config/db');
const nodemailer = require('nodemailer');
const { asyncH } = require('../utils/helpers');
const { body, validationResult } = require('express-validator');

exports.validate = [
  body('name').trim().isLength({ min: 1, max: 150 }),
  body('email').trim().isEmail().isLength({ max: 200 }),
  body('subject').optional().trim().isLength({ max: 250 }),
  body('message').trim().isLength({ min: 1, max: 5000 }),
];

exports.create = asyncH(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ error: 'Invalid input', details: errors.array() });

  const { name, email, subject, message } = req.body;
  const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket.remoteAddress;
  await db.query(
    'INSERT INTO contact_messages (name,email,subject,message,ip_address) VALUES (?,?,?,?,?)',
    [name, email, subject || null, message, ip]
  );

  // Optional email forwarding via nodemailer
  if (process.env.SMTP_HOST && process.env.SMTP_USER) {
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: Number(process.env.SMTP_PORT) === 465,
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      });
      await transporter.sendMail({
        from: process.env.MAIL_FROM,
        to: process.env.MAIL_TO,
        replyTo: email,
        subject: `[Portfolio] ${subject || 'New message'} — from ${name}`,
        text: `${message}\n\n— ${name} <${email}>`,
      });
    } catch (e) { console.error('Mailer error:', e.message); }
  }

  res.status(201).json({ ok: true });
});

exports.list = asyncH(async (_, res) => {
  const [rows] = await db.query('SELECT * FROM contact_messages ORDER BY created_at DESC');
  res.json(rows);
});

exports.remove = asyncH(async (req, res) => {
  await db.query('DELETE FROM contact_messages WHERE id=?', [req.params.id]);
  res.json({ ok: true });
});
