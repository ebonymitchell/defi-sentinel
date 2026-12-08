// Import routing dependencies
import { Navigate, Outlet } from 'react-router-dom';

// Import the authentication custom hook
import useAuth from '../../hooks/useAuth';

// Define the protected route component
const ProtectedRoute = () => {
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

    // Redirect unauthenticated users to login
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // Render the requested protected route
    return <Outlet />;
};

// Export the protected route component
export default ProtectedRoute;