// Import Express
const express = require('express');

// Import token controller functions
const {
    searchTokens,
    getTokenMarketData,
    getTokenInformation
} = require('../controllers/tokenController');

// Import authentication middleware
const { protect } = require('../middleware/authMiddleware');

// Initialize the Express router
const router = express.Router();

// Require authentication for all token endpoints
router.use(protect);

// Search for tokens using the provided search query
router.get('/search', searchTokens);

// Retrieve token information and research resources
router.get('/:network/:tokenAddress/metadata', getTokenInformation);

// Retrieve market data for a specific token
router.get('/:network/:tokenAddress', getTokenMarketData);

// Export the token router
module.exports = router;