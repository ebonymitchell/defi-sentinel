// Import dependencies
const express = require('express');
const {
    createProject,
    getProjects,
    getProjectById
} = require('../controllers/projectController');
const {
    protect
} = require('../middleware/authMiddleware');

// Initialize the project router
const router = express.Router();

// Require authentication for all project routes
router.use(protect);

// Define project routes
router.route('/')
    .post(createProject)
    .get(getProjects);

router.route('/:projectId')
    .get(getProjectById);

// Export the project router
module.exports = router;