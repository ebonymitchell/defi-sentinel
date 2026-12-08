// Import React hooks
import { useState } from 'react';

// Import interface icons
import { Plus, FolderOpen } from 'lucide-react';

// Import application custom hooks
import useProjects from '../hooks/useProjects';

// Import reusable components
import ProjectCard from '../components/projects/ProjectCard';
import ProjectForm from '../components/projects/ProjectForm';
import ConfirmDialog from '../components/ui/ConfirmDialog';

// Import project services
import {
    createProject,
    updateProject,
    deleteProject
} from '../services/projectService';

// Import research workspace styles
import '../styles/projects.css';

// Define the research projects page
const Projects = () => {
    const {
        projects,
        loading,
        error,
        refreshProjects
    } = useProjects();

    // Maintain project management interface state
    const [formOpen, setFormOpen] = useState(false);
    const [editingProject, setEditingProject] = useState(null);
    const [deletingProject, setDeletingProject] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const [actionError, setActionError] = useState('');
    const [success, setSuccess] = useState('');

    // Open the project creation form
    const openCreateForm = () => {
        setEditingProject(null);
        setActionError('');
        setSuccess('');
        setFormOpen(true);
    };

    // Open the project editing form
    const openEditForm = (project) => {
        setEditingProject(project);
        setActionError('');
        setSuccess('');
        setFormOpen(true);
    };

    // Close the project form
    const closeForm = () => {
        setFormOpen(false);
        setEditingProject(null);
        setActionError('');
    };

    // Create or update a research project
    const handleSave = async (projectData) => {
        setSubmitting(true);
        setActionError('');

        try {
            if (editingProject) {
                await updateProject(
                    editingProject._id,
                    projectData
                );

                setSuccess('Research project updated.');
            } else {
                await createProject(projectData);

                setSuccess('Research project created.');
            }

            closeForm();
            refreshProjects();
        } catch (error) {
            setActionError(
                error.response?.data?.message ||
                'Unable to save research project.'
            );
        } finally {
            setSubmitting(false);
        }
    };

    // Open the project deletion confirmation
    const openDeleteDialog = (project) => {
        setDeletingProject(project);
        setActionError('');
        setSuccess('');
    };

    // Close the project deletion confirmation
    const closeDeleteDialog = () => {
        setDeletingProject(null);
        setActionError('');
    };

    // Delete the selected research project
    const handleDelete = async () => {
        setSubmitting(true);
        setActionError('');

        try {
            await deleteProject(deletingProject._id);

            setSuccess('Research project deleted.');

            closeDeleteDialog();
            refreshProjects();
        } catch (error) {
            setActionError(
                error.response?.data?.message ||
                'Unable to delete research project.'
            );
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <main>
            <header className="page-header">
                <div>
                    <h1>Research Projects</h1>

                    <p className="text-muted">
                        Manage your DeFi research projects.
                    </p>
                </div>

                <button
                    type="button"
                    className="btn-primary"
                    onClick={openCreateForm}
                    disabled={loading}
                >
                    <Plus size={18} aria-hidden="true" />

                    New Project
                </button>
            </header>

            {success && (
                <div
                    className="workspace-success"
                    role="status"
                >
                    {success}
                </div>
            )}

            {loading ? (
                <section className="card">
                    <p role="status" className="text-muted">
                        Loading research projects...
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
            ) : projects.length === 0 ? (
                <section className="card empty-state">
                    <FolderOpen
                        size={40}
                        className="project-icon"
                        aria-hidden="true"
                    />

                    <h2>No research projects yet</h2>

                    <p className="text-muted">
                        Create your first research project
                        to get started.
                    </p>

                    <button
                        type="button"
                        className="btn-primary"
                        onClick={openCreateForm}
                    >
                        <Plus size={18} aria-hidden="true" />

                        Create Project
                    </button>
                </section>
            ) : (
                <section
                    className="projects-grid"
                    aria-label="Research projects"
                >
                    {projects.map((project) => (
                        <ProjectCard
                            key={project._id}
                            project={project}
                            onEdit={openEditForm}
                            onDelete={openDeleteDialog}
                        />
                    ))}
                </section>
            )}

            {formOpen && (
                <ProjectForm
                    project={editingProject}
                    onSubmit={handleSave}
                    onClose={closeForm}
                    submitting={submitting}
                    serverError={actionError}
                />
            )}

            {deletingProject && (
                <ConfirmDialog
                    title="Delete Research Project"
                    message={
                        `Delete "${deletingProject.name}" and all ` +
                        'associated tasks? This action cannot be undone.'
                    }
                    onConfirm={handleDelete}
                    onCancel={closeDeleteDialog}
                    submitting={submitting}
                    error={actionError}
                />
            )}
        </main>
    );
};

// Export the research projects page
export default Projects;