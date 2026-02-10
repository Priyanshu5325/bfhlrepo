const express = require('express');
const router = express.Router();
const { OFFICIAL_EMAIL } = require('../config/constants');

// GET /health endpoint
router.get('/', (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: OFFICIAL_EMAIL
  });
});

module.exports = router;
