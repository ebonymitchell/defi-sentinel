// Import React hooks
import { useState, useEffect } from 'react';

// Import the theme context
import ThemeContext from './ThemeContext';

// Determine the initial application theme
const getInitialTheme = () => {
    const storedTheme = localStorage.getItem('theme');

    if (storedTheme === 'light' || storedTheme === 'dark') {
        return storedTheme;
    }

    const prefersDark = window.matchMedia(
        '(prefers-color-scheme: dark)'
    ).matches;

    return prefersDark ? 'dark' : 'light';
};

// Define the theme provider
const ThemeProvider = ({ children }) => {
    // Maintain global theme state
    const [theme, setTheme] = useState(getInitialTheme);

    // Apply and persist the selected theme
    useEffect(() => {
        document.documentElement.dataset.theme = theme;

        localStorage.setItem('theme', theme);
    }, [theme]);

    // Toggle between light and dark mode
    const toggleTheme = () => {
        setTheme((currentTheme) =>
            currentTheme === 'dark' ? 'light' : 'dark'
        );
    };

    // Define the shared theme context value
    const value = {
        theme,
        toggleTheme
    };

    // Provide theme state to child components
    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    );
};

// Export the theme provider
export default ThemeProvider;