/**
 * Contact form controller — validate & acknowledge (no database).
 */
const { validationResult } = require('express-validator');
const asyncHandler = require('../utils/asyncHandler');

/**
 * POST /contact — process contact form.
 * Returns JSON for AJAX submissions, redirects+flash for classic forms.
 */
const submitContact = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  const wantsJson =
    req.xhr ||
    (req.headers.accept && req.headers.accept.includes('application/json')) ||
    req.headers['content-type']?.includes('application/json');

  if (!errors.isEmpty()) {
    if (wantsJson) {
      return res.status(422).json({
        success: false,
        message: 'Please fix the validation errors.',
        errors: errors.array(),
      });
    }
    return res.status(422).render('pages/home', {
      title: 'Contact — Validation Error',
      page: 'home',
      contactError: true,
      contactErrors: errors.array(),
      formData: req.body,
    });
  }

  const { name, email, subject, message } = req.body;

  // No DB — acknowledge receipt. In production you could email/webhook here.
  // eslint-disable-next-line no-console
  console.log('[Contact]', {
    name,
    email,
    subject,
    message: message?.slice(0, 120),
    at: new Date().toISOString(),
  });

  if (wantsJson) {
    return res.json({
      success: true,
      message: 'Thank you! Your message has been received. I will get back to you soon.',
    });
  }

  return res.render('pages/home', {
    title: 'Message Sent',
    page: 'home',
    contactSuccess: true,
  });
});

module.exports = { submitContact };
