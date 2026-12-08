// Import the configured API client
import api from './api';

// Define supported task statuses
export const TASK_STATUSES = [
    'To Do',
    'In Progress',
    'Done'
];

// Create a task within a research project
export const createTask = async (projectId, taskData) => {
    const response = await api.post(
        `/projects/${projectId}/tasks`,
        taskData
    );

    return response.data;
};

// Update an existing research task
export const updateTask = async (
    projectId,
    taskId,
    taskData
) => {
    const response = await api.patch(
        `/projects/${projectId}/tasks/${taskId}`,
        taskData
    );

    return response.data;
};

// Delete a research task
export const deleteTask = async (projectId, taskId) => {
    await api.delete(
        `/projects/${projectId}/tasks/${taskId}`
    );
};