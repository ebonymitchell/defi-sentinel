const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');

const connectDB = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const projectRoutes = require('./routes/projectRoutes');
const tokenRoutes = require('./routes/tokenRoutes');

const {
    notFound,
    errorHandler
} = require('./middleware/errorMiddleware');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Configure cross-origin resource sharing
app.use(cors({
    origin: process.env.FRONTEND_URL
}));

// Parse incoming JSON request bodies
app.use(express.json());

// Provide an API health endpoint
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'DeFi Sentinel API is running'
    });
});

// Mount application routes
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/tokens', tokenRoutes);

// Handle unknown routes and application errors
app.use(notFound);
app.use(errorHandler);

// Connect to MongoDB before starting the server
const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();