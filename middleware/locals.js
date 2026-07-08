/**
 * Injects shared locals into every view (owner, social, year, etc.).
 */
const config = require('../config');
const portfolio = require('../utils/portfolioData');

const localsMiddleware = (req, res, next) => {
  res.locals.config = config;
  res.locals.owner = config.owner;
  res.locals.social = config.social;
  res.locals.portfolio = portfolio;
  res.locals.nav = portfolio.nav;
  res.locals.currentYear = new Date().getFullYear();
  res.locals.resumePath = `/resume/${config.resumeFile}`;
  res.locals.appUrl = config.appUrl;
  res.locals.path = req.path;
  next();
};

module.exports = localsMiddleware;
