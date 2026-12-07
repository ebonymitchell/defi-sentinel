// Import dependencies
import { Link } from 'react-router-dom';

// Define the page not found component
const NotFound = () => {
    return (
        <main>
            <h1>404 — Page Not Found</h1>
            <p>The requested page does not exist</p>

            <Link to="/dashboard">
                Return to Dashboard
            </Link>
        </main>
    );
};

// Export the page not found component
export default NotFound;