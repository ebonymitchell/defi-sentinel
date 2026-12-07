// Import dependencies
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

// Import application providers
import AuthProvider from './context/AuthProvider';
import ThemeProvider from './context/ThemeProvider';

// Import the root application component
import App from './App';

// Import global styles
import './index.css';

// Render the application
createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter>
            <ThemeProvider>
                <AuthProvider>
                    <App />
                </AuthProvider>
            </ThemeProvider>
        </BrowserRouter>
    </StrictMode>
);