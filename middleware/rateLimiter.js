const rateLimit = require('express-rate-limit');
const config = require('../config');

/**
 * Rate limiter for contact form submissions.
 */
const contactLimiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: config.rateLimit.max,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many contact requests. Please try again later.',
  },
});

module.exports = { contactLimiter };
