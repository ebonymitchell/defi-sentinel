// Import React hooks
import { useState } from 'react';

// Import interface icons
import {
    Info,
    RefreshCw,
    ChevronDown,
    ChevronUp
} from 'lucide-react';

// Import reusable interface components
import CollapsibleSection from '../ui/CollapsibleSection';

// Import token research styles
import '../../styles/tokens.css';

// Define the initial number of visible token categories
const DEFAULT_CATEGORY_LIMIT = 8;

// Format metadata retrieval timestamps for display
const formatTimestamp = (timestamp) => {
    if (!timestamp) {
        return 'Unavailable';
    }

    const date = new Date(timestamp);

    if (Number.isNaN(date.getTime())) {
        return 'Unavailable';
    }

    return date.toLocaleString();
};

// Define the token overview component
const TokenOverview = ({
    data,
    loading,
    error,
    hasToken,
    refresh
}) => {
    // Manage the visibility of additional token categories
    const [categoriesExpanded, setCategoriesExpanded] = useState(false);

    // Extract descriptive token metadata
    const metadata = data?.metadata;
    const description = metadata?.description || '';

    // Ensure token categories are available as an array
    const categories = Array.isArray(metadata?.categories)
        ? metadata.categories
        : [];

    // Determine whether additional categories are available
    const hasAdditionalCategories =
        categories.length > DEFAULT_CATEGORY_LIMIT;

    // Limit visible categories unless the user expands the list
    const visibleCategories = categoriesExpanded
        ? categories
        : categories.slice(0, DEFAULT_CATEGORY_LIMIT);

    // Toggle the visibility of additional categories
    const toggleCategories = () => {
        setCategoriesExpanded((current) => !current);
    };

    return (
        <CollapsibleSection
            title="Token Overview"
            icon={Info}
            className="token-overview"
            defaultExpanded={false}
            actions={
                hasToken && (
                    <button
                        type="button"
                        className="btn-secondary"
                        onClick={refresh}
                        disabled={loading}
                    >
                        <RefreshCw
                            size={16}
                            aria-hidden="true"
                        />

                        {loading ? 'Refreshing...' : 'Refresh'}
                    </button>
                )
            }
        >
            {/* Display guidance when no token is associated */}
            {!hasToken && (
                <p className="text-muted">
                    Associate a token with this research project
                    to view descriptive token information.
                </p>
            )}

            {/* Display metadata loading feedback */}
            {hasToken && loading && (
                <p
                    className="text-muted"
                    role="status"
                >
                    Loading token information...
                </p>
            )}

            {/* Display metadata retrieval errors */}
            {hasToken && !loading && error && (
                <p
                    className="workspace-error"
                    role="alert"
                >
                    {error}
                </p>
            )}

            {/* Display feedback when metadata is unavailable */}
            {hasToken &&
                !loading &&
                !error &&
                data?.available === false && (
                    <p className="text-muted">
                        {data.reason ||
                            'Descriptive token information is unavailable.'}
                    </p>
                )}

            {/* Display available descriptive token metadata */}
            {hasToken &&
                !loading &&
                !error &&
                data?.available === true &&
                metadata && (
                    <>
                        {/* Display the token identity */}
                        <div className="token-overview-identity">
                            {metadata.imageUrl && (
                                <img
                                    key={metadata.imageUrl}
                                    src={metadata.imageUrl}
                                    alt=""
                                    className="token-overview-image"
                                    loading="lazy"
                                    referrerPolicy="no-referrer"
                                    onError={(event) => {
                                        event.currentTarget.hidden = true;
                                    }}
                                />
                            )}

                            <div>
                                <h3 className="token-overview-name">
                                    {metadata.name || 'Unknown Token'}

                                    {metadata.symbol && (
                                        <span className="text-muted">
                                            {' '}
                                            ({metadata.symbol.toUpperCase()})
                                        </span>
                                    )}
                                </h3>

                                {metadata.coinGeckoId && (
                                    <p className="text-muted text-small">
                                        CoinGecko ID: {metadata.coinGeckoId}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Display the token description */}
                        <div className="token-overview-section">
                            <h3>About</h3>

                            <p className="token-overview-description">
                                {description ||
                                    'No token description is available.'}
                            </p>
                        </div>

                        {/* Display available token categories */}
                        {categories.length > 0 && (
                            <div className="token-overview-section">
                                <div className="market-header">
                                    <h3>Categories</h3>

                                    <span className="token-resource-count">
                                        {categories.length}
                                    </span>
                                </div>

                                {/* Display the currently visible categories */}
                                <ul
                                    id="token-category-list"
                                    className="token-category-list"
                                >
                                    {visibleCategories.map((category) => (
                                        <li
                                            key={category}
                                            className="token-category-badge"
                                        >
                                            {category}
                                        </li>
                                    ))}
                                </ul>

                                {/* Allow users to expand or collapse categories */}
                                {hasAdditionalCategories && (
                                    <button
                                        type="button"
                                        className="btn-secondary"
                                        onClick={toggleCategories}
                                        aria-expanded={categoriesExpanded}
                                        aria-controls="token-category-list"
                                    >
                                        {categoriesExpanded ? (
                                            <>
                                                <ChevronUp
                                                    size={16}
                                                    aria-hidden="true"
                                                />

                                                Show fewer categories
                                            </>
                                        ) : (
                                            <>
                                                <ChevronDown
                                                    size={16}
                                                    aria-hidden="true"
                                                />

                                                Show all {categories.length}
                                                {' '}categories
                                            </>
                                        )}
                                    </button>
                                )}
                            </div>
                        )}

                        {/* Display metadata source and retrieval information */}
                        <footer className="token-overview-section">
                            <p className="text-muted text-small">
                                Source: {data.source || 'CoinGecko'}
                            </p>

                            <p className="text-muted text-small">
                                Retrieved: {formatTimestamp(data.retrievedAt)}
                            </p>

                            {/* Clarify the limitations of third-party metadata */}
                            <p className="text-muted text-small">
                                Token information is provided by third-party
                                sources and should be independently verified
                                before making research or investment decisions.
                            </p>
                        </footer>
                    </>
                )}
        </CollapsibleSection>
    );
};

// Export the token overview component
export default TokenOverview;