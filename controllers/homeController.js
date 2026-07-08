/**
 * Home / landing page controller — server-side renders the portfolio.
 */
const asyncHandler = require('../utils/asyncHandler');
const portfolio = require('../utils/portfolioData');

/**
 * GET / — render full single-page portfolio.
 */
const getHome = asyncHandler(async (req, res) => {
  res.render('pages/home', {
    title: portfolio.meta.title,
    description: portfolio.meta.description,
    keywords: portfolio.meta.keywords,
    page: 'home',
  });
});

/**
 * GET /projects/:slug — project detail page.
 */
const getProject = asyncHandler(async (req, res) => {
  const project = portfolio.projects.find((p) => p.slug === req.params.slug);

  if (!project) {
    const err = new Error('Project not found');
    err.status = 404;
    throw err;
  }

  res.render('pages/project', {
    title: `${project.title} | ${portfolio.meta.author}`,
    description: project.short,
    keywords: project.technologies.join(', '),
    page: 'project',
    project,
  });
});

/**
 * GET /resume/download — stream resume PDF (or redirect to static file).
 */
const downloadResume = asyncHandler(async (req, res) => {
  const path = require('path');
  const fs = require('fs');
  const config = require('../config');

  const filePath = path.join(
    __dirname,
    '..',
    'public',
    'resume',
    config.resumeFile
  );

  if (!fs.existsSync(filePath)) {
    // Soft fallback: redirect to placeholder notice on resume section
    return res.redirect('/#resume');
  }

  res.download(filePath, config.resumeFile);
});

module.exports = {
  getHome,
  getProject,
  downloadResume,
};
