// Import dependencies
const express = require('express');
const {
    createProject,
    getProjects,
    getProjectById,
    updateProject,
    deleteProject
} = require('../controllers/projectController');
const {
    protect
} = require('../middleware/authMiddleware');
const taskRoutes = require('./taskRoutes');

// Initialize the project router
const router = express.Router();

// Require authentication for all project routes
router.use(protect);

// Mount nested task routes
router.use('/:projectId/tasks', taskRoutes);

// Define project collection routes
router.route('/')
    .post(createProject)
    .get(getProjects);

// Define individual project routes
router.route('/:projectId')
    .get(getProjectById)
    .patch(updateProject)
    .delete(deleteProject);

// Export the project router
module.exports = router;