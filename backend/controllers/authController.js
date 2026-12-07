// Import dependencies
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Generate a JSON Web Token
const generateToken = (userId) => {
    return jwt.sign(
        { id: userId },
        process.env.JWT_SECRET,
        { expiresIn: '1d', algorithm: 'HS256' }
    );
};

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

// Authenticate an existing user
const loginUser = async (req, res, next) => {
    try {
        const { email, password } = req.body || {};

        // Validate required fields
        if (
            typeof email !== 'string' ||
            typeof password !== 'string' ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                message: 'Email and password are required'
            });
        }

        // Prevent bcrypt password truncation
        if (Buffer.byteLength(password, 'utf8') > 72) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        // Retrieve the user and password hash
        const user = await User.findOne({
            email: email.trim().toLowerCase()
        }).select('+password');

        // Verify user credentials
        if (!user || !(await user.comparePassword(password))) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        // Generate an authentication token
        const token = generateToken(user._id.toString());

        // Return the token and safe user information
        res.status(200).json({
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });
    } catch (error) {
        // Forward unexpected errors to centralized middleware
        next(error);
    }
};

// Retrieve the authenticated user's profile
const getCurrentUser = (req, res) => {
    res.status(200).json({
        user: {
            id: req.user._id,
            name: req.user.name,
            email: req.user.email
        }
    });
};

// Export authentication controllers
module.exports = {
    registerUser,
    loginUser,
    getCurrentUser
};