// Import routing dependencies
import { Link } from 'react-router-dom';

// Import interface icons
import {
    FolderOpen,
    ListTodo,
    CheckCircle,
    ArrowRight
} from 'lucide-react';

// Import application custom hooks
import useProjects from '../hooks/useProjects';

// Import research workspace styles
import '../styles/projects.css';

// Define the research dashboard
const Dashboard = () => {
    const {
        projects,
        loading,
        error,
        refreshProjects
    } = useProjects();

    // Calculate aggregate research statistics
    const activeTasks = projects.reduce(
        (total, project) => total + project.progress.active,
        0
    );

    const completedTasks = projects.reduce(
        (total, project) => total + project.progress.completed,
        0
    );

    const metrics = [
        {
            label: 'Research Projects',
            value: projects.length,
            Icon: FolderOpen
        },
        {
            label: 'Active Tasks',
            value: activeTasks,
            Icon: ListTodo
        },
        {
            label: 'Completed Tasks',
            value: completedTasks,
            Icon: CheckCircle
        }
    ];

    return (
        <main>
            <header className="page-header">
                <div>
                    <h1>Research Dashboard</h1>

                    <p className="text-muted">
                        Monitor your research projects and task progress.
                    </p>
                </div>

                <Link
                    to="/projects"
                    className="btn btn-primary"
                >
                    Research Projects

                    <ArrowRight size={18} aria-hidden="true" />
                </Link>
            </header>

            {loading ? (
                <section className="card">
                    <p role="status" className="text-muted">
                        Loading research dashboard...
                    </p>
                </section>
            ) : error ? (
                <section className="card">
                    <p role="alert">{error}</p>

                    <button
                        type="button"
                        className="btn-secondary"
                        onClick={refreshProjects}
                    >
                        Try Again
                    </button>
                </section>
            ) : (
                <>
                    {/* Display aggregate research metrics */}
                    <section
                        className="metrics-grid"
                        aria-label="Research statistics"
                    >
                        {metrics.map(({ label, value, Icon }) => (
                            <article className="card" key={label}>
                                <Icon
                                    size={22}
                                    className="project-icon"
                                    aria-hidden="true"
                                />

                                <p className="metric-label">
                                    {label}
                                </p>

                                <div className="metric-value">
                                    {value}
                                </div>
                            </article>
                        ))}
                    </section>

                    {/* Display individual project progress */}
                    <section className="card research-overview">
                        <h2>Research Overview</h2>

                        {projects.length === 0 ? (
                            <div className="empty-state">
                                <FolderOpen
                                    size={36}
                                    className="project-icon"
                                    aria-hidden="true"
                                />

                                <h3>No research projects yet</h3>

                                <p className="text-muted">
                                    Create your first project to
                                    begin tracking your research.
                                </p>

                                <Link
                                    to="/projects"
                                    className="btn btn-primary"
                                >
                                    Get Started
                                </Link>
                            </div>
                        ) : (
                            <div className="overview-list">
                                {projects.map((project) => (
                                    <article
                                        className="overview-row"
                                        key={project._id}
                                    >
                                        <div className="overview-project">
                                            <Link
                                                to={`/projects/${project._id}`}
                                                className="overview-project-name"
                                            >
                                                {project.name}
                                            </Link>

                                            <p className="text-muted text-small">
                                                {[
                                                    project.tokenSymbol,
                                                    project.network
                                                ].filter(Boolean).join(' · ')
                                                    || 'General research'}
                                            </p>
                                        </div>

                                        <div className="overview-progress">
                                            <div className="project-progress-label">
                                                <span className="text-muted text-small">
                                                    Progress
                                                </span>

                                                <span className="text-mono">
                                                    {project.progress.percentage}%
                                                </span>
                                            </div>

                                            <div
                                                className="progress-track"
                                                role="progressbar"
                                                aria-label={`${project.name} progress`}
                                                aria-valuemin={0}
                                                aria-valuemax={100}
                                                aria-valuenow={
                                                    project.progress.percentage
                                                }
                                            >
                                                <div
                                                    className="progress-fill"
                                                    style={{
                                                        width: `${project.progress.percentage}%`
                                                    }}
                                                />
                                            </div>

                                            <p className="text-muted text-small">
                                                {project.progress.completed}
                                                /{project.progress.total}
                                                {' '}tasks completed
                                            </p>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        )}
                    </section>
                </>
            )}
        </main>
    );
};

// Export the research dashboard
export default Dashboard;