// Import routing dependencies
import {
    Routes,
    Route,
    Navigate,
    Link,
    useLocation
} from 'react-router-dom';

// Import interface icons
import { Sun, Moon } from 'lucide-react';

// Import the theme custom hook
import useTheme from './hooks/useTheme';

// Import application pages
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import ProjectDetails from './pages/ProjectDetails';
import NotFound from './pages/NotFound';

// Define the root application component
const App = () => {
    // Retrieve global theme state
    const { theme, toggleTheme } = useTheme();

    // Retrieve the current application location
    const location = useLocation();

    // Normalize the current application path
    const currentPath = location.pathname
        .replace(/\/+$/, '')
        .toLowerCase();

    // Identify authentication pages
    const isAuthPage =
        currentPath === '/login' ||
        currentPath === '/register';

    return (
        <div className={isAuthPage ? undefined : 'container'}>
            {/* Retain temporary navigation outside authentication pages */}
            {!isAuthPage && (
                <nav className="test-navigation">
                    <Link to="/dashboard">Dashboard</Link>
                    <Link to="/projects">Projects</Link>
                    <Link to="/login">Login</Link>
                    <Link to="/register">Register</Link>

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
                </nav>
            )}

            {/* Define application routes */}
            <Routes>
                <Route
                    path="/"
                    element={<Navigate to="/dashboard" replace />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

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

                <Route
                    path="*"
                    element={<NotFound />}
                />
            </Routes>
        </div>
    );
};

// Export the root application component
export default App;