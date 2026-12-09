// Configure the CoinGecko API base URL
const BASE_URL = 'https://api.coingecko.com/api/v3';

// Configure cache expiration for market data and token metadata
const MARKET_CACHE_TTL = 60 * 1000;
const METADATA_CACHE_TTL = 24 * 60 * 60 * 1000;

// Limit cache storage and pending external requests
const MAX_CACHE_ENTRIES = 100;
const MAX_PENDING_REQUESTS = 5;

// Configure external request timeout and scheduling interval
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

    // Return null when no cached response exists
    if (!entry) {
        return null;
    }

    // Remove expired entries before returning cached data
    if (Date.now() >= entry.expiresAt) {
        cache.delete(key);
        return null;
    }

    return entry.data;
};

// Store responses while maintaining a bounded cache
const setCachedResponse = (key, data, cacheTtl) => {
    // Remove expired entries to reclaim cache capacity
    for (const [cacheKey, entry] of cache) {
        if (Date.now() >= entry.expiresAt) {
            cache.delete(cacheKey);
        }
    }

    // Evict the earliest inserted entry when capacity is reached
    if (cache.size >= MAX_CACHE_ENTRIES) {
        const oldestKey = cache.keys().next().value;
        cache.delete(oldestKey);
    }

    // Store the response with its configured expiration timestamp
    cache.set(key, {
        data,
        expiresAt: Date.now() + cacheTtl
    });
};

// Space external requests to conserve the API allowance
const scheduleRequest = (callback) => {
    // Queue requests sequentially to control provider traffic
    const request = requestQueue.then(async () => {
        // Calculate the remaining delay between request start times
        const elapsed = Date.now() - lastRequestTime;
        const delay = Math.max(0, REQUEST_INTERVAL - elapsed);

        // Wait until the configured request interval has elapsed
        if (delay > 0) {
            await new Promise((resolve) => {
                setTimeout(resolve, delay);
            });
        }

        // Record the start time of the next external request
        lastRequestTime = Date.now();

        return callback();
    });

    // Prevent failed requests from blocking subsequent queued requests
    requestQueue = request.catch(() => {});

    return request;
};

// Execute an authenticated CoinGecko API request
const fetchCoinGecko = async (url, validateResponse, dataType) => {
    // Retrieve API credentials from the server environment
    const apiKey = process.env.COINGECKO_DEMO_API_KEY?.trim();

    // Reject requests when provider credentials are unavailable
    if (!apiKey) {
        throw createServiceError(
            `${dataType} API credentials are not configured.`,
            503
        );
    }

    try {
        // Send an authenticated request with timeout and redirect protection
        const response = await fetch(url, {
            headers: {
                Accept: 'application/json',
                'x-cg-demo-api-key': apiKey
            },
            signal: AbortSignal.timeout(REQUEST_TIMEOUT),
            redirect: 'error'
        });

        // Distinguish provider authentication failures from user authentication
        if (response.status === 401 || response.status === 403) {
            throw createServiceError(
                `${dataType} provider authentication failed.`,
                502
            );
        }

        // Preserve provider rate-limit responses
        if (response.status === 429) {
            throw createServiceError(
                `${dataType} request limit reached. Please try again shortly.`,
                429
            );
        }

        // Report unavailable provider resources
        if (response.status === 404) {
            throw createServiceError(
                `${dataType} was not found.`,
                404
            );
        }

        // Normalize other unsuccessful provider responses
        if (!response.ok) {
            throw createServiceError(
                `${dataType} provider is currently unavailable.`,
                502
            );
        }

        // Parse the provider response
        const result = await response.json();

        // Validate the response using the endpoint-specific validator
        if (!validateResponse(result)) {
            throw createServiceError(
                `Invalid response from ${dataType.toLowerCase()} provider.`,
                502
            );
        }

        return result;
    } catch (error) {
        // Preserve previously standardized service errors
        if (error.statusCode) {
            throw error;
        }

        // Convert request timeout and cancellation errors into gateway errors
        if (
            error.name === 'TimeoutError' ||
            error.name === 'AbortError'
        ) {
            throw createServiceError(
                `${dataType} request timed out.`,
                504
            );
        }

        // Normalize unexpected provider and network failures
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
    // Construct the provider endpoint URL
    const url = new URL(`${BASE_URL}${endpoint}`);

    // Attach endpoint-specific query parameters
    Object.entries(params).forEach(([key, value]) => {
        url.searchParams.set(key, value);
    });

    // Use the complete request URL as the cache identifier
    const cacheKey = url.toString();
    const cachedResponse = getCachedResponse(cacheKey);

    // Reuse cached responses to reduce external API consumption
    if (cachedResponse !== null) {
        return cachedResponse;
    }

    // Reuse pending requests for identical provider URLs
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

    // Schedule the request through the shared rate-limit queue
    const request = scheduleRequest(async () => {
        const result = await fetchCoinGecko(
            url,
            validateResponse,
            dataType
        );

        // Cache successfully retrieved and validated responses
        setCachedResponse(cacheKey, result, cacheTtl);

        return result;
    }).finally(() => {
        // Remove completed or failed requests from pending storage
        pendingRequests.delete(cacheKey);
    });

    // Register the pending request to prevent duplicate API calls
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
    // Apply market data caching and on-chain response validation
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
    // Include base and quote tokens for token discovery
    return requestGeckoTerminal('/search/pools', {
        query: query.trim(),
        include: 'base_token,quote_token'
    });
};

// Retrieve token information for a specific network
const getToken = async (network, tokenAddress) => {
    // Encode identifiers for safe inclusion in the request URL
    const encodedNetwork = encodeURIComponent(network);
    const encodedAddress = encodeURIComponent(tokenAddress);

    // Retrieve the selected token's on-chain information
    return requestGeckoTerminal(
        `/networks/${encodedNetwork}/tokens/${encodedAddress}`
    );
};

// Retrieve liquidity pools associated with a token
const getTokenPools = async (network, tokenAddress) => {
    // Encode identifiers for safe inclusion in the request URL
    const encodedNetwork = encodeURIComponent(network);
    const encodedAddress = encodeURIComponent(tokenAddress);

    // Retrieve associated pools and their token relationships
    return requestGeckoTerminal(
        `/networks/${encodedNetwork}/tokens/${encodedAddress}/pools`,
        {
            include: 'base_token,quote_token'
        }
    );
};

// Retrieve descriptive metadata using a CoinGecko identifier
const getCoinMetadata = async (coinId) => {
    // Validate the identifier before constructing the provider URL
    if (
        typeof coinId !== 'string' ||
        !/^[a-zA-Z0-9_-]{1,200}$/.test(coinId)
    ) {
        throw createServiceError(
            'Invalid CoinGecko identifier.',
            400
        );
    }

    // Request descriptive metadata without unnecessary market data
    // Use a longer cache duration because metadata changes less frequently
    // Verify that the returned identifier matches the requested token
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

// Export token discovery, market data, and metadata services
module.exports = {
    searchPools,
    getToken,
    getTokenPools,
    getCoinMetadata
};