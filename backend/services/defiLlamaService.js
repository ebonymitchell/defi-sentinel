const BASE_URL = 'https://api.llama.fi';
const CACHE_TTL = 5 * 60 * 1000;
const REQUEST_TIMEOUT = 10000;
const MAX_CACHE_ENTRIES = 100;
const MAX_PENDING_REQUESTS = 5;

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

    if (!entry) {
        return null;
    }

    if (Date.now() >= entry.expiresAt) {
        cache.delete(key);

        return null;
    }

    return entry.data;
};

// Store responses while maintaining bounded cache storage
const setCachedResponse = (key, data) => {
    const now = Date.now();

    for (const [cacheKey, entry] of cache) {
        if (now >= entry.expiresAt) {
            cache.delete(cacheKey);
        }
    }

    if (cache.size >= MAX_CACHE_ENTRIES) {
        const oldestKey = cache.keys().next().value;

        cache.delete(oldestKey);
    }

    cache.set(key, {
        data,
        expiresAt: now + CACHE_TTL
    });
};

// Retrieve JSON data from DefiLlama
const requestDefiLlama = async (path) => {
    const cached = getCachedResponse(path);

    if (cached !== null) {
        return cached;
    }

    if (pendingRequests.has(path)) {
        return pendingRequests.get(path);
    }

    if (pendingRequests.size >= MAX_PENDING_REQUESTS) {
        throw new Error(
            'DefiLlama request capacity reached.'
        );
    }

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

        if (!response.ok) {
            throw new Error(
                `DefiLlama request failed with status ${response.status}.`
            );
        }

        const data = await response.json();

        setCachedResponse(path, data);

        return data;
    })().finally(() => {
        pendingRequests.delete(path);
    });

    pendingRequests.set(path, request);

    return request;
};

// Resolve protocols using CoinGecko identifiers
const resolveProtocol = async (coinId) => {
    if (
        typeof coinId !== 'string' ||
        !coinId.trim()
    ) {
        return null;
    }

    const identifier = coinId.trim().toLowerCase();

    // Prioritize explicitly verified protocol mappings
    if (protocolMappings.has(identifier)) {
        return protocolMappings.get(identifier);
    }

    const protocols = await requestDefiLlama('/protocols');

    if (!Array.isArray(protocols)) {
        throw new Error(
            'Invalid DefiLlama protocol response.'
        );
    }

    const matches = protocols.filter(
        (protocol) => protocol.gecko_id === identifier
    );

    const candidates = new Map();

    // Resolve matching protocol versions to their parent
    for (const protocol of matches) {
        const parent = protocol.parentProtocol;

        const slug =
            typeof parent === 'string' &&
            parent.startsWith('parent#')
                ? parent.slice(7)
                : protocol.slug;

        if (
            typeof slug !== 'string' ||
            !/^[a-z0-9-]+$/.test(slug)
        ) {
            continue;
        }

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

    return candidates.values().next().value;
};

// Retrieve protocol-wide total value locked
const getProtocolTvl = async (coinId) => {
    try {
        const protocol = await resolveProtocol(coinId);

        if (!protocol) {
            return null;
        }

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

module.exports = {
    getProtocolTvl
};