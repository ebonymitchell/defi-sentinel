// Import routing dependencies
import { Navigate, Outlet } from 'react-router-dom';

// Import the authentication custom hook
import useAuth from '../../hooks/useAuth';

// Define the public route component
const PublicRoute = () => {
    // Retrieve global authentication state
    const { loading, isAuthenticated } = useAuth();

    // Wait for authentication session restoration
    if (loading) {
        return (
            <main className="container">
                <p className="text-muted" role="status">
                    Checking authentication session...
                </p>
            </main>
        );
    }

    // Redirect authenticated users to the dashboard
    if (isAuthenticated) {
        return <Navigate to="/dashboard" replace />;
    }

    // Render the requested public route
    return <Outlet />;
};

// Export the public route component
export default PublicRoute;