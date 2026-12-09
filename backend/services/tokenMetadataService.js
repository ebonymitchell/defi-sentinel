// Import CoinGecko token lookup and metadata retrieval services
const {
    getToken,
    getCoinMetadata
} = require('./geckoTerminalService');

// Define supported resource categories
const RESOURCE_LABELS = {
    website: 'Official Website',
    whitepaper: 'Whitepaper',
    documentation: 'Documentation',
    explorer: 'Blockchain Explorer',
    repository: 'Source Code Repository',
    governance: 'Governance',
    announcement: 'Announcements',
    blog: 'Blog',
    twitter: 'X / Twitter',
    discord: 'Discord',
    telegram: 'Telegram',
    reddit: 'Reddit',
    instagram: 'Instagram',
    linkedin: 'LinkedIn',
    facebook: 'Facebook',
    forum: 'Community Forum',
    community: 'Community Resource',
    research: 'Research Resource'
};

// Create standardized service errors
const createServiceError = (message, statusCode) => {
    const error = new Error(message);
    error.statusCode = statusCode;

    return error;
};

// Normalize optional string values
const normalizeString = (value) => {
    return typeof value === 'string'
        ? value.trim()
        : '';
};

// Normalize optional arrays
const normalizeArray = (value) => {
    return Array.isArray(value) ? value : [];
};

// Decode common HTML entities and numeric character references
const decodeHtmlEntities = (value) => {
    // Map supported named HTML entities to plain text characters
    const entities = {
        amp: '&',
        lt: '<',
        gt: '>',
        quot: '"',
        apos: "'",
        nbsp: ' ',
        ndash: '–',
        mdash: '—',
        lsquo: '‘',
        rsquo: '’',
        ldquo: '“',
        rdquo: '”',
        hellip: '…'
    };

    // Replace supported HTML entities with their decoded characters
    return value.replace(
        /&(#x[0-9a-f]+|#\d+|[a-z]+);/gi,
        (match, entity) => {
            // Decode numeric character references
            if (entity.startsWith('#')) {
                const hexadecimal =
                    entity[1]?.toLowerCase() === 'x';

                // Convert hexadecimal or decimal references into code points
                const codePoint = hexadecimal
                    ? parseInt(entity.slice(2), 16)
                    : parseInt(entity.slice(1), 10);

                // Reject invalid Unicode code points
                if (
                    Number.isInteger(codePoint) &&
                    codePoint > 0 &&
                    codePoint <= 0x10ffff &&
                    !(codePoint >= 0xd800 && codePoint <= 0xdfff)
                ) {
                    return String.fromCodePoint(codePoint);
                }

                return '';
            }

            // Decode supported named HTML entities
            return Object.hasOwn(entities, entity.toLowerCase())
                ? entities[entity.toLowerCase()]
                : match;
        }
    );
};

// Normalize external descriptions for plain text rendering
const normalizeDescription = (value) => {
    const description = normalizeString(value);

    // Preserve missing descriptions as null values
    if (!description) {
        return null;
    }

    // Remove HTML markup while preserving paragraph spacing
    const normalized = decodeHtmlEntities(description)
        .replace(
            /<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,
            ''
        )
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<\/(?:p|div|li|h[1-6])\s*>/gi, '\n\n')
        .replace(/<[^>]*>/g, '')
        .replace(/\r\n?/g, '\n')
        .replace(/[ \t]+/g, ' ')
        .replace(/[ \t]*\n[ \t]*/g, '\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim();

    // Return normalized text or null when no usable content remains
    return normalized || null;
};

// Validate external HTTP and HTTPS resource URLs
const normalizeUrl = (value) => {
    const candidate = normalizeString(value);

    // Reject unsupported protocols and malformed URL values
    if (
        !candidate ||
        candidate.length > 2048 ||
        !/^https?:\/\//i.test(candidate) ||
        /[\u0000-\u001f\u007f\\]/.test(candidate)
    ) {
        return null;
    }

    try {
        // Parse the candidate using the standard URL constructor
        const url = new URL(candidate);

        // Reject unsupported protocols and embedded credentials
        if (
            !['http:', 'https:'].includes(url.protocol) ||
            !url.hostname ||
            url.username ||
            url.password
        ) {
            return null;
        }

        // Return the normalized URL for consistent resource storage
        return url.href;
    } catch {
        // Exclude URLs that cannot be parsed
        return null;
    }
};

// Compare hostnames without accepting unrelated lookalike domains
const matchesDomain = (hostname, domain) => {
    return (
        hostname === domain ||
        hostname.endsWith(`.${domain}`)
    );
};

// Classify resources using provider fields and recognizable URLs
const classifyResource = (url, fallbackType) => {
    // Extract normalized hostname and path values for classification
    const parsedUrl = new URL(url);
    const hostname = parsedUrl.hostname.toLowerCase();
    const pathname = parsedUrl.pathname.toLowerCase();

    // Identify X and Twitter resources
    if (
        matchesDomain(hostname, 'twitter.com') ||
        matchesDomain(hostname, 'x.com')
    ) {
        return 'twitter';
    }

    // Identify Discord invitations and community pages
    if (
        matchesDomain(hostname, 'discord.com') ||
        matchesDomain(hostname, 'discord.gg') ||
        matchesDomain(hostname, 'discordapp.com') ||
        /^\/discord\/?$/.test(pathname)
    ) {
        return 'discord';
    }

    // Identify Telegram community resources
    if (
        matchesDomain(hostname, 't.me') ||
        matchesDomain(hostname, 'telegram.me') ||
        matchesDomain(hostname, 'telegram.org')
    ) {
        return 'telegram';
    }

    // Identify additional social and community platforms
    if (matchesDomain(hostname, 'reddit.com')) {
        return 'reddit';
    }

    if (matchesDomain(hostname, 'instagram.com')) {
        return 'instagram';
    }

    if (matchesDomain(hostname, 'linkedin.com')) {
        return 'linkedin';
    }

    if (matchesDomain(hostname, 'facebook.com')) {
        return 'facebook';
    }

    // Identify supported governance platforms
    if (
        matchesDomain(hostname, 'snapshot.org') ||
        matchesDomain(hostname, 'snapshot.box') ||
        matchesDomain(hostname, 'tally.xyz')
    ) {
        return 'governance';
    }

    // Identify whitepaper documents
    if (
        /(^|\/)whitepaper(?:s)?(?:[./_-]|$)/i.test(pathname) ||
        /whitepaper/i.test(pathname)
    ) {
        return 'whitepaper';
    }

    // Identify protocol documentation
    if (
        hostname.startsWith('docs.') ||
        hostname.startsWith('documentation.') ||
        /(^|\/)(docs|documentation)(\/|$)/.test(pathname)
    ) {
        return 'documentation';
    }

    // Identify community discussion forums
    if (
        hostname.startsWith('forum.') ||
        /(^|\/)forum(s)?(\/|$)/.test(pathname) ||
        matchesDomain(hostname, 'bitcointalk.org')
    ) {
        return 'forum';
    }

    // Identify project blogs
    if (
        hostname.startsWith('blog.') ||
        /(^|\/)blog(\/|$)/.test(pathname)
    ) {
        return 'blog';
    }

    // Identify source code repositories
    if (
        matchesDomain(hostname, 'github.com') ||
        matchesDomain(hostname, 'gitlab.com') ||
        matchesDomain(hostname, 'bitbucket.org')
    ) {
        return 'repository';
    }

    // Preserve the provider-based category when no match is found
    return fallbackType;
};

// Construct profile URLs from validated provider identifiers
const createProfileUrl = (baseUrl, identifier, pattern) => {
    // Normalize the identifier and remove a leading @ symbol
    const handle = normalizeString(identifier).replace(/^@/, '');

    // Reject identifiers that do not match platform requirements
    if (!handle || !pattern.test(handle)) {
        return null;
    }

    // Encode the validated identifier for safe URL construction
    return `${baseUrl}${encodeURIComponent(handle)}`;
};

// Normalize provider-supplied research and community resources
const normalizeResources = (links) => {
    // Store unique resources using normalized URLs as keys
    const resources = new Map();

    // Validate and classify individual resources
    const addResource = (value, fallbackType) => {
        const url = normalizeUrl(value);

        // Exclude invalid URLs and duplicate resources
        if (!url || resources.has(url)) {
            return;
        }

        // Determine the resource category using its normalized URL
        const type = classifyResource(url, fallbackType);

        // Store the classified resource with a descriptive label
        resources.set(url, {
            type,
            label: RESOURCE_LABELS[type] || 'Research Resource',
            url
        });
    };

    // Process collections of provider-supplied resources
    const addResources = (values, fallbackType) => {
        for (const value of normalizeArray(values)) {
            addResource(value, fallbackType);
        }
    };

    // Retrieve primary protocol research resources
    addResources(links.homepage, 'website');
    addResource(links.whitepaper, 'whitepaper');
    addResources(links.blockchain_site, 'explorer');

    // Retrieve documentation fields when supplied by the provider
    addResource(links.documentation, 'documentation');
    addResources(links.documentation, 'documentation');
    addResources(links.docs, 'documentation');
    addResource(links.docs, 'documentation');

    // Retrieve source code and governance resources
    addResources(links.repos_url?.github, 'repository');
    addResources(links.repos_url?.bitbucket, 'repository');
    addResource(links.snapshot_url, 'governance');
    addResources(links.announcement_url, 'announcement');

    // Retrieve community resources with URL-based classification
    addResources(links.official_forum_url, 'community');
    addResources(links.chat_url, 'community');
    addResource(links.subreddit_url, 'reddit');

    // Construct X profile URLs from provider identifiers
    addResource(
        createProfileUrl(
            'https://x.com/',
            links.twitter_screen_name,
            /^[a-zA-Z0-9_]{1,15}$/
        ),
        'twitter'
    );

    // Construct Telegram community URLs
    addResource(
        createProfileUrl(
            'https://t.me/',
            links.telegram_channel_identifier,
            /^[a-zA-Z0-9_]{1,64}$/
        ),
        'telegram'
    );

    // Construct Facebook profile URLs
    addResource(
        createProfileUrl(
            'https://www.facebook.com/',
            links.facebook_username,
            /^[a-zA-Z0-9.]{1,100}$/
        ),
        'facebook'
    );

    // Construct a forum link when a valid thread identifier exists
    const threadId = String(
        links.bitcointalk_thread_identifier ?? ''
    );

    if (/^[1-9]\d{0,15}$/.test(threadId)) {
        addResource(
            `https://bitcointalk.org/index.php?topic=${threadId}.0`,
            'forum'
        );
    }

    // Return the collection of unique normalized resources
    return [...resources.values()];
};

// Normalize descriptive token information
const normalizeMetadata = (result) => {
    // Remove empty and duplicate token categories
    const categories = [
        ...new Set(
            normalizeArray(result.categories)
                .map(normalizeString)
                .filter(Boolean)
        )
    ];

    // Preserve an empty resource collection when links are unavailable
    const links =
        result.links &&
        typeof result.links === 'object' &&
        !Array.isArray(result.links)
            ? result.links
            : {};

    // Return a consistent metadata structure
    return {
        coinGeckoId: result.id,
        name: normalizeString(result.name),
        symbol: normalizeString(result.symbol).toUpperCase(),
        description: normalizeDescription(result.description?.en),
        imageUrl:
            normalizeUrl(result.image?.large) ||
            normalizeUrl(result.image?.small) ||
            normalizeUrl(result.image?.thumb),
        categories,
        resources: normalizeResources(links)
    };
};

// Create an explicit unavailable metadata response
const createUnavailableResponse = (reason, coinId = null) => {
    return {
        available: false,
        reason,
        coinGeckoId: coinId,
        metadata: null,
        source: 'CoinGecko',
        retrievedAt: new Date().toISOString()
    };
};

// Resolve and retrieve metadata independently of market intelligence
const getTokenMetadata = async (network, tokenAddress) => {
    // Resolve the selected token using its network and contract address
    const tokenResult = await getToken(network, tokenAddress);
    const token = tokenResult.data?.attributes;

    // Reject requests when the selected token cannot be resolved
    if (!token) {
        throw createServiceError(
            'Token information was not found.',
            404
        );
    }

    // Extract the CoinGecko identifier without relying on token symbols
    const coinId = normalizeString(token.coingecko_coin_id);

    // Handle tokens without an available CoinGecko identifier
    if (!coinId) {
        return createUnavailableResponse(
            'This token does not have an available CoinGecko identifier.'
        );
    }

    // Reject unsupported identifiers before requesting metadata
    if (!/^[a-zA-Z0-9_-]{1,200}$/.test(coinId)) {
        return createUnavailableResponse(
            'This token does not have a supported CoinGecko identifier.'
        );
    }

    // Initialize storage for the descriptive metadata response
    let result;

    try {
        // Retrieve descriptive metadata through the shared API service
        result = await getCoinMetadata(coinId);
    } catch (error) {
        // Represent missing provider metadata as an unavailable state
        if (error.statusCode === 404) {
            return createUnavailableResponse(
                'CoinGecko metadata is not available for this token.',
                coinId
            );
        }

        // Preserve other provider errors for centralized error handling
        throw error;
    }

    // Return normalized metadata with source attribution
    return {
        available: true,
        reason: null,
        coinGeckoId: coinId,
        metadata: normalizeMetadata(result),
        source: 'CoinGecko',
        retrievedAt: new Date().toISOString()
    };
};

// Export metadata retrieval and normalization functions
module.exports = {
    getTokenMetadata,
    normalizeMetadata,
    normalizeDescription,
    normalizeUrl,
    normalizeResources
};