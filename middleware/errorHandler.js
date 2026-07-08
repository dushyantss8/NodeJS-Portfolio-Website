/**
 * Centralized error handling middleware.
 */

/**
 * 404 — Not Found
 */
const notFound = (req, res, next) => {
  const err = new Error(`Not Found — ${req.originalUrl}`);
  err.status = 404;
  next(err);
};

/**
 * Global error handler — renders EJS error pages.
 */
const errorHandler = (err, req, res, next) => {
  const status = err.status || err.statusCode || 500;
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    // eslint-disable-next-line no-console
    console.error(err);
  }

  res.status(status);

  if (status === 404) {
    return res.render('pages/404', {
      title: '404 — Page Not Found',
      layout: 'layouts/main',
      message: err.message || 'The page you are looking for does not exist.',
    });
  }

  return res.render('pages/500', {
    title: '500 — Server Error',
    layout: 'layouts/main',
    message: isProd
      ? 'Something went wrong. Please try again later.'
      : err.message || 'Internal Server Error',
  });
};

module.exports = { notFound, errorHandler };
