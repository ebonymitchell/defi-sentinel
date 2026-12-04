// Handle requests to nonexistent routes
const notFound = (req, res, next) => {
    res.status(404).json({
        message: 'Route not found'
    });
};

// Handle application errors
const errorHandler = (error, req, res, next) => {
    if (res.headersSent) {
        return next(error);
    }

    const statusCode = error.statusCode || error.status || 500;

    console.error(error.message);

    res.status(statusCode).json({
        message: statusCode >= 500
            ? 'Internal server error'
            : error.message
    });
};

// Export middleware functions
module.exports = {
    notFound,
    errorHandler
};