// Import React hooks
import { useState, useEffect, useCallback } from 'react';

// Import project services
import {
    getProject,
    getProjectTasks,
    calculateProgress
} from '../services/projectService';

// Define the project details custom hook
const useProjectDetails = (projectId) => {
    // Maintain project retrieval state
    const [project, setProject] = useState(null);
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [revision, setRevision] = useState(0);

    // Trigger project data refreshes
    const refreshProject = useCallback(() => {
        setLoading(true);
        setRevision((current) => current + 1);
    }, []);

    // Retrieve project details and associated tasks
    useEffect(() => {
        let active = true;

        const loadProject = async () => {
            setLoading(true);
            setError('');
            setProject(null);
            setTasks([]);

            try {
                const [projectData, taskData] = await Promise.all([
                    getProject(projectId),
                    getProjectTasks(projectId)
                ]);

                if (active) {
                    setProject(projectData);
                    setTasks(taskData);
                }
            } catch (error) {
                if (active) {
                    setError(
                        error.response?.data?.message ||
                        'Unable to retrieve research project.'
                    );
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };

        loadProject();

        // Prevent outdated requests from updating state
        return () => {
            active = false;
        };
    }, [projectId, revision]);

    // Calculate current research progress
    const progress = calculateProgress(tasks);

    return {
        project,
        tasks,
        progress,
        loading,
        error,
        refreshProject
    };
};

// Export the project details custom hook
export default useProjectDetails;