// Import interface icons
import { Shield, Sun, Moon } from 'lucide-react';

// Import the theme custom hook
import useTheme from '../../hooks/useTheme';

// Import authentication styles
import '../../styles/auth.css';

// Define the reusable authentication layout
const AuthLayout = ({ title, subtitle, children }) => {
    // Retrieve global theme state
    const { theme, toggleTheme } = useTheme();

    return (
        <main className="auth-layout">
            {/* Provide access to application appearance settings */}
            <header className="auth-header">
                <button
                    type="button"
                    className="btn-secondary auth-theme-toggle"
                    onClick={toggleTheme}
                    aria-label={
                        theme === 'dark'
                            ? 'Switch to light mode'
                            : 'Switch to dark mode'
                    }
                >
                    {theme === 'dark' ? (
                        <Sun size={20} aria-hidden="true" />
                    ) : (
                        <Moon size={20} aria-hidden="true" />
                    )}
                </button>
            </header>

            {/* Display authentication content */}
            <div className="auth-content">
                <div className="auth-brand">
                    <Shield
                        size={48}
                        strokeWidth={1.5}
                        className="auth-brand-icon"
                        aria-hidden="true"
                    />

                    <span className="auth-brand-name">
                        DeFi Sentinel
                    </span>

                    <p className="auth-brand-description">
                        On-chain research and market intelligence
                    </p>
                </div>

                <section
                    className="card auth-card"
                    aria-labelledby="auth-title"
                >
                    <div className="auth-card-header">
                        <h1 id="auth-title">{title}</h1>

                        <p className="text-muted">
                            {subtitle}
                        </p>
                    </div>

                    {children}
                </section>
            </div>

            {/* Display the application footer */}
            <footer className="auth-footer">
                DeFi Sentinel
            </footer>
        </main>
    );
};

// Export the authentication layout
export default AuthLayout;