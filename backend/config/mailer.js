const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT, 10),
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Verify connection on startup (non-fatal)
transporter.verify((err) => {
  if (err) {
    console.warn('[Mailer] SMTP connection failed:', err.message);
  } else {
    console.log('[Mailer] SMTP connection verified ✓');
  }
});

module.exports = transporter;
