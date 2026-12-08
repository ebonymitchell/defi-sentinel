// Import the reusable modal component
import Modal from './Modal';

// Define the confirmation dialog
const ConfirmDialog = ({
    title,
    message,
    onConfirm,
    onCancel,
    submitting,
    error
}) => {
    return (
        <Modal
            title={title}
            onClose={onCancel}
            busy={submitting}
        >
            <p className="text-muted">
                {message}
            </p>

            {error && (
                <p className="text-error" role="alert">
                    {error}
                </p>
            )}

            <div className="modal-actions">
                <button
                    type="button"
                    className="btn-secondary"
                    onClick={onCancel}
                    disabled={submitting}
                    autoFocus
                >
                    Cancel
                </button>

                <button
                    type="button"
                    className="btn-danger"
                    onClick={onConfirm}
                    disabled={submitting}
                >
                    {submitting ? 'Deleting...' : 'Delete'}
                </button>
            </div>
        </Modal>
    );
};

// Export the confirmation dialog
export default ConfirmDialog;