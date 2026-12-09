// Import React hooks
import { useState } from 'react';

// Import routing dependencies
import {
    Link,
    useParams,
    useNavigate
} from 'react-router-dom';

// Import interface icons
import {
    ArrowLeft,
    Plus,
    Pencil,
    Trash2,
    ListTodo
} from 'lucide-react';

// Import application custom hooks
import useProjectDetails from '../hooks/useProjectDetails';
import { useTokenMetadata } from '../hooks/useTokenMetadata';

// Import reusable components
import ProjectForm from '../components/projects/ProjectForm';
import ConfirmDialog from '../components/ui/ConfirmDialog';
import TaskForm from '../components/tasks/TaskForm';
import TaskBoard from '../components/tasks/TaskBoard';
import TokenMarketData from '../components/tokens/TokenMarketData';
import TokenOverview from '../components/tokens/TokenOverview';
import TokenResearchResources from '../components/tokens/TokenResearchResources';

// Import project services
import {
    updateProject,
    deleteProject
} from '../services/projectService';

// Import task services
import {
    createTask,
    updateTask,
    deleteTask
} from '../services/taskService';

// Import research workspace styles
import '../styles/projects.css';
import '../styles/tasks.css';

// Define the project details page
const ProjectDetails = () => {
    const { projectId } = useParams();

    return (
        <ProjectWorkspace
            key={projectId}
            projectId={projectId}
        />
    );
};

// Define the individual project workspace
const ProjectWorkspace = ({ projectId }) => {
    const navigate = useNavigate();

    // Retrieve project information, tasks, and research progress
    const {
        project,
        tasks,
        progress,
        loading,
        error,
        refreshProject
    } = useProjectDetails(projectId);

    // Retrieve metadata independently of project and market data
    const {
        data: tokenMetadata,
        loading: metadataLoading,
        error: metadataError,
        hasToken,
        refresh: refreshMetadata
    } = useTokenMetadata(
        project?.network,
        project?.tokenAddress
    );

    // Maintain project and task management state
    const [projectFormOpen, setProjectFormOpen] = useState(false);
    const [projectDeleteOpen, setProjectDeleteOpen] = useState(false);
    const [taskFormOpen, setTaskFormOpen] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [deletingTask, setDeletingTask] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const [actionError, setActionError] = useState('');
    const [pageError, setPageError] = useState('');
    const [success, setSuccess] = useState('');

    // Clear previous action feedback
    const clearFeedback = () => {
        setActionError('');
        setPageError('');
        setSuccess('');
    };

    // Open the project editing form
    const openProjectForm = () => {
        clearFeedback();
        setProjectFormOpen(true);
    };

    // Open the project deletion confirmation
    const openProjectDelete = () => {
        clearFeedback();
        setProjectDeleteOpen(true);
    };

    // Open the task creation form
    const openCreateTask = () => {
        clearFeedback();
        setEditingTask(null);
        setTaskFormOpen(true);
    };

    // Open the task editing form
    const openEditTask = (task) => {
        clearFeedback();
        setEditingTask(task);
        setTaskFormOpen(true);
    };

    // Close the task form
    const closeTaskForm = () => {
        setTaskFormOpen(false);
        setEditingTask(null);
        setActionError('');
    };

    // Open the task deletion confirmation
    const openDeleteTask = (task) => {
        clearFeedback();
        setDeletingTask(task);
    };

    // Update the current research project
    const handleProjectSave = async (projectData) => {
        setSubmitting(true);
        setActionError('');

        try {
            await updateProject(projectId, projectData);

            setProjectFormOpen(false);
            setSuccess('Research project updated.');
            refreshProject();
        } catch (error) {
            setActionError(
                error.response?.data?.message ||
                'Unable to update research project.'
            );
        } finally {
            setSubmitting(false);
        }
    };

    // Delete the current research project
    const handleProjectDelete = async () => {
        setSubmitting(true);
        setActionError('');

        try {
            await deleteProject(projectId);

            navigate('/projects', { replace: true });
        } catch (error) {
            setActionError(
                error.response?.data?.message ||
                'Unable to delete research project.'
            );
        } finally {
            setSubmitting(false);
        }
    };

    // Create or update a research task
    const handleTaskSave = async (taskData) => {
        setSubmitting(true);
        setActionError('');

        try {
            if (editingTask) {
                await updateTask(
                    projectId,
                    editingTask._id,
                    taskData
                );

                setSuccess('Research task updated.');
            } else {
                await createTask(projectId, taskData);

                setSuccess('Research task created.');
            }

            closeTaskForm();
            refreshProject();
        } catch (error) {
            setActionError(
                error.response?.data?.message ||
                'Unable to save research task.'
            );
        } finally {
            setSubmitting(false);
        }
    };

    // Update a research task status
    const handleStatusChange = async (task, status) => {
        if (submitting || task.status === status) {
            return;
        }

        clearFeedback();
        setSubmitting(true);

        try {
            await updateTask(
                projectId,
                task._id,
                { status }
            );

            setSuccess('Task status updated.');
            refreshProject();
        } catch (error) {
            setPageError(
                error.response?.data?.message ||
                'Unable to update task status.'
            );
        } finally {
            setSubmitting(false);
        }
    };

    // Delete the selected research task
    const handleTaskDelete = async () => {
        setSubmitting(true);
        setActionError('');

        try {
            await deleteTask(
                projectId,
                deletingTask._id
            );

            setDeletingTask(null);
            setSuccess('Research task deleted.');
            refreshProject();
        } catch (error) {
            setActionError(
                error.response?.data?.message ||
                'Unable to delete research task.'
            );
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <main>
            {/* Provide navigation back to the research projects page */}
            <Link
                to="/projects"
                className="project-back-link"
            >
                <ArrowLeft size={18} aria-hidden="true" />

                Research Projects
            </Link>

            {/* Display project loading and retrieval feedback */}
            {loading ? (
                <section className="card">
                    <p className="text-muted" role="status">
                        Loading research project...
                    </p>
                </section>
            ) : error || !project ? (
                <section className="card">
                    <p role="alert">
                        {error || 'Research project not found.'}
                    </p>

                    <button
                        type="button"
                        className="btn-secondary"
                        onClick={refreshProject}
                    >
                        Try Again
                    </button>
                </section>
            ) : (
                <>
                    {/* Display project information and controls */}
                    <header className="page-header project-details-header">
                        <div>
                            <h1>{project.name}</h1>

                            <p className="text-muted">
                                {project.description ||
                                    'No description provided.'}
                            </p>
                        </div>

                        <div className="cluster">
                            <button
                                type="button"
                                className="btn-secondary"
                                onClick={openProjectForm}
                                disabled={submitting}
                            >
                                <Pencil
                                    size={16}
                                    aria-hidden="true"
                                />

                                Edit Project
                            </button>

                            <button
                                type="button"
                                className="btn-danger"
                                onClick={openProjectDelete}
                                disabled={submitting}
                            >
                                <Trash2
                                    size={16}
                                    aria-hidden="true"
                                />

                                Delete
                            </button>
                        </div>
                    </header>

                    {/* Display successful workspace actions */}
                    {success && (
                        <div
                            className="workspace-success"
                            role="status"
                        >
                            {success}
                        </div>
                    )}

                    {/* Display workspace action errors */}
                    {pageError && (
                        <div
                            className="workspace-error"
                            role="alert"
                        >
                            {pageError}
                        </div>
                    )}

                    {/* Display project metadata and progress */}
                    <div className="project-summary-grid">
                        <section className="card">
                            <h2>Token Information</h2>

                            <dl className="project-metadata">
                                <div>
                                    <dt>Token Symbol</dt>

                                    <dd className="text-mono">
                                        {project.tokenSymbol ||
                                            'Not specified'}
                                    </dd>
                                </div>

                                <div>
                                    <dt>Network</dt>

                                    <dd>
                                        {project.network ||
                                            'Not specified'}
                                    </dd>
                                </div>

                                <div>
                                    <dt>Contract Address</dt>

                                    <dd className="text-mono text-small">
                                        {project.tokenAddress ||
                                            'Not specified'}
                                    </dd>
                                </div>
                            </dl>
                        </section>

                        <section className="card">
                            <h2>Research Progress</h2>

                            <div className="metric-value project-detail-metric">
                                {progress.percentage}%
                            </div>

                            <div
                                className="progress-track"
                                role="progressbar"
                                aria-label="Research progress"
                                aria-valuemin={0}
                                aria-valuemax={100}
                                aria-valuenow={progress.percentage}
                            >
                                <div
                                    className="progress-fill"
                                    style={{
                                        width: `${progress.percentage}%`
                                    }}
                                />
                            </div>

                            <p className="text-muted progress-description">
                                {progress.completed} of {progress.total}
                                {' '}tasks completed
                            </p>

                            <div className="task-summary">
                                <span>
                                    Active: {progress.active}
                                </span>

                                <span>
                                    Completed: {progress.completed}
                                </span>
                            </div>
                        </section>
                    </div>

                    {/* Display descriptive token metadata */}
                    <TokenOverview
                        key={`${project.network}:${project.tokenAddress}:overview`}
                        data={tokenMetadata}
                        loading={metadataLoading}
                        error={metadataError}
                        hasToken={hasToken}
                        refresh={refreshMetadata}
                    />

                    {/* Display independent token market intelligence */}
                    <TokenMarketData
                        key={`${project.network}:${project.tokenAddress}`}
                        network={project.network}
                        tokenAddress={project.tokenAddress}
                    />

                    {/* Display research resources with network-aware explorer prioritization */}
                    <TokenResearchResources
                        data={tokenMetadata}
                        loading={metadataLoading}
                        error={metadataError}
                        hasToken={hasToken}
                        network={project.network}
                    />

                    {/* Display research task management */}
                    <section className="research-tasks">
                        <header className="task-section-header">
                            <div>
                                <h2>Research Tasks</h2>

                                <p className="text-muted">
                                    Organize and track your research.
                                </p>
                            </div>

                            <button
                                type="button"
                                className="btn-primary"
                                onClick={openCreateTask}
                                disabled={submitting}
                            >
                                <Plus
                                    size={18}
                                    aria-hidden="true"
                                />

                                New Task
                            </button>
                        </header>

                        {tasks.length === 0 && (
                            <div className="card empty-state task-empty-state">
                                <ListTodo
                                    size={36}
                                    className="project-icon"
                                    aria-hidden="true"
                                />

                                <h3>No research tasks yet</h3>

                                <p className="text-muted">
                                    Create a task to begin tracking
                                    your research progress.
                                </p>
                            </div>
                        )}

                        <TaskBoard
                            tasks={tasks}
                            onEdit={openEditTask}
                            onDelete={openDeleteTask}
                            onStatusChange={handleStatusChange}
                            busy={submitting}
                        />
                    </section>

                    {/* Display the project editing form */}
                    {projectFormOpen && (
                        <ProjectForm
                            project={project}
                            onSubmit={handleProjectSave}
                            onClose={() => {
                                setProjectFormOpen(false);
                                setActionError('');
                            }}
                            submitting={submitting}
                            serverError={actionError}
                        />
                    )}

                    {/* Display project deletion confirmation */}
                    {projectDeleteOpen && (
                        <ConfirmDialog
                            title="Delete Research Project"
                            message={
                                `Delete "${project.name}" and all ` +
                                'associated tasks? This action cannot be undone.'
                            }
                            onConfirm={handleProjectDelete}
                            onCancel={() => {
                                setProjectDeleteOpen(false);
                                setActionError('');
                            }}
                            submitting={submitting}
                            error={actionError}
                        />
                    )}

                    {/* Display the task creation or editing form */}
                    {taskFormOpen && (
                        <TaskForm
                            task={editingTask}
                            onSubmit={handleTaskSave}
                            onClose={closeTaskForm}
                            submitting={submitting}
                            serverError={actionError}
                        />
                    )}

                    {/* Display task deletion confirmation */}
                    {deletingTask && (
                        <ConfirmDialog
                            title="Delete Research Task"
                            message={
                                `Delete "${deletingTask.title}"? ` +
                                'This action cannot be undone.'
                            }
                            onConfirm={handleTaskDelete}
                            onCancel={() => {
                                setDeletingTask(null);
                                setActionError('');
                            }}
                            submitting={submitting}
                            error={actionError}
                        />
                    )}
                </>
            )}
        </main>
    );
};

// Export the project details page
export default ProjectDetails;