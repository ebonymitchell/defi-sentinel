// Import React hooks
import { useState } from 'react';

// Import routing dependencies
import {
    Link,
    Navigate,
    useLocation,
    useNavigate
} from 'react-router-dom';

// Import authentication components
import AuthLayout from '../components/auth/AuthLayout';
import PasswordInput from '../components/ui/PasswordInput';

// Import the authentication custom hook
import useAuth from '../hooks/useAuth';

// Define the login page
const Login = () => {
    // Retrieve global authentication state
    const {
        login,
        loading,
        isAuthenticated
    } = useAuth();

    // Initialize routing functionality
    const navigate = useNavigate();
    const location = useLocation();

    // Maintain login form state
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    // Maintain validation and submission state
    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    // Retrieve the registration success message
    const [successMessage, setSuccessMessage] = useState(
        location.state?.message || ''
    );

    // Update login form values
    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((currentData) => ({
            ...currentData,
            [name]: value
        }));

        // Clear outdated validation messages
        setErrors((currentErrors) => ({
            ...currentErrors,
            [name]: ''
        }));

        setServerError('');
    };

    // Validate login form values
    const validateForm = () => {
        const validationErrors = {};

        if (!formData.email.trim()) {
            validationErrors.email = 'Email is required';
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
                formData.email.trim()
            )
        ) {
            validationErrors.email =
                'Enter a valid email address';
        }

        if (!formData.password) {
            validationErrors.password =
                'Password is required';
        }

        return validationErrors;
    };

    // Handle login form submission
    const handleSubmit = async (event) => {
        event.preventDefault();

        if (submitting) {
            return;
        }

        setServerError('');
        setSuccessMessage('');

        const validationErrors = validateForm();

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) {
            return;
        }

        setSubmitting(true);

        try {
            await login({
                email: formData.email.trim().toLowerCase(),
                password: formData.password
            });

            // Redirect to the research dashboard
            navigate('/dashboard', {
                replace: true
            });
        } catch (error) {
            setServerError(
                error.response?.data?.message ||
                'Unable to sign in. Please try again.'
            );
        } finally {
            setSubmitting(false);
        }
    };

    // Wait for authentication session restoration
    if (loading) {
        return (
            <AuthLayout
                title="Sign in"
                subtitle="Access your research workspace."
            >
                <p className="text-muted" role="status">
                    Checking authentication session...
                </p>
            </AuthLayout>
        );
    }

    // Redirect users with an existing authenticated session
    if (isAuthenticated) {
        return <Navigate to="/dashboard" replace />;
    }

    return (
        <AuthLayout
            title="Sign in"
            subtitle="Access your research workspace."
        >
            {successMessage && (
                <div className="auth-success" role="status">
                    {successMessage}
                </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                    <label htmlFor="email">
                        Email address
                    </label>

                    <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        autoComplete="email"
                        value={formData.email}
                        onChange={handleChange}
                        disabled={submitting}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                            errors.email
                                ? 'email-error'
                                : undefined
                        }
                        required
                    />

                    {errors.email && (
                        <p
                            id="email-error"
                            className="field-error"
                            role="alert"
                        >
                            {errors.email}
                        </p>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="password">
                        Password
                    </label>

                    <PasswordInput
                        id="password"
                        name="password"
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        value={formData.password}
                        onChange={handleChange}
                        disabled={submitting}
                        aria-invalid={Boolean(errors.password)}
                        aria-describedby={
                            errors.password
                                ? 'password-error'
                                : undefined
                        }
                        required
                    />

                    {errors.password && (
                        <p
                            id="password-error"
                            className="field-error"
                            role="alert"
                        >
                            {errors.password}
                        </p>
                    )}
                </div>

                {serverError && (
                    <div className="auth-error" role="alert">
                        {serverError}
                    </div>
                )}

                <button
                    type="submit"
                    className="btn-primary full-width"
                    disabled={submitting}
                >
                    {submitting
                        ? 'Signing in...'
                        : 'Sign In'}
                </button>
            </form>

            <p className="auth-switch">
                Don't have an account?{' '}
                <Link to="/register">
                    Create an account
                </Link>
            </p>
        </AuthLayout>
    );
};

// Export the login page
export default Login;