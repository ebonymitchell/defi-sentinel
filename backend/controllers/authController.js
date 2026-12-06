// Import the User model
const User = require('../models/User');

// Register a new user
const registerUser = async (req, res, next) => {
    try {
        const { name, email, password } = req.body || {};

        // Validate required fields
        if (
            typeof name !== 'string' ||
            typeof email !== 'string' ||
            typeof password !== 'string' ||
            !name.trim() ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                message: 'Name, email, and password are required'
            });
        }

        // Normalize the email address
        const normalizedEmail = email.trim().toLowerCase();

        // Validate password length
        if (password.length < 8) {
            return res.status(400).json({
                message: 'Password must be at least 8 characters'
            });
        }

        // Prevent bcrypt password truncation
        if (Buffer.byteLength(password, 'utf8') > 72) {
            return res.status(400).json({
                message: 'Password must not exceed 72 bytes'
            });
        }

        // Check whether the email is already registered
        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(409).json({
                message: 'Email is already registered'
            });
        }

        // Create the user and trigger password hashing
        await User.create({
            name,
            email: normalizedEmail,
            password
        });

        // Return a successful registration response
        res.status(201).json({
            message: 'User registered successfully'
        });
    } catch (error) {
        // Handle duplicate email errors
        if (error.code === 11000) {
            return res.status(409).json({
                message: 'Email is already registered'
            });
        }

        // Handle schema validation errors
        if (error.name === 'ValidationError') {
            return res.status(400).json({
                message: error.message
            });
        }

        // Forward unexpected errors to centralized middleware
        next(error);
    }
};

// Export authentication controllers
module.exports = {
    registerUser
};