const express = require('express');
const router = express.Router();
const { validateBFHLRequest } = require('../middleware/validation');
const { generateFibonacci, isPrime, findLCM, findHCF } = require('../utils/mathUtils');
const { getAIResponse } = require('../utils/aiUtils');
const { OFFICIAL_EMAIL } = require('../config/constants');

// POST /bfhl endpoint
router.post('/', validateBFHLRequest, async (req, res) => {
  try {
    const body = req.body;
    const key = Object.keys(body)[0];
    const value = body[key];
    let data;
    
    switch (key) {
      case 'fibonacci':
        data = generateFibonacci(value);
        break;
        
      case 'prime':
        data = value.filter(num => isPrime(num));
        break;
        
      case 'lcm':
        data = findLCM(value);
        break;
        
      case 'hcf':
        data = findHCF(value);
        break;
        
      case 'AI':
        try {
          data = await getAIResponse(value);
        } catch (aiError) {
          return res.status(503).json({
            is_success: false,
            official_email: OFFICIAL_EMAIL,
            error: aiError.message
          });
        }
        break;
        
      default:
        return res.status(400).json({
          is_success: false,
          official_email: OFFICIAL_EMAIL,
          error: `Unsupported key: ${key}`
        });
    }
    
    res.status(200).json({
      is_success: true,
      official_email: OFFICIAL_EMAIL,
      data: data
    });
    
  } catch (error) {
    res.status(500).json({
      is_success: false,
      official_email: OFFICIAL_EMAIL,
      error: error.message || 'Internal server error'
    });
  }
});

module.exports = router;
