// Import React hooks
import { useId, useState } from 'react';

// Import interface icons
import {
    ChevronDown,
    ChevronUp
} from 'lucide-react';

// Import collapsible section styling
import '../../styles/tokens.css';

// Define a reusable collapsible research section
const CollapsibleSection = ({
    title,
    icon: Icon,
    children,
    actions,
    defaultExpanded = false,
    className = ''
}) => {
    // Manage the visibility of the section content
    const [expanded, setExpanded] = useState(defaultExpanded);

    // Generate unique identifiers for accessibility
    const sectionId = useId();
    const headingId = `${sectionId}-heading`;
    const contentId = `${sectionId}-content`;

    // Toggle the visibility of the section content
    const toggleSection = () => {
        setExpanded((current) => !current);
    };

    return (
        <section
            className={`card collapsible-section ${className}`.trim()}
            aria-labelledby={headingId}
        >
            {/* Display the section heading and available controls */}
            <div className="collapsible-section-header">
                <h2
                    id={headingId}
                    className="collapsible-section-heading"
                >
                    {/* Provide an accessible section expansion control */}
                    <button
                        type="button"
                        className="collapsible-section-toggle"
                        onClick={toggleSection}
                        aria-expanded={expanded}
                        aria-controls={contentId}
                    >
                        <span className="collapsible-section-title">
                            {Icon && (
                                <Icon
                                    size={20}
                                    aria-hidden="true"
                                />
                            )}

                            <span>{title}</span>
                        </span>

                        {/* Indicate the current expansion state */}
                        {expanded ? (
                            <ChevronUp
                                size={20}
                                className="collapsible-section-chevron"
                                aria-hidden="true"
                            />
                        ) : (
                            <ChevronDown
                                size={20}
                                className="collapsible-section-chevron"
                                aria-hidden="true"
                            />
                        )}
                    </button>
                </h2>
            </div>

            {/* Preserve mounted content while the section is collapsed */}
            <div
                id={contentId}
                className="collapsible-section-content"
                hidden={!expanded}
            >
                {/* Display optional section-specific controls */}
                {actions && (
                    <div className="collapsible-section-actions">
                        {actions}
                    </div>
                )}

                {/* Display the supplied section content */}
                {children}
            </div>
        </section>
    );
};

// Export the reusable collapsible section component
export default CollapsibleSection;