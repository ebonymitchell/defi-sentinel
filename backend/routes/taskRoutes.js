// Import dependencies
const express = require('express');
const {
    createTask,
    getTasks,
    getTaskById
} = require('../controllers/taskController');

// Initialize the nested task router
const router = express.Router({
    mergeParams: true
});

// Define task collection routes
router.route('/')
    .post(createTask)
    .get(getTasks);

// Define individual task routes
router.route('/:taskId')
    .get(getTaskById);

// Export the task router
module.exports = router;