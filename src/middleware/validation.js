const { OFFICIAL_EMAIL } = require('../config/constants');

// Input validation middleware
function validateBFHLRequest(req, res, next) {
  const body = req.body;
  const keys = Object.keys(body);
  
  // Must have exactly one key
  if (keys.length !== 1) {
    return res.status(400).json({
      is_success: false,
      official_email: OFFICIAL_EMAIL,
      error: "Request must contain exactly one key: fibonacci, prime, lcm, hcf, or AI"
    });
  }
  
  const key = keys[0];
  const value = body[key];
  
  // Validate based on key type
  if (key === 'fibonacci') {
    if (typeof value !== 'number' || !Number.isInteger(value) || value < 0) {
      return res.status(400).json({
        is_success: false,
        official_email: OFFICIAL_EMAIL,
        error: "fibonacci must be a non-negative integer"
      });
    }
  } else if (key === 'prime' || key === 'lcm' || key === 'hcf') {
    if (!Array.isArray(value) || value.length === 0) {
      return res.status(400).json({
        is_success: false,
        official_email: OFFICIAL_EMAIL,
        error: `${key} must be a non-empty array of integers`
      });
    }
    if (!value.every(v => typeof v === 'number' && Number.isInteger(v))) {
      return res.status(400).json({
        is_success: false,
        official_email: OFFICIAL_EMAIL,
        error: `${key} array must contain only integers`
      });
    }
  } else if (key === 'AI') {
    if (typeof value !== 'string' || value.trim().length === 0) {
      return res.status(400).json({
        is_success: false,
        official_email: OFFICIAL_EMAIL,
        error: "AI must be a non-empty string"
      });
    }
  } else {
    return res.status(400).json({
      is_success: false,
      official_email: OFFICIAL_EMAIL,
      error: `Invalid key: ${key}. Must be one of: fibonacci, prime, lcm, hcf, AI`
    });
  }
  
  next();
}

module.exports = {
  validateBFHLRequest
};
