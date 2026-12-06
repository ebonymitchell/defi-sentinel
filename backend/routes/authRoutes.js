// Import dependencies
const express = require('express');
const {
    registerUser,
    loginUser
} = require('../controllers/authController');

// Initialize the authentication router
const router = express.Router();

// Define authentication routes
router.post('/register', registerUser);
router.post('/login', loginUser);

// Export the authentication router
module.exports = router;