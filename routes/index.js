/**
 * Application routes.
 */
const express = require('express');
const homeController = require('../controllers/homeController');
const contactController = require('../controllers/contactController');
const { contactRules } = require('../middleware/validateContact');
const { contactLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

router.get('/', homeController.getHome);
router.get('/projects/:slug', homeController.getProject);
router.get('/resume/download', homeController.downloadResume);

router.post(
  '/contact',
  contactLimiter,
  contactRules,
  contactController.submitContact
);

module.exports = router;
