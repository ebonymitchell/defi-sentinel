// Import routing dependencies
import {
    Routes,
    Route,
    Navigate
} from 'react-router-dom';

// Import route protection components
import ProtectedRoute from './components/routes/ProtectedRoute';
import PublicRoute from './components/routes/PublicRoute';

// Import application layouts
import WorkspaceLayout from './components/layout/WorkspaceLayout';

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