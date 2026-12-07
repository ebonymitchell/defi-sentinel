// Import dependencies
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const projectRoutes = require('./routes/projectRoutes');
const {
    notFound,
    errorHandler
} = require('./middleware/errorMiddleware');

// Load environment variables
dotenv.config();

// Initialize Express application
const app = express();

// Configure server port
const PORT = process.env.PORT || 3001;

// Configure cross-origin resource sharing
app.use(cors({
    origin: process.env.FRONTEND_URL
}));

// Parse incoming JSON request bodies
app.use(express.json());

// Define root route
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'DeFi Sentinel API is running'
    });
});

// Mount authentication routes
app.use('/api/auth', authRoutes);

// Mount project routes
app.use('/api/projects', projectRoutes);

// Handle nonexistent routes
app.use(notFound);

// Handle application errors
app.use(errorHandler);

// Connect to MongoDB before starting the server
const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

// Start the application
startServer();