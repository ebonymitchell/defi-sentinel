// Import dependencies
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('../models/User');

// Protect routes requiring authentication
const protect = async (req, res, next) => {
    const authorization = req.headers.authorization;

    // Validate the authorization header
    const match = authorization?.match(/^Bearer\s+(\S+)$/i);

    if (!match) {
        return res.status(401).json({
            message: 'Authentication token required'
        });
    }

    const token = match[1];
    let decoded;

    // Verify the authentication token
    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET, {
            algorithms: ['HS256']
        });
    } catch (error) {
        return res.status(401).json({
            message: 'Invalid or expired token'
        });
    }

    // Validate the authenticated user ID
    if (!mongoose.isObjectIdOrHexString(decoded.id)) {
        return res.status(401).json({
            message: 'Invalid authentication token'
        });
    }

    try {
        // Retrieve the authenticated user
        const user = await User.findById(decoded.id).select('-password');

        if (!user) {
            return res.status(401).json({
                message: 'User no longer exists'
            });
        }

        // Attach the authenticated user to the request
        req.user = user;

        // Continue to the protected controller
        next();
    } catch (error) {
        // Forward unexpected errors to centralized middleware
        next(error);
    }
};

// Export authentication middleware
module.exports = {
    protect
};