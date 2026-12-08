// Import routing dependencies
import {
    Routes,
    Route,
    Navigate,
    Outlet,
    Link
} from 'react-router-dom';

// Import interface icons
import { Sun, Moon, LogOut } from 'lucide-react';

// Import application custom hooks
import useTheme from './hooks/useTheme';
import useAuth from './hooks/useAuth';

// Import route protection components
import ProtectedRoute from './components/routes/ProtectedRoute';
import PublicRoute from './components/routes/PublicRoute';

// Import application pages
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import ProjectDetails from './pages/ProjectDetails';
import NotFound from './pages/NotFound';

// Define the temporary workspace layout
const WorkspaceLayout = () => {
    // Retrieve global theme and authentication state
    const { theme, toggleTheme } = useTheme();
    const { logout } = useAuth();

    return (
        <div className="container">
            {/* Provide temporary authenticated navigation */}
            <nav className="test-navigation">
                <Link to="/dashboard">Dashboard</Link>
                <Link to="/projects">Projects</Link>

                <button
                    type="button"
                    className="btn-secondary"
                    onClick={toggleTheme}
                >
                    {theme === 'dark' ? (
                        <Sun size={18} aria-hidden="true" />
                    ) : (
                        <Moon size={18} aria-hidden="true" />
                    )}

                    {theme === 'dark'
                        ? 'Light Mode'
                        : 'Dark Mode'}
                </button>

                <button
                    type="button"
                    className="btn-secondary"
                    onClick={logout}
                >
                    <LogOut size={18} aria-hidden="true" />
                    Logout
                </button>
            </nav>

            {/* Render the current workspace page */}
            <Outlet />
        </div>
    );
};

// Define the root application component
const App = () => {
    return (
        <Routes>
            {/* Redirect the root route */}
            <Route
                path="/"
                element={<Navigate to="/dashboard" replace />}
            />

            {/* Define public authentication routes */}
            <Route element={<PublicRoute />}>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
            </Route>

            {/* Define protected workspace routes */}
            <Route element={<ProtectedRoute />}>
                <Route element={<WorkspaceLayout />}>
                    <Route
                        path="/dashboard"
                        element={<Dashboard />}
                    />

                    <Route
                        path="/projects"
                        element={<Projects />}
                    />

                    <Route
                        path="/projects/:projectId"
                        element={<ProjectDetails />}
                    />
                </Route>
            </Route>

            {/* Handle unknown application routes */}
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
};

// Export the root application component
export default App;