/**
 * Application configuration
 * Loads and validates environment variables via dotenv.
 */
require('dotenv').config();

const config = {
  env: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT, 10) || 3000,
  appUrl: process.env.APP_URL || 'http://localhost:3000',
  isProd: process.env.NODE_ENV === 'production',

  owner: {
    name: process.env.OWNER_NAME || 'Dushyant Vishwakarma',
    email: process.env.OWNER_EMAIL || 'dushyant@example.com',
    phone: process.env.OWNER_PHONE || '+91 XXXXX XXXXX',
    location: process.env.OWNER_LOCATION || 'India',
  },

  social: {
    github: process.env.GITHUB_URL || 'https://github.com/dushyant',
    linkedin: process.env.LINKEDIN_URL || 'https://linkedin.com/in/dushyant',
    twitter: process.env.TWITTER_URL || '',
  },

  resumeFile: process.env.RESUME_FILE || 'Dushyant_Vishwakarma_Resume.pdf',

  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS, 10) || 15 * 60 * 1000,
    max: parseInt(process.env.RATE_LIMIT_MAX, 10) || 20,
  },
};

module.exports = config;
