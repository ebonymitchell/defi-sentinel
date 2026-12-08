// Import React hooks
import { useState } from 'react';

// Import reusable components
import Modal from '../ui/Modal';
import TokenSearch from '../tokens/TokenSearch';

// Define the reusable project form
const ProjectForm = ({
    project,
    onSubmit,
    onClose,
    submitting,
    serverError
}) => {
    // Initialize form values for creation or editing
    const [formData, setFormData] = useState({
        name: project?.name || '',
        description: project?.description || '',
        tokenSymbol: project?.tokenSymbol || '',
        tokenAddress: project?.tokenAddress || '',
        network: project?.network || ''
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

    // Populate token identifiers from search results
    const handleTokenSelect = (token) => {
        setFormData((current) => ({
            ...current,
            tokenSymbol: token.symbol || '',
            tokenAddress: token.address || '',
            network: token.network || ''
        }));
    };

    // Validate and submit project data
    const handleSubmit = (event) => {
        event.preventDefault();

        if (submitting) {
            return;
        }

        if (!formData.name.trim()) {
            setError('Project name is required.');

            return;
        }

        onSubmit({
            name: formData.name.trim(),
            description: formData.description.trim(),
            tokenSymbol: formData.tokenSymbol
                .trim()
                .toUpperCase(),
            tokenAddress: formData.tokenAddress.trim(),
            network: formData.network.trim()
        });
    };

    return (
        <Modal
            title={
                project
                    ? 'Edit Research Project'
                    : 'Create Research Project'
            }
            onClose={onClose}
            busy={submitting}
        >
            <p className="text-muted">
                Organize your on-chain research.
            </p>

            <form onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                    <label htmlFor="project-name">
                        Project Name *
                    </label>

                    <input
                        id="project-name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Chainlink Fundamental Research"
                        disabled={submitting}
                        required
                        aria-invalid={Boolean(error)}
                        aria-describedby={
                            error ? 'project-name-error' : undefined
                        }
                    />

                    {error && (
                        <p
                            id="project-name-error"
                            className="text-error text-small"
                            role="alert"
                        >
                            {error}
                        </p>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="project-description">
                        Description
                    </label>

                    <textarea
                        id="project-description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Describe your research objectives"
                        disabled={submitting}
                    />
                </div>

                <div className="form-group">
                    <TokenSearch
                        onSelect={handleTokenSelect}
                        disabled={submitting}
                    />
                </div>

                <div className="form-grid">
                    <div className="form-group">
                        <label htmlFor="token-symbol">
                            Token Symbol
                        </label>

                        <input
                            id="token-symbol"
                            name="tokenSymbol"
                            value={formData.tokenSymbol}
                            onChange={handleChange}
                            placeholder="LINK"
                            disabled={submitting}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="token-network">
                            Network
                        </label>

                        <input
                            id="token-network"
                            name="network"
                            value={formData.network}
                            onChange={handleChange}
                            placeholder="eth"
                            disabled={submitting}
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="token-address">
                        Token Contract Address
                    </label>

                    <input
                        id="token-address"
                        name="tokenAddress"
                        className="text-mono"
                        value={formData.tokenAddress}
                        onChange={handleChange}
                        placeholder="Token contract address"
                        disabled={submitting}
                    />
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
                            : project
                                ? 'Save Changes'
                                : 'Create Project'}
                    </button>
                </div>
            </form>
        </Modal>
    );
};

// Export the reusable project form
export default ProjectForm;