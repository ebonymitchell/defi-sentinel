// Import dependencies
const mongoose = require('mongoose');
const Project = require('../models/Project');
const Task = require('../models/Task');

// Define permitted task statuses
const allowedStatuses = [
    'To Do',
    'In Progress',
    'Done'
];

// Retrieve a project owned by the authenticated user
const findOwnedProject = async (projectId, userId) => {
    return Project.findOne({
        _id: projectId,
        owner: userId
    });
};

// Create a research task
const createTask = async (req, res, next) => {
    try {
        const { projectId } = req.params;

        // Validate the project identifier
        if (!mongoose.isObjectIdOrHexString(projectId)) {
            return res.status(400).json({
                message: 'Invalid project ID'
            });
        }

        // Verify project ownership
        const project = await findOwnedProject(
            projectId,
            req.user._id
        );

        if (!project) {
            return res.status(404).json({
                message: 'Project not found'
            });
        }

        // Extract permitted task fields
        const {
            title,
            description = '',
            status = 'To Do'
        } = req.body || {};

        // Validate the required task title
        if (typeof title !== 'string' || !title.trim()) {
            return res.status(400).json({
                message: 'Task title is required'
            });
        }

        // Validate the task description
        if (typeof description !== 'string') {
            return res.status(400).json({
                message: 'Task description must be a string'
            });
        }

        // Validate the task status
        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: 'Invalid task status'
            });
        }

        // Create the task within the authorized project
        const task = await Task.create({
            project: project._id,
            title,
            description,
            status
        });

        // Return the newly created task
        res.status(201).json(task);
    } catch (error) {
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

// Retrieve all tasks associated with a research project
const getTasks = async (req, res, next) => {
    try {
        const { projectId } = req.params;

        // Validate the project identifier
        if (!mongoose.isObjectIdOrHexString(projectId)) {
            return res.status(400).json({
                message: 'Invalid project ID'
            });
        }

        // Verify project ownership
        const project = await findOwnedProject(
            projectId,
            req.user._id
        );

        if (!project) {
            return res.status(404).json({
                message: 'Project not found'
            });
        }

        // Retrieve tasks belonging to the authorized project
        const tasks = await Task.find({
            project: project._id
        }).sort({ createdAt: -1 });

        // Return the project's research tasks
        res.status(200).json(tasks);
    } catch (error) {
        // Forward unexpected errors to centralized middleware
        next(error);
    }
};

// Retrieve an individual research task
const getTaskById = async (req, res, next) => {
    try {
        const { projectId, taskId } = req.params;

        // Validate the project identifier
        if (!mongoose.isObjectIdOrHexString(projectId)) {
            return res.status(400).json({
                message: 'Invalid project ID'
            });
        }

        // Validate the task identifier
        if (!mongoose.isObjectIdOrHexString(taskId)) {
            return res.status(400).json({
                message: 'Invalid task ID'
            });
        }

        // Verify project ownership
        const project = await findOwnedProject(
            projectId,
            req.user._id
        );

        if (!project) {
            return res.status(404).json({
                message: 'Project not found'
            });
        }

        // Retrieve the task and verify its project relationship
        const task = await Task.findOne({
            _id: taskId,
            project: project._id
        });

        // Reject nonexistent or inaccessible tasks
        if (!task) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        // Return the requested research task
        res.status(200).json(task);
    } catch (error) {
        // Forward unexpected errors to centralized middleware
        next(error);
    }
};

// Update a research task
const updateTask = async (req, res, next) => {
    try {
        const { projectId, taskId } = req.params;

        // Validate the project identifier
        if (!mongoose.isObjectIdOrHexString(projectId)) {
            return res.status(400).json({
                message: 'Invalid project ID'
            });
        }

        // Validate the task identifier
        if (!mongoose.isObjectIdOrHexString(taskId)) {
            return res.status(400).json({
                message: 'Invalid task ID'
            });
        }

        // Verify project ownership
        const project = await findOwnedProject(
            projectId,
            req.user._id
        );

        if (!project) {
            return res.status(404).json({
                message: 'Project not found'
            });
        }

        // Retrieve the task and verify its project relationship
        const task = await Task.findOne({
            _id: taskId,
            project: project._id
        });

        if (!task) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        // Define fields that users are permitted to update
        const allowedFields = [
            'title',
            'description',
            'status'
        ];

        const updates = req.body || {};

        // Validate the request body
        if (
            typeof updates !== 'object' ||
            Array.isArray(updates)
        ) {
            return res.status(400).json({
                message: 'Invalid request body'
            });
        }

        // Identify the submitted update fields
        const updateFields = Object.keys(updates);

        // Reject empty update requests
        if (updateFields.length === 0) {
            return res.status(400).json({
                message: 'At least one task field is required'
            });
        }

        // Reject fields that are not permitted to be updated
        if (updateFields.some(field => !allowedFields.includes(field))) {
            return res.status(400).json({
                message: 'Invalid task update fields'
            });
        }

        // Validate submitted field types
        if (updateFields.some(field => typeof updates[field] !== 'string')) {
            return res.status(400).json({
                message: 'Task fields must be strings'
            });
        }

        // Prevent an empty task title
        if (
            updateFields.includes('title') &&
            !updates.title.trim()
        ) {
            return res.status(400).json({
                message: 'Task title is required'
            });
        }

        // Validate the submitted task status
        if (
            updateFields.includes('status') &&
            !allowedStatuses.includes(updates.status)
        ) {
            return res.status(400).json({
                message: 'Invalid task status'
            });
        }

        // Apply only the submitted task updates
        updateFields.forEach(field => {
            task[field] = updates[field];
        });

        // Save the updated task and apply schema validation
        await task.save();

        // Return the updated research task
        res.status(200).json(task);
    } catch (error) {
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

// Delete a research task
const deleteTask = async (req, res, next) => {
    try {
        const { projectId, taskId } = req.params;

        // Validate the project identifier
        if (!mongoose.isObjectIdOrHexString(projectId)) {
            return res.status(400).json({
                message: 'Invalid project ID'
            });
        }

        // Validate the task identifier
        if (!mongoose.isObjectIdOrHexString(taskId)) {
            return res.status(400).json({
                message: 'Invalid task ID'
            });
        }

        // Verify project ownership
        const project = await findOwnedProject(
            projectId,
            req.user._id
        );

        if (!project) {
            return res.status(404).json({
                message: 'Project not found'
            });
        }

        // Retrieve the task and verify its project relationship
        const task = await Task.findOne({
            _id: taskId,
            project: project._id
        });

        if (!task) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        // Delete the research task
        await task.deleteOne();

        // Return a successful response without a body
        res.status(204).send();
    } catch (error) {
        // Forward unexpected errors to centralized middleware
        next(error);
    }
};

// Export task controllers
module.exports = {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask
};