const express = require('express');
const { body, validationResult } = require('express-validator');
const transporter = require('../config/mailer');
const { adminNotificationTemplate, userConfirmationTemplate } = require('../utils/emailTemplates');
const { contactLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

// ─── VALID SERVICES LIST ───────────────────────────────────────────────────
const VALID_SERVICES = [
  'Architectural Design',
  'Interior Architecture',
  'Urban Planning',
  'Sustainable Design',
  'Heritage Restoration',
  'Project Management',
];

// ─── VALIDATION RULES ─────────────────────────────────────────────────────
const contactValidation = [
  body('firstName')
    .trim()
    .notEmpty().withMessage('First name is required.')
    .isLength({ max: 80 }).withMessage('First name is too long.'),

  body('lastName')
    .trim()
    .notEmpty().withMessage('Last name is required.')
    .isLength({ max: 80 }).withMessage('Last name is too long.'),

  body('email')
    .trim()
    .notEmpty().withMessage('Email address is required.')
    .isEmail().withMessage('Please provide a valid email address.')
    .normalizeEmail(),

  body('phone')
    .optional({ checkFalsy: true })
    .trim()
    .matches(/^[\d\s\+\-\(\)]{7,20}$/).withMessage('Please provide a valid phone number.'),

  body('service')
    .optional({ checkFalsy: true })
    .trim()
    .isIn([...VALID_SERVICES, '']).withMessage('Invalid service selected.'),

  body('message')
    .trim()
    .notEmpty().withMessage('Project details are required.')
    .isLength({ min: 20, max: 3000 })
    .withMessage('Message must be between 20 and 3000 characters.'),
];

// ─── POST /api/contact ─────────────────────────────────────────────────────
router.post('/', contactLimiter, contactValidation, async (req, res) => {
  // 1. Validate input
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({
      success: false,
      errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
    });
  }

  const { firstName, lastName, email, phone, service, message } = req.body;

  try {
    // 2. Send admin notification
    const adminTpl = adminNotificationTemplate({ firstName, lastName, email, phone, service, message });
    await transporter.sendMail({
      from: `"${process.env.FROM_NAME}" <${process.env.FROM_EMAIL}>`,
      to: process.env.ADMIN_EMAIL,
      subject: adminTpl.subject,
      html: adminTpl.html,
      replyTo: email,
    });

    // 3. Send user confirmation
    const userTpl = userConfirmationTemplate({ firstName, service });
    await transporter.sendMail({
      from: `"${process.env.FROM_NAME}" <${process.env.FROM_EMAIL}>`,
      to: email,
      subject: userTpl.subject,
      html: userTpl.html,
    });

    // 4. Log (sanitised)
    console.log(`[Contact] Enquiry from ${firstName} ${lastName} <${email}> — ${service || 'General'}`);

    return res.status(200).json({
      success: true,
      message: "Your enquiry has been received. We'll be in touch within 1-2 business days.",
    });

  } catch (err) {
    console.error('[Contact] Email send error:', err.message);
    return res.status(500).json({
      success: false,
      error: 'We could not send your message right now. Please try again later or email us directly at hello@forma.studio.',
    });
  }
});

// ─── GET /api/contact/health ───────────────────────────────────────────────
router.get('/health', (req, res) => {
  res.json({ success: true, message: 'Contact endpoint is live.' });
});

module.exports = router;
