// Configure the DefiLlama API base URL
const BASE_URL = 'https://api.llama.fi';

// Configure cache expiration and request timeout durations
const CACHE_TTL = 5 * 60 * 1000;
const REQUEST_TIMEOUT = 10000;

// Limit cache storage and concurrent external requests
const MAX_CACHE_ENTRIES = 100;
const MAX_PENDING_REQUESTS = 5;

// Initialize response cache and pending request storage
const cache = new Map();
const pendingRequests = new Map();

// Associate verified CoinGecko identifiers with parent protocols
const protocolMappings = new Map([
    ['aave', { slug: 'aave', name: 'Aave' }],
    ['uniswap', { slug: 'uniswap', name: 'Uniswap' }],
    ['chainlink', { slug: 'chainlink', name: 'Chainlink' }]
]);

// Retrieve an unexpired cached response
const getCachedResponse = (key) => {
    const entry = cache.get(key);

    // Return null when no cached response exists
    if (!entry) {
        return null;
    }

    // Remove expired cache entries before returning data
    if (Date.now() >= entry.expiresAt) {
        cache.delete(key);

        return null;
    }

    return entry.data;
};

// Store responses while maintaining bounded cache storage
const setCachedResponse = (key, data) => {
    const now = Date.now();

    // Remove expired entries to reclaim cache capacity
    for (const [cacheKey, entry] of cache) {
        if (now >= entry.expiresAt) {
            cache.delete(cacheKey);
        }
    }

    // Evict the earliest inserted entry when capacity is reached
    if (cache.size >= MAX_CACHE_ENTRIES) {
        const oldestKey = cache.keys().next().value;

        cache.delete(oldestKey);
    }

    // Store the response with its expiration timestamp
    cache.set(key, {
        data,
        expiresAt: now + CACHE_TTL
    });
};

// Retrieve JSON data from DefiLlama
const requestDefiLlama = async (path) => {
    // Check for an existing cached response
    const cached = getCachedResponse(path);

    // Reuse cached data to reduce external API requests
    if (cached !== null) {
        return cached;
    }

    // Reuse an active request for the same endpoint
    if (pendingRequests.has(path)) {
        return pendingRequests.get(path);
    }

    // Prevent excessive concurrent external requests
    if (pendingRequests.size >= MAX_PENDING_REQUESTS) {
        throw new Error(
            'DefiLlama request capacity reached.'
        );
    }

    // Create an external API request with a configured timeout
    const request = (async () => {
        const response = await fetch(
            `${BASE_URL}${path}`,
            {
                headers: {
                    Accept: 'application/json'
                },
                signal: AbortSignal.timeout(
                    REQUEST_TIMEOUT
                )
            }
        );

        // Reject unsuccessful HTTP responses
        if (!response.ok) {
            throw new Error(
                `DefiLlama request failed with status ${response.status}.`
            );
        }

        // Parse the provider response
        const data = await response.json();

        // Cache successfully retrieved data
        setCachedResponse(path, data);

        return data;
    })().finally(() => {
        // Remove completed or failed requests from pending storage
        pendingRequests.delete(path);
    });

    // Register the active request to prevent duplicate requests
    pendingRequests.set(path, request);

    return request;
};

// Resolve protocols using CoinGecko identifiers
const resolveProtocol = async (coinId) => {
    // Reject missing or invalid CoinGecko identifiers
    if (
        typeof coinId !== 'string' ||
        !coinId.trim()
    ) {
        return null;
    }

    // Normalize the identifier for consistent protocol matching
    const identifier = coinId.trim().toLowerCase();

    // Prioritize explicitly verified protocol mappings
    if (protocolMappings.has(identifier)) {
        return protocolMappings.get(identifier);
    }

    // Retrieve the DefiLlama protocol directory
    const protocols = await requestDefiLlama('/protocols');

    // Validate the protocol directory response
    if (!Array.isArray(protocols)) {
        throw new Error(
            'Invalid DefiLlama protocol response.'
        );
    }

    // Identify protocols associated with the CoinGecko identifier
    const matches = protocols.filter(
        (protocol) => protocol.gecko_id === identifier
    );

    // Store unique protocol candidates by their resolved slugs
    const candidates = new Map();

    // Resolve matching protocol versions to their parent
    for (const protocol of matches) {
        const parent = protocol.parentProtocol;

        // Extract the parent slug or use the individual protocol slug
        const slug =
            typeof parent === 'string' &&
            parent.startsWith('parent#')
                ? parent.slice(7)
                : protocol.slug;

        // Exclude missing or invalid protocol slugs
        if (
            typeof slug !== 'string' ||
            !/^[a-z0-9-]+$/.test(slug)
        ) {
            continue;
        }

        // Store the resolved protocol and its display name
        candidates.set(slug, {
            slug,
            name: parent
                ? slug
                    .split('-')
                    .map(
                        (word) =>
                            word.charAt(0).toUpperCase() +
                            word.slice(1)
                    )
                    .join(' ')
                : protocol.name || slug
        });
    }

    // Avoid selecting an ambiguous protocol association
    if (candidates.size !== 1) {
        return null;
    }

    // Return the uniquely resolved protocol
    return candidates.values().next().value;
};

// Retrieve protocol-wide total value locked
const getProtocolTvl = async (coinId) => {
    try {
        // Resolve the token to its associated protocol
        const protocol = await resolveProtocol(coinId);

        // Preserve unavailable protocol associations as null values
        if (!protocol) {
            return null;
        }

        // Retrieve aggregate TVL for the resolved protocol
        const result = await requestDefiLlama(
            `/tvl/${encodeURIComponent(protocol.slug)}`
        );

        // Reject missing or invalid TVL values
        if (
            typeof result !== 'number' ||
            !Number.isFinite(result) ||
            result < 0
        ) {
            return null;
        }

        // Return normalized protocol TVL and source attribution
        return {
            name: protocol.name,
            slug: protocol.slug,
            tvlUsd: result,
            source: 'DefiLlama'
        };
    } catch (error) {
        // Preserve CoinGecko data when DefiLlama is unavailable
        console.warn(
            'DefiLlama market data unavailable:',
            error.message
        );

        return null;
    }
};

// Export the protocol TVL retrieval service
module.exports = {
    getProtocolTvl
};