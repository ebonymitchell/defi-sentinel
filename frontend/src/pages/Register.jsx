// Import React hooks
import { useState } from 'react';

// Import routing dependencies
import { Link, useNavigate } from 'react-router-dom';

// Import authentication components
import AuthLayout from '../components/auth/AuthLayout';
import PasswordInput from '../components/ui/PasswordInput';

// Import the authentication custom hook
import useAuth from '../hooks/useAuth';

// Define the registration page
const Register = () => {
    // Retrieve the registration function
    const { register } = useAuth();

    // Initialize programmatic navigation
    const navigate = useNavigate();

    // Maintain registration form state
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    // Maintain validation and submission state
    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    // Update registration form values
    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((currentData) => ({
            ...currentData,
            [name]: value
        }));

        // Clear outdated validation messages
        setErrors((currentErrors) => ({
            ...currentErrors,
            [name]: '',
            ...(name === 'password'
                ? { confirmPassword: '' }
                : {})
        }));

        setServerError('');
    };

    // Validate registration form values
    const validateForm = () => {
        const validationErrors = {};

        if (!formData.name.trim()) {
            validationErrors.name = 'Name is required';
        }

        if (!formData.email.trim()) {
            validationErrors.email = 'Email is required';
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
                formData.email.trim()
            )
        ) {
            validationErrors.email = 'Enter a valid email address';
        }

        if (!formData.password) {
            validationErrors.password = 'Password is required';
        } else if (formData.password.length < 8) {
            validationErrors.password =
                'Password must contain at least 8 characters';
        } else if (
            new TextEncoder().encode(formData.password).length > 72
        ) {
            validationErrors.password =
                'Password must not exceed 72 bytes';
        }

        if (!formData.confirmPassword) {
            validationErrors.confirmPassword =
                'Confirm your password';
        } else if (
            formData.password !== formData.confirmPassword
        ) {
            validationErrors.confirmPassword =
                'Passwords do not match';
        }

        return validationErrors;
    };

    // Handle registration form submission
    const handleSubmit = async (event) => {
        event.preventDefault();

        if (submitting) {
            return;
        }

        setServerError('');

        const validationErrors = validateForm();

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) {
            return;
        }

        setSubmitting(true);

        try {
            await register({
                name: formData.name.trim(),
                email: formData.email.trim().toLowerCase(),
                password: formData.password
            });

            // Redirect to login after successful registration
            navigate('/login', {
                replace: true,
                state: {
                    message: 'Account created successfully. Please sign in.'
                }
            });
        } catch (error) {
            setServerError(
                error.response?.data?.message ||
                'Unable to create your account. Please try again.'
            );
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <AuthLayout
            title="Create an account"
            subtitle="Initialize your research workspace."
        >
            <form onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                    <label htmlFor="name">Full name</label>

                    <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Enter your name"
                        autoComplete="name"
                        value={formData.name}
                        onChange={handleChange}
                        disabled={submitting}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                            errors.name ? 'name-error' : undefined
                        }
                        required
                    />

                    {errors.name && (
                        <p
                            id="name-error"
                            className="field-error"
                            role="alert"
                        >
                            {errors.name}
                        </p>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="email">Email address</label>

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
                            errors.email ? 'email-error' : undefined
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
                    <label htmlFor="password">Password</label>

                    <PasswordInput
                        id="password"
                        name="password"
                        placeholder="Create a password"
                        autoComplete="new-password"
                        value={formData.password}
                        onChange={handleChange}
                        disabled={submitting}
                        aria-invalid={Boolean(errors.password)}
                        aria-describedby={
                            errors.password
                                ? 'password-error'
                                : 'password-hint'
                        }
                        required
                    />

                    {errors.password ? (
                        <p
                            id="password-error"
                            className="field-error"
                            role="alert"
                        >
                            {errors.password}
                        </p>
                    ) : (
                        <p id="password-hint" className="field-hint">
                            Minimum 8 characters
                        </p>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="confirmPassword">
                        Confirm password
                    </label>

                    <PasswordInput
                        id="confirmPassword"
                        name="confirmPassword"
                        placeholder="Confirm your password"
                        autoComplete="new-password"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        disabled={submitting}
                        aria-invalid={Boolean(
                            errors.confirmPassword
                        )}
                        aria-describedby={
                            errors.confirmPassword
                                ? 'confirm-password-error'
                                : undefined
                        }
                        required
                    />

                    {errors.confirmPassword && (
                        <p
                            id="confirm-password-error"
                            className="field-error"
                            role="alert"
                        >
                            {errors.confirmPassword}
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
                        ? 'Creating account...'
                        : 'Create Account'}
                </button>
            </form>

            <p className="auth-switch">
                Already have an account?{' '}
                <Link to="/login">Sign in</Link>
            </p>
        </AuthLayout>
    );
};

// Export the registration page
export default Register;