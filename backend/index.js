// Import dependencies
const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

// Initialize Express application
const app = express();

// Configure server port
const PORT = process.env.PORT || 3000;

// Parse incoming JSON request bodies
app.use(express.json());

// Define root route
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'DeFi Sentinel API is running'
    });
});

// Connect to MongoDB before starting the server
const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

// Start the application
startServer();