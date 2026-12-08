// Import React hooks
import { useState } from 'react';

// Import reusable components
import Modal from '../ui/Modal';

// Import supported task statuses
import { TASK_STATUSES } from '../../services/taskService';

// Define the reusable task form
const TaskForm = ({
    task,
    onSubmit,
    onClose,
    submitting,
    serverError
}) => {
    // Initialize form values for creation or editing
    const [formData, setFormData] = useState({
        title: task?.title || '',
        description: task?.description || '',
        status: task?.status || 'To Do'
    });

    const [error, setError] = useState('');

    // Update form values
    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((current) => ({
            ...current,
            [name]: value
        }));

        setError('');
    };

    // Validate and submit task data
    const handleSubmit = (event) => {
        event.preventDefault();

        if (submitting) {
            return;
        }

        if (!formData.title.trim()) {
            setError('Task title is required.');

            return;
        }

        onSubmit({
            title: formData.title.trim(),
            description: formData.description.trim(),
            status: formData.status
        });
    };

    return (
        <Modal
            title={task ? 'Edit Research Task' : 'Create Research Task'}
            onClose={onClose}
            busy={submitting}
        >
            <form onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                    <label htmlFor="task-title">
                        Task Title *
                    </label>

                    <input
                        id="task-title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Review token fundamentals"
                        disabled={submitting}
                        required
                        aria-invalid={Boolean(error)}
                        aria-describedby={
                            error ? 'task-title-error' : undefined
                        }
                    />

                    {error && (
                        <p
                            id="task-title-error"
                            className="text-error text-small"
                            role="alert"
                        >
                            {error}
                        </p>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="task-description">
                        Description
                    </label>

                    <textarea
                        id="task-description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Describe the research task"
                        disabled={submitting}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="task-status">
                        Status
                    </label>

                    <select
                        id="task-status"
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        disabled={submitting}
                    >
                        {TASK_STATUSES.map((status) => (
                            <option key={status} value={status}>
                                {status}
                            </option>
                        ))}
                    </select>
                </div>

                {serverError && (
                    <p className="text-error" role="alert">
                        {serverError}
                    </p>
                )}

                <div className="modal-actions">
                    <button
                        type="button"
                        className="btn-secondary"
                        onClick={onClose}
                        disabled={submitting}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="btn-primary"
                        disabled={submitting}
                    >
                        {submitting
                            ? 'Saving...'
                            : task
                                ? 'Save Changes'
                                : 'Create Task'}
                    </button>
                </div>
            </form>
        </Modal>
    );
};

// Export the reusable task form
export default TaskForm;