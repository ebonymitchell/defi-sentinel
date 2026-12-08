// Import React hooks
import { useState } from 'react';

// Import routing dependencies
import { Outlet } from 'react-router-dom';

// Import interface icons
import { Shield, Menu, X } from 'lucide-react';

// Import workspace components
import Sidebar from './Sidebar';

// Import workspace styles
import '../../styles/workspace.css';

// Define the shared workspace layout
const WorkspaceLayout = () => {
    // Maintain mobile navigation visibility
    const [menuOpen, setMenuOpen] = useState(false);

    // Toggle mobile navigation
    const toggleMenu = () => {
        setMenuOpen((currentState) => !currentState);
    };

    // Close mobile navigation after selecting a route
    const closeMenu = () => {
        setMenuOpen(false);
    };

    // Close mobile navigation with the Escape key
    const handleKeyDown = (event) => {
        if (event.key === 'Escape') {
            closeMenu();
        }
    };

    return (
        <div
            className="workspace-layout"
            onKeyDown={handleKeyDown}
        >
            {/* Display the mobile workspace header */}
            <header className="workspace-mobile-header">
                <div className="workspace-mobile-brand">
                    <Shield
                        size={24}
                        className="sidebar-brand-icon"
                        aria-hidden="true"
                    />

                    <span>DeFi Sentinel</span>
                </div>

                <button
                    type="button"
                    className="btn-secondary workspace-menu-toggle"
                    onClick={toggleMenu}
                    aria-label={
                        menuOpen
                            ? 'Close navigation'
                            : 'Open navigation'
                    }
                    aria-expanded={menuOpen}
                    aria-controls="workspace-sidebar"
                >
                    {menuOpen ? (
                        <X size={22} aria-hidden="true" />
                    ) : (
                        <Menu size={22} aria-hidden="true" />
                    )}
                </button>
            </header>

            {/* Display shared workspace navigation */}
            <div
                id="workspace-sidebar"
                className={
                    `workspace-sidebar${menuOpen ? ' open' : ''}`
                }
            >
                <Sidebar onNavigate={closeMenu} />
            </div>

            {/* Render the active workspace page */}
            <div className="workspace-content">
                <Outlet />
            </div>
        </div>
    );
};

// Export the workspace layout
export default WorkspaceLayout;