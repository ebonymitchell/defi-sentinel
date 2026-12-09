const BASE_URL = 'https://api.coingecko.com/api/v3';
const MARKET_CACHE_TTL = 60 * 1000;
const METADATA_CACHE_TTL = 24 * 60 * 60 * 1000;
const MAX_CACHE_ENTRIES = 100;
const MAX_PENDING_REQUESTS = 5;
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
const setCachedResponse = (key, data, cacheTtl) => {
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
        expiresAt: Date.now() + cacheTtl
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

// Execute an authenticated CoinGecko API request
const fetchCoinGecko = async (url, validateResponse, dataType) => {
    const apiKey = process.env.COINGECKO_DEMO_API_KEY?.trim();

    if (!apiKey) {
        throw createServiceError(
            `${dataType} API credentials are not configured.`,
            503
        );
    }

    try {
        const response = await fetch(url, {
            headers: {
                Accept: 'application/json',
                'x-cg-demo-api-key': apiKey
            },
            signal: AbortSignal.timeout(REQUEST_TIMEOUT),
            redirect: 'error'
        });

        if (response.status === 401 || response.status === 403) {
            throw createServiceError(
                `${dataType} provider authentication failed.`,
                502
            );
        }

        if (response.status === 429) {
            throw createServiceError(
                `${dataType} request limit reached. Please try again shortly.`,
                429
            );
        }

        if (response.status === 404) {
            throw createServiceError(
                `${dataType} was not found.`,
                404
            );
        }

        if (!response.ok) {
            throw createServiceError(
                `${dataType} provider is currently unavailable.`,
                502
            );
        }

        const result = await response.json();

        if (!validateResponse(result)) {
            throw createServiceError(
                `Invalid response from ${dataType.toLowerCase()} provider.`,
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
                `${dataType} request timed out.`,
                504
            );
        }

        throw createServiceError(
            `Unable to retrieve ${dataType.toLowerCase()}.`,
            502
        );
    }
};

// Retrieve external data with caching and request deduplication
const requestCoinGecko = async (
    endpoint,
    params,
    cacheTtl,
    validateResponse,
    dataType
) => {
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
    if (pendingRequests.size >= MAX_PENDING_REQUESTS) {
        throw createServiceError(
            `${dataType} service is busy. Please try again shortly.`,
            503
        );
    }

    const request = scheduleRequest(async () => {
        const result = await fetchCoinGecko(
            url,
            validateResponse,
            dataType
        );

        setCachedResponse(cacheKey, result, cacheTtl);

        return result;
    }).finally(() => {
        pendingRequests.delete(cacheKey);
    });

    pendingRequests.set(cacheKey, request);

    return request;
};

// Validate the structure of on-chain API responses
const validateOnchainResponse = (result) => {
    return Boolean(
        result &&
        typeof result === 'object' &&
        'data' in result
    );
};

// Retrieve on-chain data using the shared request manager
const requestGeckoTerminal = async (endpoint, params = {}) => {
    return requestCoinGecko(
        `/onchain${endpoint}`,
        params,
        MARKET_CACHE_TTL,
        validateOnchainResponse,
        'Market data'
    );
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

// Retrieve descriptive metadata using a CoinGecko identifier
const getCoinMetadata = async (coinId) => {
    if (
        typeof coinId !== 'string' ||
        !/^[a-zA-Z0-9_-]{1,200}$/.test(coinId)
    ) {
        throw createServiceError(
            'Invalid CoinGecko identifier.',
            400
        );
    }

    return requestCoinGecko(
        `/coins/${encodeURIComponent(coinId)}`,
        {
            localization: 'false',
            tickers: 'false',
            market_data: 'false',
            sparkline: 'false'
        },
        METADATA_CACHE_TTL,
        (result) => Boolean(
            result &&
            typeof result === 'object' &&
            result.id === coinId
        ),
        'Token metadata'
    );
};

module.exports = {
    searchPools,
    getToken,
    getTokenPools,
    getCoinMetadata
};
