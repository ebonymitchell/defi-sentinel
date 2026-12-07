// Import React context functionality
import { useContext } from 'react';

// Import the theme context
import ThemeContext from '../context/ThemeContext';

// Define the theme custom hook
const useTheme = () => {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }

    return context;
};

// Export the theme custom hook
export default useTheme;