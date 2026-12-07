// Import dependencies
const express = require('express');
const {
    registerUser,
    loginUser,
    getCurrentUser
} = require('../controllers/authController');
const {
    protect
} = require('../middleware/authMiddleware');

// Initialize the authentication router
const router = express.Router();

// Define public authentication routes
router.post('/register', registerUser);
router.post('/login', loginUser);

// Define protected authentication routes
router.get('/me', protect, getCurrentUser);

// Export the authentication router
module.exports = router;