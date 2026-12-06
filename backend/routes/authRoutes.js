// Import dependencies
const express = require('express');
const {
    registerUser
} = require('../controllers/authController');

// Initialize the authentication router
const router = express.Router();

// Define the registration route
router.post('/register', registerUser);

// Export the authentication router
module.exports = router;