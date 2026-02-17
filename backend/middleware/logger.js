/**
 * Request logger middleware.
 * Logs method, URL, and timestamp for each incoming request.
 */

const logger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);
  next();
};

export default logger;
