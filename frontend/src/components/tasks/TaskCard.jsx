// Import interface icons
import { Pencil, Trash2 } from 'lucide-react';

// Import supported task statuses
import { TASK_STATUSES } from '../../services/taskService';

// Define the reusable research task card
const TaskCard = ({
    task,
    onEdit,
    onDelete,
    onStatusChange,
    busy
}) => {
    return (
        <article className="card task-card">
            <div className="task-card-header">
                <h3>{task.title}</h3>

                <div className="task-card-actions">
                    <button
                        type="button"
                        className="btn-ghost icon-button"
                        aria-label={`Edit ${task.title}`}
                        onClick={() => onEdit(task)}
                        disabled={busy}
                    >
                        <Pencil size={16} aria-hidden="true" />
                    </button>

                    <button
                        type="button"
                        className="btn-ghost icon-button"
                        aria-label={`Delete ${task.title}`}
                        onClick={() => onDelete(task)}
                        disabled={busy}
                    >
                        <Trash2 size={16} aria-hidden="true" />
                    </button>
                </div>
            </div>

            <p className="text-muted task-description">
                {task.description || 'No description provided.'}
            </p>

            <select
                aria-label={`Status for ${task.title}`}
                value={task.status}
                disabled={busy}
                onChange={(event) => {
                    onStatusChange(task, event.target.value);
                }}
            >
                {TASK_STATUSES.map((status) => (
                    <option key={status} value={status}>
                        {status}
                    </option>
                ))}
            </select>
        </article>
    );
};

// Export the reusable research task card
export default TaskCard;