// Import dependencies
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

// Import the authentication provider
import AuthProvider from './context/AuthProvider';

// Import the root application component
import App from './App';

// Import global styles
import './index.css';

// Render the application
createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter>
            <AuthProvider>
                <App />
            </AuthProvider>
        </BrowserRouter>
    </StrictMode>
);