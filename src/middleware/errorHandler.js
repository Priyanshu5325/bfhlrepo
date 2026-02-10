const { OFFICIAL_EMAIL } = require('../config/constants');

// 404 handler
function notFoundHandler(req, res) {
  res.status(404).json({
    is_success: false,
    official_email: OFFICIAL_EMAIL,
    error: 'Endpoint not found'
  });
}

// Global error handler
function globalErrorHandler(err, req, res, next) {
  console.error('Error:', err);
  res.status(500).json({
    is_success: false,
    official_email: OFFICIAL_EMAIL,
    error: err.message || 'Internal server error'
  });
}

module.exports = {
  notFoundHandler,
  globalErrorHandler
};
