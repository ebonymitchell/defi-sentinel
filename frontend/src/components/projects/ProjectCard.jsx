// Import routing dependencies
import { Link } from 'react-router-dom';

// Import interface icons
import {
    FolderOpen,
    ArrowRight,
    Pencil,
    Trash2
} from 'lucide-react';

// Define the reusable research project card
const ProjectCard = ({
    project,
    onEdit,
    onDelete
}) => {
    const { progress } = project;

    return (
        <article className="card project-card">
            <div className="project-card-header">
                <FolderOpen
                    size={24}
                    className="project-icon"
                    aria-hidden="true"
                />

                <div className="cluster">
                    <button
                        type="button"
                        className="btn-ghost icon-button"
                        aria-label={`Edit ${project.name}`}
                        onClick={() => onEdit(project)}
                    >
                        <Pencil size={16} aria-hidden="true" />
                    </button>

                    <button
                        type="button"
                        className="btn-ghost icon-button"
                        aria-label={`Delete ${project.name}`}
                        onClick={() => onDelete(project)}
                    >
                        <Trash2 size={16} aria-hidden="true" />
                    </button>
                </div>
            </div>

            <h2>{project.name}</h2>

            <p className="text-muted project-description">
                {project.description || 'No description provided.'}
            </p>

            <div className="cluster">
                {project.tokenSymbol && (
                    <span className="project-tag text-mono">
                        {project.tokenSymbol}
                    </span>
                )}

                {project.network && (
                    <span className="project-tag">
                        {project.network}
                    </span>
                )}
            </div>

            <div className="project-progress">
                <div className="project-progress-label">
                    <span className="text-muted">
                        Research Progress
                    </span>

                    <span className="text-mono">
                        {progress.percentage}%
                    </span>
                </div>

                <div
                    className="progress-track"
                    role="progressbar"
                    aria-label={`${project.name} progress`}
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

                <p className="text-muted text-small">
                    {progress.completed} of {progress.total}
                    {' '}tasks completed
                </p>
            </div>

            <Link
                to={`/projects/${project._id}`}
                className="btn btn-secondary full-width"
            >
                View Project

                <ArrowRight size={16} aria-hidden="true" />
            </Link>
        </article>
    );
};

// Export the reusable research project card
export default ProjectCard;