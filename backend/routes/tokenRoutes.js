const express = require('express');

const {
    searchTokens,
    getTokenMarketData
} = require('../controllers/tokenController');

const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Require authentication for all token endpoints
router.use(protect);

// Search for tokens
router.get('/search', searchTokens);

// Retrieve market data for a specific token
router.get('/:network/:tokenAddress', getTokenMarketData);

module.exports = router;