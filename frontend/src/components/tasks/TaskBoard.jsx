// Import reusable components
import TaskCard from './TaskCard';

// Import supported task statuses
import { TASK_STATUSES } from '../../services/taskService';

// Define the research task board
const TaskBoard = ({
    tasks,
    onEdit,
    onDelete,
    onStatusChange,
    busy
}) => {
    // Associate task statuses with semantic styles
    const statusClasses = {
        'To Do': 'status-todo',
        'In Progress': 'status-progress',
        'Done': 'status-done'
    };

    return (
        <div className="task-board">
            {TASK_STATUSES.map((status) => {
                // Group tasks by their current status
                const columnTasks = tasks.filter(
                    (task) => task.status === status
                );

                return (
                    <section
                        className="task-column"
                        key={status}
                        aria-label={`${status} tasks`}
                    >
                        <div className="task-column-header">
                            <span
                                className={
                                    `status-dot ${statusClasses[status]}`
                                }
                                aria-hidden="true"
                            />

                            <h3>{status}</h3>

                            <span className="task-count text-mono">
                                {columnTasks.length}
                            </span>
                        </div>

                        <div className="task-column-content">
                            {columnTasks.length === 0 ? (
                                <p className="task-column-empty text-muted">
                                    No tasks
                                </p>
                            ) : (
                                columnTasks.map((task) => (
                                    <TaskCard
                                        key={task._id}
                                        task={task}
                                        onEdit={onEdit}
                                        onDelete={onDelete}
                                        onStatusChange={onStatusChange}
                                        busy={busy}
                                    />
                                ))
                            )}
                        </div>
                    </section>
                );
            })}
        </div>
    );
};

// Export the research task board
export default TaskBoard;