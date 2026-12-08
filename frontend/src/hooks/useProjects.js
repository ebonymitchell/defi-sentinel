// Import React hooks
import { useState, useEffect, useCallback } from 'react';

// Import project services
import {
    getProjects,
    getProjectTasks,
    calculateProgress
} from '../services/projectService';

// Define the project management custom hook
const useProjects = () => {
    // Maintain project retrieval state
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Trigger project data refreshes
    const [revision, setRevision] = useState(0);

    const refreshProjects = useCallback(() => {
        setLoading(true);
        setRevision((current) => current + 1);
    }, []);

    // Retrieve projects and their task statistics
    useEffect(() => {
        let active = true;

        const loadProjects = async () => {
            setError('');

            try {
                const projectData = await getProjects();

                const projectsWithProgress = await Promise.all(
                    projectData.map(async (project) => {
                        const tasks = await getProjectTasks(
                            project._id
                        );

                        return {
                            ...project,
                            progress: calculateProgress(tasks)
                        };
                    })
                );

                if (active) {
                    setProjects(projectsWithProgress);
                }
            } catch (error) {
                if (active) {
                    setError(
                        error.response?.data?.message ||
                        'Unable to retrieve research projects.'
                    );
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };

        loadProjects();

        // Prevent outdated requests from updating state
        return () => {
            active = false;
        };
    }, [revision]);

    return {
        projects,
        loading,
        error,
        refreshProjects
    };
};

// Export the project management custom hook
export default useProjects;