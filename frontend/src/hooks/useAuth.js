// Import React context functionality
import { useContext } from 'react';

// Import the authentication context
import AuthContext from '../context/AuthContext';

// Define the authentication custom hook
const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }

    return context;
};

// Export the authentication custom hook
export default useAuth;