// Import dependencies
import { useParams } from 'react-router-dom';

// Define the project details page
const ProjectDetails = () => {
    // Retrieve the project identifier from the URL
    const { projectId } = useParams();

    return (
        <main>
            <h1>Project Details</h1>
            <p>Manage your research project and associated tasks</p>
            <p>Project ID: {projectId}</p>
        </main>
    );
};

// Export the project details page
export default ProjectDetails;