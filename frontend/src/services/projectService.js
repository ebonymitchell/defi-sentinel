// Import the configured API client
import api from './api';

// Retrieve all projects owned by the authenticated user
export const getProjects = async () => {
    const response = await api.get('/projects');

    return response.data;
};

// Retrieve an individual project
export const getProject = async (projectId) => {
    const response = await api.get(`/projects/${projectId}`);

    return response.data;
};

// Create a research project
export const createProject = async (projectData) => {
    const response = await api.post('/projects', projectData);

    return response.data;
};

// Update an existing research project
export const updateProject = async (projectId, projectData) => {
    const response = await api.patch(
        `/projects/${projectId}`,
        projectData
    );

    return response.data;
};

// Delete a research project and its associated tasks
export const deleteProject = async (projectId) => {
    await api.delete(`/projects/${projectId}`);
};

// Retrieve tasks associated with a research project
export const getProjectTasks = async (projectId) => {
    const response = await api.get(
        `/projects/${projectId}/tasks`
    );

    return response.data;
};

// Calculate research project progress
export const calculateProgress = (tasks) => {
    const total = tasks.length;

    const completed = tasks.filter(
        (task) => task.status === 'Done'
    ).length;

    return {
        total,
        completed,
        active: total - completed,
        percentage: total
            ? Math.round((completed / total) * 100)
            : 0
    };
};