const BASE_URL = 'https://api.coingecko.com/api/v3/onchain';
const CACHE_TTL = 60 * 1000;
const MAX_CACHE_ENTRIES = 100;
const REQUEST_TIMEOUT = 10000;
const REQUEST_INTERVAL = 6500;

// Store cached responses and pending requests
const cache = new Map();
const pendingRequests = new Map();

// Track external request scheduling
let requestQueue = Promise.resolve();
let lastRequestTime = 0;

// Create standardized service errors
const createServiceError = (message, statusCode) => {
    const error = new Error(message);
    error.statusCode = statusCode;

    return error;
};

// Retrieve a cached response if it has not expired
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

// Store responses while maintaining a bounded cache
const setCachedResponse = (key, data) => {
    for (const [cacheKey, entry] of cache) {
        if (Date.now() >= entry.expiresAt) {
            cache.delete(cacheKey);
        }
    }

    if (cache.size >= MAX_CACHE_ENTRIES) {
        const oldestKey = cache.keys().next().value;
        cache.delete(oldestKey);
    }

    cache.set(key, {
        data,
        expiresAt: Date.now() + CACHE_TTL
    });
};

// Space external requests to conserve the API allowance
const scheduleRequest = (callback) => {
    const request = requestQueue.then(async () => {
        const elapsed = Date.now() - lastRequestTime;
        const delay = Math.max(0, REQUEST_INTERVAL - elapsed);

        if (delay > 0) {
            await new Promise((resolve) => {
                setTimeout(resolve, delay);
            });
        }

        lastRequestTime = Date.now();

        return callback();
    });

    requestQueue = request.catch(() => {});

    return request;
};

// Execute an authenticated CoinGecko on-chain API request
const fetchGeckoTerminal = async (url) => {
    const apiKey = process.env.COINGECKO_DEMO_API_KEY?.trim();

    if (!apiKey) {
        throw createServiceError(
            'Market data API credentials are not configured.',
            503
        );
    }

    try {
        const response = await fetch(url, {
            headers: {
                Accept: 'application/json',
                'x-cg-demo-api-key': apiKey
            },
            signal: AbortSignal.timeout(REQUEST_TIMEOUT)
        });

        if (response.status === 401 || response.status === 403) {
            throw createServiceError(
                'Market data provider authentication failed.',
                502
            );
        }

        if (response.status === 429) {
            throw createServiceError(
                'Market data request limit reached. Please try again shortly.',
                429
            );
        }

        if (response.status === 404) {
            throw createServiceError(
                'Token market data was not found.',
                404
            );
        }

        if (!response.ok) {
            throw createServiceError(
                'Market data provider is currently unavailable.',
                502
            );
        }

        const result = await response.json();

        if (!result || typeof result !== 'object' || !('data' in result)) {
            throw createServiceError(
                'Invalid response from market data provider.',
                502
            );
        }

        return result;
    } catch (error) {
        if (error.statusCode) {
            throw error;
        }

        if (
            error.name === 'TimeoutError' ||
            error.name === 'AbortError'
        ) {
            throw createServiceError(
                'Market data request timed out.',
                504
            );
        }

        throw createServiceError(
            'Unable to retrieve market data.',
            502
        );
    }
};

// Retrieve external data with caching and request deduplication
const requestGeckoTerminal = async (endpoint, params = {}) => {
    const url = new URL(`${BASE_URL}${endpoint}`);

    Object.entries(params).forEach(([key, value]) => {
        url.searchParams.set(key, value);
    });

    const cacheKey = url.toString();
    const cachedResponse = getCachedResponse(cacheKey);

    if (cachedResponse !== null) {
        return cachedResponse;
    }

    if (pendingRequests.has(cacheKey)) {
        return pendingRequests.get(cacheKey);
    }

    // Prevent excessive pending external requests
    if (pendingRequests.size >= 5) {
        throw createServiceError(
            'Market data service is busy. Please try again shortly.',
            503
        );
    }

    const request = scheduleRequest(async () => {
        const result = await fetchGeckoTerminal(url);

        setCachedResponse(cacheKey, result);

        return result;
    }).finally(() => {
        pendingRequests.delete(cacheKey);
    });

    pendingRequests.set(cacheKey, request);

    return request;
};

// Search liquidity pools and include associated token resources
const searchPools = async (query) => {
    return requestGeckoTerminal('/search/pools', {
        query: query.trim(),
        include: 'base_token,quote_token'
    });
};

// Retrieve token information for a specific network
const getToken = async (network, tokenAddress) => {
    const encodedNetwork = encodeURIComponent(network);
    const encodedAddress = encodeURIComponent(tokenAddress);

    return requestGeckoTerminal(
        `/networks/${encodedNetwork}/tokens/${encodedAddress}`
    );
};

// Retrieve liquidity pools associated with a token
const getTokenPools = async (network, tokenAddress) => {
    const encodedNetwork = encodeURIComponent(network);
    const encodedAddress = encodeURIComponent(tokenAddress);

    return requestGeckoTerminal(
        `/networks/${encodedNetwork}/tokens/${encodedAddress}/pools`,
        {
            include: 'base_token,quote_token'
        }
    );
};

module.exports = {
    searchPools,
    getToken,
    getTokenPools
};