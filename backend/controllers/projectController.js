// Import dependencies
const mongoose = require('mongoose');
const Project = require('../models/Project');
const Task = require('../models/Task');

// Create a research project
const createProject = async (req, res, next) => {
    try {
        const {
            name,
            description = '',
            tokenSymbol = '',
            tokenAddress = '',
            network = ''
        } = req.body || {};

        // Validate the required project name
        if (typeof name !== 'string' || !name.trim()) {
            return res.status(400).json({
                message: 'Project name is required'
            });
        }

        // Validate optional project fields
        if (
            typeof description !== 'string' ||
            typeof tokenSymbol !== 'string' ||
            typeof tokenAddress !== 'string' ||
            typeof network !== 'string'
        ) {
            return res.status(400).json({
                message: 'Project fields must be strings'
            });
        }

        // Create the project using the authenticated user's identity
        const project = await Project.create({
            owner: req.user._id,
            name,
            description,
            tokenSymbol,
            tokenAddress,
            network
        });

        // Return the newly created project
        res.status(201).json(project);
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

// Retrieve all projects owned by the authenticated user
const getProjects = async (req, res, next) => {
    try {
        // Filter projects by ownership and sort by creation date
        const projects = await Project.find({
            owner: req.user._id
        }).sort({ createdAt: -1 });

        // Return the user's research projects
        res.status(200).json(projects);
    } catch (error) {
        // Forward unexpected errors to centralized middleware
        next(error);
    }
};

// Retrieve an individual research project
const getProjectById = async (req, res, next) => {
    try {
        const { projectId } = req.params;

        // Validate the project identifier
        if (!mongoose.isObjectIdOrHexString(projectId)) {
            return res.status(400).json({
                message: 'Invalid project ID'
            });
        }

        // Retrieve the project and enforce ownership
        const project = await Project.findOne({
            _id: projectId,
            owner: req.user._id
        });

        // Reject nonexistent or inaccessible projects
        if (!project) {
            return res.status(404).json({
                message: 'Project not found'
            });
        }

        // Return the requested research project
        res.status(200).json(project);
    } catch (error) {
        // Forward unexpected errors to centralized middleware
        next(error);
    }
};

// Update a research project
const updateProject = async (req, res, next) => {
    try {
        const { projectId } = req.params;

        // Validate the project identifier
        if (!mongoose.isObjectIdOrHexString(projectId)) {
            return res.status(400).json({
                message: 'Invalid project ID'
            });
        }

        // Retrieve the project and enforce ownership
        const project = await Project.findOne({
            _id: projectId,
            owner: req.user._id
        });

        if (!project) {
            return res.status(404).json({
                message: 'Project not found'
            });
        }

        // Define fields that users are permitted to update
        const allowedFields = [
            'name',
            'description',
            'tokenSymbol',
            'tokenAddress',
            'network'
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
                message: 'At least one project field is required'
            });
        }

        // Reject fields that are not permitted to be updated
        if (updateFields.some(field => !allowedFields.includes(field))) {
            return res.status(400).json({
                message: 'Invalid project update fields'
            });
        }

        // Validate submitted field types
        if (updateFields.some(field => typeof updates[field] !== 'string')) {
            return res.status(400).json({
                message: 'Project fields must be strings'
            });
        }

        // Prevent an empty project name
        if (
            updateFields.includes('name') &&
            !updates.name.trim()
        ) {
            return res.status(400).json({
                message: 'Project name is required'
            });
        }

        // Apply only the submitted project updates
        updateFields.forEach(field => {
            project[field] = updates[field];
        });

        // Save the updated project and apply schema validation
        await project.save();

        // Return the updated research project
        res.status(200).json(project);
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

// Delete a research project
const deleteProject = async (req, res, next) => {
    try {
        const { projectId } = req.params;

        // Validate the project identifier
        if (!mongoose.isObjectIdOrHexString(projectId)) {
            return res.status(400).json({
                message: 'Invalid project ID'
            });
        }

        // Retrieve the project and enforce ownership
        const project = await Project.findOne({
            _id: projectId,
            owner: req.user._id
        });

        if (!project) {
            return res.status(404).json({
                message: 'Project not found'
            });
        }

        // Delete all tasks associated with the project
        await Task.deleteMany({
            project: project._id
        });

        // Delete the research project
        await project.deleteOne();

        // Return a successful response without a body
        res.status(204).send();
    } catch (error) {
        // Forward unexpected errors to centralized middleware
        next(error);
    }
};

// Export project controllers
module.exports = {
    createProject,
    getProjects,
    getProjectById,
    updateProject,
    deleteProject
};