/**
 * Async wrapper — forwards rejected promises to Express error middleware.
 * @param {Function} fn Route handler
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;
