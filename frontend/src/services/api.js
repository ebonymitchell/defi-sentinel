// Import Axios
import axios from 'axios';

// Create a centralized Axios instance
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    timeout: 15000,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Attach the authentication token to outgoing requests
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Handle unauthorized API responses
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        const currentToken = localStorage.getItem('token');

        const requestToken =
            error.config?.headers?.Authorization;

        const isAuthenticationRequest =
            error.config?.url === '/auth/login' ||
            error.config?.url === '/auth/register';

        // Clear the session when the current token is rejected
        if (
            error.response?.status === 401 &&
            !isAuthenticationRequest &&
            currentToken &&
            requestToken === `Bearer ${currentToken}`
        ) {
            localStorage.removeItem('token');

            window.dispatchEvent(
                new Event('auth:unauthorized')
            );
        }

        return Promise.reject(error);
    }
);

// Export the configured API client
export default api;