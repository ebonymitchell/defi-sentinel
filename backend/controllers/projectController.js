// Import dependencies
const mongoose = require('mongoose');
const Project = require('../models/Project');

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

// Export project controllers
module.exports = {
    createProject,
    getProjects,
    getProjectById
};