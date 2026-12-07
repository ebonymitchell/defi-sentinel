// Import dependencies
import { Link } from 'react-router-dom';

// Define the research projects page
const Projects = () => {
    return (
        <main>
            <h1>Research Projects</h1>
            <p>Manage your DeFi research projects</p>

            <Link to="/projects/6b16c3048cf0893c141e9e9e">
                View Sample Research Project
            </Link>
        </main>
    );
};

// Export the research projects page
export default Projects;