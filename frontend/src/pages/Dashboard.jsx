// Import React hooks
import { useState } from 'react';

// Import the authentication custom hook
import useAuth from '../hooks/useAuth';

// Define the research dashboard page
const Dashboard = () => {
    // Retrieve global authentication state
    const {
        user,
        loading,
        isAuthenticated,
        login,
        logout
    } = useAuth();

    // Maintain temporary authentication testing state
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    // Handle temporary login testing
    const handleLogin = async (event) => {
        event.preventDefault();

        setError('');
        setSubmitting(true);

        try {
            await login({ email, password });

            setPassword('');
        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Unable to authenticate'
            );
        } finally {
            setSubmitting(false);
        }
    };

    // Display the session initialization state
    if (loading) {
        return (
            <main>
                <p>Checking authentication session...</p>
            </main>
        );
    }

    return (
        <main>
            <h1>Research Dashboard</h1>

            <p className="text-muted">
                Monitor your research projects and task progress
            </p>

            {/* Temporary authentication context verification */}
            <section className="card">
                <h2>Authentication Test</h2>

                <p>
                    Status: {
                        isAuthenticated
                            ? 'Authenticated'
                            : 'Unauthenticated'
                    }
                </p>

                {isAuthenticated ? (
                    <>
                        <p>Name: {user.name}</p>
                        <p>Email: {user.email}</p>

                        <button
                            type="button"
                            className="btn-secondary"
                            onClick={logout}
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <form onSubmit={handleLogin}>
                        <div className="form-group">
                            <label htmlFor="email">Email</label>

                            <input
                                id="email"
                                type="email"
                                autoComplete="email"
                                value={email}
                                onChange={(event) =>
                                    setEmail(event.target.value)
                                }
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="password">
                                Password
                            </label>

                            <input
                                id="password"
                                type="password"
                                autoComplete="current-password"
                                value={password}
                                onChange={(event) =>
                                    setPassword(event.target.value)
                                }
                                required
                            />
                        </div>

                        {error && <p role="alert">{error}</p>}

                        <button
                            type="submit"
                            disabled={submitting}
                        >
                            {submitting
                                ? 'Signing in...'
                                : 'Test Login'}
                        </button>
                    </form>
                )}
            </section>
        </main>
    );
};

// Export the research dashboard page
export default Dashboard;