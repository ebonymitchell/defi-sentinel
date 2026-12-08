// Import React hooks
import { useEffect, useRef } from 'react';

// Import interface icons
import { X } from 'lucide-react';

// Define the reusable modal component
const Modal = ({
    title,
    children,
    onClose,
    busy = false
}) => {
    const dialogRef = useRef(null);

    // Open the modal when the component mounts
    useEffect(() => {
        const dialog = dialogRef.current;

        if (!dialog.open) {
            dialog.showModal();
        }

        return () => {
            if (dialog.open) {
                dialog.close();
            }
        };
    }, []);

    // Handle keyboard dismissal
    const handleCancel = (event) => {
        event.preventDefault();

        if (!busy) {
            onClose();
        }
    };

    return (
        <dialog
            ref={dialogRef}
            className="modal"
            aria-labelledby="modal-title"
            onCancel={handleCancel}
        >
            <div className="modal-header">
                <h2 id="modal-title">{title}</h2>

                <button
                    type="button"
                    className="btn-ghost icon-button"
                    aria-label="Close dialog"
                    onClick={onClose}
                    disabled={busy}
                >
                    <X size={20} aria-hidden="true" />
                </button>
            </div>

            {children}
        </dialog>
    );
};

// Export the reusable modal component
export default Modal;