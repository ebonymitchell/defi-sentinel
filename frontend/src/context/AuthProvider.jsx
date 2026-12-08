// Import React hooks
import { useState, useEffect } from 'react';

// Import authentication context and API client
import AuthContext from './AuthContext';
import api from '../services/api';

// Define the authentication provider
const AuthProvider = ({ children }) => {
    // Maintain global authentication state
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Restore the authentication session on application startup
    useEffect(() => {
        let active = true;

        // Clear authentication state when the session is rejected
        const handleUnauthorized = () => {
            if (active) {
                setUser(null);
            }
        };

        window.addEventListener(
            'auth:unauthorized',
            handleUnauthorized
        );

        const restoreSession = async () => {
            const token = localStorage.getItem('token');

            if (!token) {
                if (active) {
                    setLoading(false);
                }

                return;
            }

            try {
                const response = await api.get('/auth/me');

                if (
                    active &&
                    localStorage.getItem('token') === token
                ) {
                    setUser(response.data.user);
                }
            } catch (error) {
                if (active) {
                    if (
                        error.response?.status === 401 &&
                        localStorage.getItem('token') === token
                    ) {
                        localStorage.removeItem('token');
                    }

                    setUser(null);
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };

        restoreSession();

        // Clean up authentication listeners and outdated requests
        return () => {
            active = false;

            window.removeEventListener(
                'auth:unauthorized',
                handleUnauthorized
            );
        };
    }, []);

    // Register a new user account
    const register = async (userData) => {
        const response = await api.post(
            '/auth/register',
            userData
        );

        return response.data;
    };

    // Authenticate a user and establish a session
    const login = async (credentials) => {
        const response = await api.post(
            '/auth/login',
            credentials
        );

        const {
            token,
            user: authenticatedUser
        } = response.data;

        localStorage.setItem('token', token);

        setUser(authenticatedUser);

        return authenticatedUser;
    };

    // Clear the current authentication session
    const logout = () => {
        localStorage.removeItem('token');

        setUser(null);
    };

    // Define the shared authentication context value
    const value = {
        user,
        loading,
        isAuthenticated: Boolean(user),
        register,
        login,
        logout
    };

    // Provide authentication state to child components
    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

// Export the authentication provider
export default AuthProvider;