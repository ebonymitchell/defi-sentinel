// Import React state management
import { useState } from 'react';

// Import interface icons
import {
    BookOpen,
    ExternalLink,
    ChevronDown,
    ChevronUp
} from 'lucide-react';

// Import component styling
import '../../styles/tokens.css';

// Define resource categories and default display limits
const RESOURCE_ROWS = [
    {
        type: 'website',
        label: 'Website',
        limit: 1
    },
    {
        type: 'whitepaper',
        label: 'Whitepaper',
        limit: 1
    },
    {
        type: 'documentation',
        label: 'Documentation',
        limit: 1
    },
    {
        type: 'blog',
        label: 'Blog',
        limit: 1
    },
    {
        type: 'announcement',
        label: 'Announcements',
        limit: 1
    },
    {
        type: 'explorer',
        label: 'Explorers',
        limit: 2
    },
    {
        type: 'repository',
        label: 'Source Code',
        limit: 2
    },
    {
        type: 'governance',
        label: 'Governance',
        limit: 2
    },
    {
        type: 'research',
        label: 'Research',
        limit: 1
    }
];

// Define supported social and community platforms
const COMMUNITY_TYPES = [
    'twitter',
    'discord',
    'telegram',
    'reddit',
    'instagram',
    'linkedin',
    'facebook',
    'forum',
    'community'
];

// Define readable social platform names
const COMMUNITY_LABELS = {
    twitter: 'X / Twitter',
    discord: 'Discord',
    telegram: 'Telegram',
    reddit: 'Reddit',
    instagram: 'Instagram',
    linkedin: 'LinkedIn',
    facebook: 'Facebook',
    forum: 'Forum',
    community: 'Community'
};

// Define recognizable blockchain explorer names
const EXPLORER_LABELS = {
    'etherscan.io': 'Etherscan',
    'ethplorer.io': 'Ethplorer',
    'bscscan.com': 'BscScan',
    'polygonscan.com': 'PolygonScan',
    'arbiscan.io': 'Arbiscan',
    'basescan.org': 'BaseScan',
    'optimistic.etherscan.io': 'Optimism',
    'snowtrace.io': 'Snowtrace',
    'avascan.info': 'Avascan',
    'ftmscan.com': 'FTMScan',
    'gnosisscan.io': 'GnosisScan',
    'nearblocks.io': 'Nearblocks',
    'solscan.io': 'Solscan',
    'solana.fm': 'SolanaFM',
    'uniscan.xyz': 'Uniscan',
    'lineascan.build': 'LineaScan',
    'scrollscan.com': 'ScrollScan',
    'scan.meter.io': 'Meter'
};

// Associate supported networks with relevant explorers
const NETWORK_EXPLORERS = {
    eth: [
        'etherscan.io',
        'ethplorer.io'
    ],
    base: [
        'basescan.org'
    ],
    bsc: [
        'bscscan.com'
    ],
    polygon_pos: [
        'polygonscan.com'
    ],
    arbitrum: [
        'arbiscan.io'
    ],
    optimism: [
        'optimistic.etherscan.io'
    ],
    avax: [
        'snowtrace.io',
        'avascan.info'
    ],
    ftm: [
        'ftmscan.com'
    ],
    gnosis: [
        'gnosisscan.io'
    ],
    near: [
        'nearblocks.io'
    ],
    solana: [
        'solscan.io',
        'solana.fm'
    ],
    linea: [
        'lineascan.build'
    ],
    scroll: [
        'scrollscan.com'
    ]
};

// Validate external resource URLs before rendering links
const getSafeUrl = (value) => {
    if (typeof value !== 'string' || !value.trim()) {
        return null;
    }

    try {
        const url = new URL(value);

        // Restrict links to HTTP and HTTPS without credentials
        if (
            !['http:', 'https:'].includes(url.protocol) ||
            !url.hostname ||
            url.username ||
            url.password
        ) {
            return null;
        }

        return url.href;
    } catch {
        // Exclude malformed resource URLs
        return null;
    }
};

// Remove unnecessary prefixes from displayed hostnames
const formatHostname = (hostname) => {
    return hostname.replace(/^www\./i, '');
};

// Generate compact and recognizable resource labels
const getResourceLabel = (resource) => {
    const { type, hostname, url } = resource;

    // Display recognizable social platform names
    if (Object.hasOwn(COMMUNITY_LABELS, type)) {
        return COMMUNITY_LABELS[type];
    }

    // Display recognizable blockchain explorer names
    if (type === 'explorer') {
        return Object.hasOwn(EXPLORER_LABELS, hostname)
            ? EXPLORER_LABELS[hostname]
            : hostname;
    }

    // Identify common source code hosting platforms
    if (type === 'repository') {
        if (
            hostname === 'github.com' ||
            hostname === 'gitlab.com' ||
            hostname === 'bitbucket.org'
        ) {
            // Extract the repository name when available
            const segments = new URL(url).pathname
                .split('/')
                .filter(Boolean);

            if (segments.length >= 2) {
                return segments[1];
            }

            if (hostname === 'github.com') {
                return 'GitHub';
            }

            if (hostname === 'gitlab.com') {
                return 'GitLab';
            }

            return 'Bitbucket';
        }
    }

    // Identify common governance platforms
    if (type === 'governance') {
        if (
            hostname === 'snapshot.org' ||
            hostname === 'snapshot.box'
        ) {
            return 'Snapshot';
        }

        if (hostname === 'tally.xyz') {
            return 'Tally';
        }
    }

    // Display the destination hostname for other resources
    return hostname;
};

// Normalize resources for safe and consistent rendering
const prepareResources = (resources) => {
    if (!Array.isArray(resources)) {
        return [];
    }

    // Store unique resources using validated URLs as keys
    const uniqueResources = new Map();

    // Collect supported resource categories
    const supportedTypes = new Set([
        ...RESOURCE_ROWS.map((row) => row.type),
        ...COMMUNITY_TYPES
    ]);

    for (const resource of resources) {
        const url = getSafeUrl(resource?.url);

        // Exclude invalid and duplicate resource links
        if (!url || uniqueResources.has(url)) {
            continue;
        }

        // Preserve recognized categories and provide a fallback
        const type = supportedTypes.has(resource.type)
            ? resource.type
            : 'research';

        // Preserve the destination hostname
        const hostname = formatHostname(
            new URL(url).hostname
        );

        // Initialize the normalized resource
        const normalizedResource = {
            type,
            url,
            hostname
        };

        // Generate a compact display label
        normalizedResource.label = getResourceLabel(
            normalizedResource
        );

        uniqueResources.set(url, normalizedResource);
    }

    return [...uniqueResources.values()];
};

// Prioritize explorers associated with the selected network
const prioritizeExplorers = (resources, network) => {
    const preferredHosts =
        NETWORK_EXPLORERS[network?.toLowerCase()] || [];

    // Determine the priority of an explorer hostname
    const getPriority = (resource) => {
        const index = preferredHosts.indexOf(
            resource.hostname
        );

        return index === -1
            ? preferredHosts.length
            : index;
    };

    // Sort a copy without modifying the original resources
    return [...resources].sort(
        (first, second) =>
            getPriority(first) - getPriority(second)
    );
};

// Prioritize dedicated blog and documentation destinations
const prioritizeResources = (resources, type) => {
    const preferredPrefix =
        type === 'blog'
            ? 'blog.'
            : type === 'documentation'
                ? 'docs.'
                : null;

    // Preserve provider ordering for other resource categories
    if (!preferredPrefix) {
        return resources;
    }

    // Prefer dedicated subdomains when available
    return [...resources].sort((first, second) => {
        const firstPriority = first.hostname.startsWith(
            preferredPrefix
        ) ? 0 : 1;

        const secondPriority = second.hostname.startsWith(
            preferredPrefix
        ) ? 0 : 1;

        return firstPriority - secondPriority;
    });
};

// Display a compact external resource link
const ResourceLink = ({ resource }) => {
    return (
        <a
            className="token-resource-link"
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            title={resource.url}
            aria-label={`${resource.label}: ${resource.url} (opens in a new tab)`}
        >
            <span>{resource.label}</span>

            <ExternalLink
                size={12}
                aria-hidden="true"
            />
        </a>
    );
};

// Display an expandable row of related resources
const ResourceRow = ({
    label,
    resources,
    limit = 1
}) => {
    // Manage the expanded state of the resource row
    const [expanded, setExpanded] = useState(false);

    // Determine whether additional resources are available
    const remainingCount = Math.max(
        0,
        resources.length - limit
    );

    // Limit the default number of displayed resources
    const visibleResources = expanded
        ? resources
        : resources.slice(0, limit);

    // Exclude empty resource categories
    if (resources.length === 0) {
        return null;
    }

    return (
        <div className="token-resource-row">
            {/* Display the resource category label */}
            <dt className="token-resource-row-label">
                {label}
            </dt>

            {/* Display compact resource links */}
            <dd className="token-resource-links">
                {visibleResources.map((resource) => (
                    <ResourceLink
                        key={resource.url}
                        resource={resource}
                    />
                ))}

                {/* Reveal additional resources when requested */}
                {remainingCount > 0 && (
                    <button
                        type="button"
                        className="token-resource-toggle"
                        aria-expanded={expanded}
                        aria-label={
                            expanded
                                ? `Show fewer ${label.toLowerCase()}`
                                : `Show ${remainingCount} more ${label.toLowerCase()}`
                        }
                        onClick={() => {
                            setExpanded((current) => !current);
                        }}
                    >
                        {expanded
                            ? 'Show less'
                            : `+${remainingCount} more`}

                        {expanded ? (
                            <ChevronUp
                                size={14}
                                aria-hidden="true"
                            />
                        ) : (
                            <ChevronDown
                                size={14}
                                aria-hidden="true"
                            />
                        )}
                    </button>
                )}
            </dd>
        </div>
    );
};

// Organize community resources by platform
const prepareCommunityResources = (resources) => {
    const primaryResources = [];
    const additionalResources = [];

    // Select one primary resource for each platform
    for (const type of COMMUNITY_TYPES) {
        const platformResources = resources.filter(
            (resource) => resource.type === type
        );

        if (platformResources.length > 0) {
            primaryResources.push(platformResources[0]);

            additionalResources.push(
                ...platformResources.slice(1)
            );
        }
    }

    // Preserve additional platform links behind expansion
    return {
        resources: [
            ...primaryResources,
            ...additionalResources
        ],
        limit: primaryResources.length
    };
};

// Display compact token research resources
const TokenResearchResources = ({
    data,
    loading,
    error,
    hasToken,
    network
}) => {
    // Extract and normalize the shared metadata resources
    const resources = prepareResources(
        data?.metadata?.resources
    );

    // Organize social and community resources
    const community = prepareCommunityResources(
        resources
    );

    // Determine whether metadata is available
    const metadataAvailable =
        hasToken &&
        !loading &&
        !error &&
        data?.available === true;

    return (
        <section
            className="card token-research-resources"
            aria-labelledby="token-research-resources-title"
        >
            {/* Display the research resources heading */}
            <div className="market-header">
                <div className="market-heading">
                    <BookOpen
                        size={20}
                        aria-hidden="true"
                    />

                    <h2 id="token-research-resources-title">
                        Research Resources
                    </h2>
                </div>

                {/* Display the number of available resources */}
                {metadataAvailable && resources.length > 0 && (
                    <span className="token-resource-count">
                        {resources.length}{' '}
                        {resources.length === 1
                            ? 'resource'
                            : 'resources'}
                    </span>
                )}
            </div>

            {/* Display guidance when no token is selected */}
            {!hasToken && (
                <p
                    className="market-message"
                    role="status"
                >
                    Add a token network and contract address
                    to discover associated research resources.
                </p>
            )}

            {/* Display resource retrieval progress */}
            {hasToken && loading && (
                <p
                    className="market-message"
                    role="status"
                >
                    Retrieving token research resources...
                </p>
            )}

            {/* Display metadata retrieval errors */}
            {hasToken && !loading && error && (
                <p className="market-error">
                    Research resources could not be retrieved.
                    Use the refresh control in Token Overview
                    to try again.
                </p>
            )}

            {/* Display feedback when metadata is unavailable */}
            {hasToken &&
                !loading &&
                !error &&
                data?.available === false && (
                    <p
                        className="market-message"
                        role="status"
                    >
                        Research resources are not currently
                        available for this token.
                    </p>
                )}

            {/* Handle available metadata without research resources */}
            {metadataAvailable && resources.length === 0 && (
                <p
                    className="market-message"
                    role="status"
                >
                    No research resources were supplied
                    for this token.
                </p>
            )}

            {/* Display the streamlined research resource layout */}
            {metadataAvailable && resources.length > 0 && (
                <>
                    <dl
                        key={`${network}:${data.coinGeckoId}`}
                        className="token-resource-rows"
                    >
                        {/* Display protocol and technical resources */}
                        {RESOURCE_ROWS.map((row) => {
                            // Retrieve resources for the current category
                            const categoryResources =
                                resources.filter(
                                    (resource) =>
                                        resource.type === row.type
                                );

                            // Prioritize relevant or dedicated destinations
                            const orderedResources =
                                row.type === 'explorer'
                                    ? prioritizeExplorers(
                                        categoryResources,
                                        network
                                    )
                                    : prioritizeResources(
                                        categoryResources,
                                        row.type
                                    );

                            return (
                                <ResourceRow
                                    key={row.type}
                                    label={row.label}
                                    resources={orderedResources}
                                    limit={row.limit}
                                />
                            );
                        })}

                        {/* Display social and community platforms */}
                        <ResourceRow
                            label="Community"
                            resources={community.resources}
                            limit={community.limit}
                        />
                    </dl>

                    {/* Display provider attribution and security guidance */}
                    <div className="token-resource-footer">
                        <p className="market-disclaimer">
                            Source:{' '}

                            <a
                                href="https://www.coingecko.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                CoinGecko
                            </a>
                        </p>

                        <p className="market-disclaimer">
                            External resources are not independently
                            verified. Always verify websites and
                            contract addresses before connecting a
                            wallet or signing a transaction.
                        </p>
                    </div>
                </>
            )}
        </section>
    );
};

// Export the token research resources component
export default TokenResearchResources;