// Import React state management
import { useState } from 'react';

// Import interface icons
import {
    Info,
    RefreshCw,
    ChevronDown,
    ChevronUp
} from 'lucide-react';

// Import component styling
import '../../styles/tokens.css';

// Define the default number of visible token categories
const DEFAULT_CATEGORY_LIMIT = 8;

// Format the metadata retrieval timestamp
const formatTimestamp = (value) => {
    if (!value) {
        return 'Unavailable';
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return 'Unavailable';
    }

    return date.toLocaleString();
};

// Display token identity and descriptive metadata
const TokenOverview = ({
    data,
    loading,
    error,
    hasToken,
    refresh
}) => {
    // Manage the expanded state of the category list
    const [categoriesExpanded, setCategoriesExpanded] = useState(false);

    // Extract available token metadata
    const metadata = data?.metadata;

    // Preserve unavailable descriptions as empty values
    const description = metadata?.description || '';

    // Ensure categories are available as an array
    const categories = Array.isArray(metadata?.categories)
        ? metadata.categories
        : [];

    // Determine whether the category list requires expansion
    const hasAdditionalCategories =
        categories.length > DEFAULT_CATEGORY_LIMIT;

    // Limit visible categories unless the list is expanded
    const visibleCategories = categoriesExpanded
        ? categories
        : categories.slice(0, DEFAULT_CATEGORY_LIMIT);

    // Toggle the visibility of additional categories
    const toggleCategories = () => {
        setCategoriesExpanded((current) => !current);
    };

    return (
        <section
            className="card token-overview"
            aria-labelledby="token-overview-title"
        >
            {/* Display the overview heading and refresh control */}
            <div className="market-header">
                <div className="market-heading">
                    <Info
                        size={20}
                        aria-hidden="true"
                    />

                    <h2 id="token-overview-title">
                        Token Overview
                    </h2>
                </div>

                {hasToken && (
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

                        {loading ? 'Loading...' : 'Refresh'}
                    </button>
                )}
            </div>

            {/* Display guidance when no token is selected */}
            {!hasToken && (
                <p
                    className="market-message"
                    role="status"
                >
                    Add a token network and contract address
                    to this project to view token information.
                </p>
            )}

            {/* Display metadata retrieval progress */}
            {hasToken && loading && (
                <p
                    className="market-message"
                    role="status"
                >
                    Retrieving token information from
                    CoinGecko...
                </p>
            )}

            {/* Display metadata request errors */}
            {hasToken && !loading && error && (
                <p
                    className="market-error"
                    role="alert"
                >
                    {error}
                </p>
            )}

            {/* Display unavailable metadata feedback */}
            {hasToken &&
                !loading &&
                !error &&
                data?.available === false && (
                    <p
                        className="market-message"
                        role="status"
                    >
                        {data.reason ||
                            'Token information is not currently available.'}
                    </p>
                )}

            {/* Display successfully retrieved token metadata */}
            {hasToken &&
                !loading &&
                !error &&
                data?.available &&
                metadata && (
                    <>
                        {/* Display token identity */}
                        <div className="token-overview-identity">
                            {metadata.imageUrl && (
                                <img
                                    key={metadata.imageUrl}
                                    className="token-overview-image"
                                    src={metadata.imageUrl}
                                    alt=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer"
                                    onError={(event) => {
                                        event.currentTarget.hidden = true;
                                    }}
                                />
                            )}

                            <div className="token-overview-name">
                                <h3>
                                    {metadata.name || 'Token'}

                                    {metadata.symbol
                                        ? ` (${metadata.symbol.toUpperCase()})`
                                        : ''}
                                </h3>

                                {data.coinGeckoId && (
                                    <p className="text-muted text-small">
                                        CoinGecko ID: {data.coinGeckoId}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Display the normalized token description */}
                        <div className="token-overview-section">
                            <h3>About the Token</h3>

                            <p className="token-overview-description">
                                {description ||
                                    'No token description is currently available.'}
                            </p>
                        </div>

                        {/* Display expandable token categories */}
                        <div className="token-overview-section">
                            <div className="market-header">
                                <h3>Categories</h3>

                                {categories.length > 0 && (
                                    <span className="token-resource-count">
                                        {categories.length}{' '}
                                        {categories.length === 1
                                            ? 'category'
                                            : 'categories'}
                                    </span>
                                )}
                            </div>

                            {categories.length > 0 ? (
                                <>
                                    {/* Display the currently visible categories */}
                                    <ul
                                        id="token-category-list"
                                        className="token-category-list"
                                    >
                                        {visibleCategories.map((category) => (
                                            <li
                                                key={category}
                                                className="token-category"
                                            >
                                                {category}
                                            </li>
                                        ))}
                                    </ul>

                                    {/* Allow users to expand or collapse additional categories */}
                                    {hasAdditionalCategories && (
                                        <div>
                                            <button
                                                type="button"
                                                className="btn-secondary"
                                                onClick={toggleCategories}
                                                aria-expanded={categoriesExpanded}
                                                aria-controls="token-category-list"
                                            >
                                                {categoriesExpanded ? (
                                                    <ChevronUp
                                                        size={16}
                                                        aria-hidden="true"
                                                    />
                                                ) : (
                                                    <ChevronDown
                                                        size={16}
                                                        aria-hidden="true"
                                                    />
                                                )}

                                                {categoriesExpanded
                                                    ? 'Show fewer categories'
                                                    : `Show all ${categories.length} categories`}
                                            </button>
                                        </div>
                                    )}
                                </>
                            ) : (
                                <p className="market-message">
                                    No token categories are currently
                                    available.
                                </p>
                            )}
                        </div>

                        {/* Display metadata source attribution */}
                        <div className="market-metadata">
                            <div className="market-metadata-row">
                                <span>Metadata Source</span>

                                <a
                                    href="https://www.coingecko.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {data.source || 'CoinGecko'}
                                </a>
                            </div>

                            <div className="market-metadata-row">
                                <span>Last Retrieved</span>

                                <span>
                                    {formatTimestamp(data.retrievedAt)}
                                </span>
                            </div>
                        </div>

                        {/* Explain third-party metadata limitations */}
                        <p className="market-disclaimer">
                            Token descriptions and categories are
                            supplied by third-party providers and
                            are not independently verified.
                            Metadata may be cached or delayed.
                        </p>
                    </>
                )}
        </section>
    );
};

// Export the token overview component
export default TokenOverview;