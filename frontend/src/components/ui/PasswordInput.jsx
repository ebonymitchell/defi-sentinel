// Import React hooks
import { useState } from 'react';

// Import interface icons
import { Eye, EyeOff } from 'lucide-react';

// Define the reusable password input
const PasswordInput = ({ id, ...props }) => {
    // Maintain password visibility state
    const [visible, setVisible] = useState(false);

    // Toggle password visibility
    const toggleVisibility = () => {
        setVisible((currentVisibility) => !currentVisibility);
    };

    return (
        <div className="password-input">
            <input
                {...props}
                id={id}
                type={visible ? 'text' : 'password'}
            />

            <button
                type="button"
                className="btn-ghost password-toggle"
                onClick={toggleVisibility}
                disabled={props.disabled}
                aria-label={
                    visible ? 'Hide password' : 'Show password'
                }
                aria-controls={id}
            >
                {visible ? (
                    <EyeOff size={18} aria-hidden="true" />
                ) : (
                    <Eye size={18} aria-hidden="true" />
                )}
            </button>
        </div>
    );
};

// Export the password input
export default PasswordInput;