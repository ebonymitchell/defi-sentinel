// Import routing dependencies
import { NavLink } from 'react-router-dom';

// Import interface icons
import {
    Shield,
    LayoutDashboard,
    FolderOpen,
    Sun,
    Moon,
    LogOut
} from 'lucide-react';

// Import application custom hooks
import useAuth from '../../hooks/useAuth';
import useTheme from '../../hooks/useTheme';

// Define the workspace sidebar
const Sidebar = ({ onNavigate }) => {
    // Retrieve global authentication and theme state
    const { user, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();

    // Generate the user avatar initial
    const initial = user.name.trim().charAt(0).toUpperCase();

    // Determine the active navigation link class
    const getNavClass = ({ isActive }) => {
        return `sidebar-link${isActive ? ' active' : ''}`;
    };

    return (
        <aside className="sidebar">
            {/* Display application branding */}
            <div className="sidebar-brand">
                <Shield
                    size={32}
                    strokeWidth={1.5}
                    className="sidebar-brand-icon"
                    aria-hidden="true"
                />

                <span>DeFi Sentinel</span>
            </div>

            {/* Display workspace navigation */}
            <nav
                className="sidebar-navigation"
                aria-label="Workspace navigation"
            >
                <p className="sidebar-section-label">
                    Workspace
                </p>

                <NavLink
                    to="/dashboard"
                    className={getNavClass}
                    onClick={onNavigate}
                >
                    <LayoutDashboard
                        size={18}
                        aria-hidden="true"
                    />

                    Dashboard
                </NavLink>

                <NavLink
                    to="/projects"
                    className={getNavClass}
                    onClick={onNavigate}
                >
                    <FolderOpen
                        size={18}
                        aria-hidden="true"
                    />

                    Research Projects
                </NavLink>
            </nav>

            {/* Display account and appearance controls */}
            <div className="sidebar-footer">
                <p className="sidebar-section-label">
                    Account
                </p>

                <div className="sidebar-user">
                    <div
                        className="sidebar-avatar"
                        aria-hidden="true"
                    >
                        {initial}
                    </div>

                    <div className="sidebar-user-details">
                        <span className="sidebar-user-name">
                            {user.name}
                        </span>

                        <span className="text-muted text-small">
                            Researcher
                        </span>
                    </div>
                </div>

                <button
                    type="button"
                    className="btn-ghost sidebar-link"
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
                    className="btn-ghost sidebar-link"
                    onClick={logout}
                >
                    <LogOut size={18} aria-hidden="true" />

                    Logout
                </button>
            </div>
        </aside>
    );
};

// Export the workspace sidebar
export default Sidebar;