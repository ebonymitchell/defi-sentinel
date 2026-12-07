// Import routing dependencies
import {
    Routes,
    Route,
    Navigate,
    Link
} from 'react-router-dom';

// Import application pages
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import ProjectDetails from './pages/ProjectDetails';
import NotFound from './pages/NotFound';

// Define the root application component
const App = () => {
    return (
        <>
            {/* Temporary navigation for routing verification */}
            <nav>
                <Link to="/dashboard">Dashboard</Link>
                {' | '}
                <Link to="/projects">Projects</Link>
                {' | '}
                <Link to="/login">Login</Link>
                {' | '}
                <Link to="/register">Register</Link>
            </nav>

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
        </>
    );
};

// Export the root application component
export default App;