// Import CoinGecko on-chain market data services
const {
    searchPools,
    getToken,
    getTokenPools
} = require('../services/geckoTerminalService');

// Import DefiLlama protocol TVL service
const {
    getProtocolTvl
} = require('../services/defiLlamaService');

// Import token metadata and research resource service
const {
    getTokenMetadata
} = require('../services/tokenMetadataService');

// Create standardized controller errors
const createError = (message, statusCode) => {
    const error = new Error(message);
    error.statusCode = statusCode;

    return error;
};

// Convert available market values into numbers
const toNumber = (value) => {
    if (
        value === null ||
        value === undefined ||
        value === ''
    ) {
        return null;
    }

    const number = Number(value);

    return Number.isFinite(number) ? number : null;
};

// Compare addresses without changing case-sensitive identifiers
const normalizeAddress = (address) => {
    return /^0x[0-9a-f]{40}$/i.test(address)
        ? address.toLowerCase()
        : address;
};

// Identify EVM networks supported by the address validation rules
const evmNetworks = new Set([
    'eth',
    'base',
    'bsc',
    'polygon_pos',
    'arbitrum',
    'optimism',
    'avax',
    'ftm',
    'cronos',
    'gnosis',
    'linea',
    'scroll',
    'zksync',
    'blast',
    'mantle'
]);

// Validate identifiers shared by market data and metadata endpoints
const validateTokenIdentifiers = (network, tokenAddress) => {
    // Restrict network identifiers to supported characters and lengths
    if (
        typeof network !== 'string' ||
        !/^[a-zA-Z0-9_-]{1,50}$/.test(network)
    ) {
        throw createError(
            'Invalid network identifier.',
            400
        );
    }

    // Validate token address formats before making external requests
    if (
        typeof tokenAddress !== 'string' ||
        !/^[a-zA-Z0-9_-]{1,128}$/.test(tokenAddress)
    ) {
        throw createError(
            'Invalid token address.',
            400
        );
    }

    // Require a 20-byte hexadecimal address on known EVM networks
    if (
        evmNetworks.has(network.toLowerCase()) &&
        !/^0x[0-9a-fA-F]{40}$/.test(tokenAddress)
    ) {
        throw createError(
            'Invalid EVM token address.',
            400
        );
    }
};

// Extract the network identifier from an on-chain token resource
const getNetwork = (resourceId) => {
    if (typeof resourceId !== 'string') {
        return '';
    }

    const separator = resourceId.indexOf('_');

    return separator > 0
        ? resourceId.slice(0, separator)
        : '';
};

// Calculate the market capitalization to TVL ratio
const calculateMarketCapToTvl = (marketCap, tvl) => {
    // Prevent calculations using unavailable or invalid financial values
    if (
        marketCap === null ||
        tvl === null ||
        marketCap < 0 ||
        tvl <= 0
    ) {
        return null;
    }

    const ratio = marketCap / tvl;

    return Number.isFinite(ratio) ? ratio : null;
};

// Search for tokens using associated liquidity pools
const searchTokens = async (req, res, next) => {
    try {
        const { query } = req.query;

        // Validate the search query before requesting external data
        if (
            typeof query !== 'string' ||
            query.trim().length < 2 ||
            query.trim().length > 100
        ) {
            throw createError(
                'Search query must contain between 2 and 100 characters.',
                400
            );
        }

        // Normalize the search term for case-insensitive comparisons
        const searchTerm = query.trim().toLowerCase();
        const result = await searchPools(query.trim());

        // Verify the external provider returned a valid pool collection
        if (!Array.isArray(result.data)) {
            throw createError(
                'Invalid token search response.',
                502
            );
        }

        const included = Array.isArray(result.included)
            ? result.included
            : [];

        // Index included token resources by their unique identifiers
        const tokenResources = new Map(
            included
                .filter((resource) => resource.type === 'token')
                .map((resource) => [resource.id, resource])
        );

        // Store unique tokens across matching liquidity pools
        const tokens = new Map();

        // Extract base and quote tokens from returned pools
        for (const pool of result.data) {
            const relationships = pool.relationships || {};

            const tokenIds = [
                relationships.base_token?.data?.id,
                relationships.quote_token?.data?.id
            ];

            for (const tokenId of tokenIds) {
                const resource = tokenResources.get(tokenId);

                if (!resource) {
                    continue;
                }

                // Extract token identity and network information
                const attributes = resource.attributes || {};
                const network = getNetwork(resource.id);
                const address = attributes.address;
                const name = attributes.name || '';
                const symbol = attributes.symbol || '';

                // Exclude tokens without usable network or address information
                if (
                    !network ||
                    typeof address !== 'string' ||
                    !address
                ) {
                    continue;
                }

                // Exclude unrelated tokens from matching pools
                const matches = [name, symbol, address].some(
                    (value) =>
                        value.toLowerCase().includes(searchTerm)
                );

                if (!matches) {
                    continue;
                }

                // Identify unique tokens by network and normalized address
                const key = `${network}:${normalizeAddress(address)}`;

                if (!tokens.has(key)) {
                    tokens.set(key, {
                        name,
                        symbol,
                        address,
                        network,
                        imageUrl: attributes.image_url || null
                    });
                }
            }
        }

        // Prioritize exact symbol, name, and address matches
        const getMatchPriority = (token) => {
            if (token.address.toLowerCase() === searchTerm) {
                return 0;
            }

            if (token.symbol.toLowerCase() === searchTerm) {
                return 1;
            }

            if (token.name.toLowerCase() === searchTerm) {
                return 2;
            }

            return 3;
        };

        // Sort matching tokens and limit the number of returned results
        const results = [...tokens.values()]
            .sort(
                (first, second) =>
                    getMatchPriority(first) -
                    getMatchPriority(second)
            )
            .slice(0, 20);

        // Return normalized token search results
        res.status(200).json({
            tokens: results
        });
    } catch (error) {
        // Forward errors to centralized error-handling middleware
        next(error);
    }
};

// Retrieve normalized token market data
const getTokenMarketData = async (req, res, next) => {
    try {
        const { network, tokenAddress } = req.params;

        // Validate network and token identifier formats
        validateTokenIdentifiers(network, tokenAddress);

        // Normalize EVM addresses while preserving case-sensitive addresses
        const address = normalizeAddress(tokenAddress);

        // Retrieve token information and associated pools
        const [tokenResult, poolResult] = await Promise.all([
            getToken(network, address),
            getTokenPools(network, address)
        ]);

        // Extract token attributes from the provider response
        const token = tokenResult.data?.attributes;

        if (!token) {
            throw createError(
                'Token market data was not found.',
                404
            );
        }

        // Verify the provider returned a valid liquidity pool collection
        if (!Array.isArray(poolResult.data)) {
            throw createError(
                'Invalid liquidity pool response.',
                502
            );
        }

        // Identify the token resource associated with the pools
        const tokenId = tokenResult.data.id;

        // Exclude pools that do not contain the selected token
        const matchingPools = poolResult.data.filter((pool) => {
            const relationships = pool.relationships || {};

            return (
                relationships.base_token?.data?.id === tokenId ||
                relationships.quote_token?.data?.id === tokenId
            );
        });

        // Select the returned pool with the highest reported liquidity
        const sortedPools = [...matchingPools].sort(
            (first, second) =>
                (toNumber(second.attributes?.reserve_in_usd) ?? -1) -
                (toNumber(first.attributes?.reserve_in_usd) ?? -1)
        );

        const primaryPool = sortedPools[0] || null;
        const pool = primaryPool?.attributes || {};

        // Determine whether the selected token is the base token
        const isBaseToken =
            primaryPool?.relationships?.base_token?.data?.id ===
            tokenId;

        // Only attribute pool price change to the base token
        const priceChange24h = isBaseToken
            ? toNumber(pool.price_change_percentage?.h24)
            : null;

        // Use the token price with the appropriate pool price as fallback
        const poolPrice = primaryPool
            ? isBaseToken
                ? toNumber(pool.base_token_price_usd)
                : toNumber(pool.quote_token_price_usd)
            : null;

        // Retrieve token valuation metrics
        const marketCapUsd = toNumber(token.market_cap_usd);
        const fdvUsd = toNumber(token.fdv_usd);

        // Retrieve protocol TVL using the CoinGecko identifier
        const coinId = token.coingecko_coin_id || null;
        const protocol = await getProtocolTvl(coinId);

        // Preserve unavailable protocol TVL as a null value
        const protocolTvlUsd = protocol?.tvlUsd ?? null;

        // Calculate the valuation ratio when both metrics are available
        const marketCapToTvl = calculateMarketCapToTvl(
            marketCapUsd,
            protocolTvlUsd
        );

        // Return normalized token information and financial metrics
        res.status(200).json({
            token: {
                name: token.name || '',
                symbol: token.symbol || '',
                address: token.address || address,
                network,
                imageUrl: token.image_url || null,
                coinGeckoId: coinId
            },
            marketData: {
                priceUsd: toNumber(token.price_usd) ?? poolPrice,
                priceChange24h,
                marketCapUsd,
                fdvUsd,
                protocolTvlUsd,
                poolLiquidityUsd: toNumber(pool.reserve_in_usd),
                poolVolume24hUsd: toNumber(pool.volume_usd?.h24),
                marketCapToTvl,
                poolName: pool.name || null,
                poolAddress: pool.address || null
            },
            protocol: protocol
                ? {
                    name: protocol.name,
                    slug: protocol.slug,
                    source: protocol.source
                }
                : null,
            source: 'CoinGecko (powered by GeckoTerminal)',
            retrievedAt: new Date().toISOString()
        });
    } catch (error) {
        // Forward errors to centralized error-handling middleware
        next(error);
    }
};

// Retrieve token information and research resources
const getTokenInformation = async (req, res, next) => {
    try {
        const { network, tokenAddress } = req.params;

        // Validate identifiers before requesting external metadata
        validateTokenIdentifiers(network, tokenAddress);

        // Normalize the address for consistent token lookup and caching
        const address = normalizeAddress(tokenAddress);

        // Retrieve metadata independently of liquidity pool and TVL retrieval
        const result = await getTokenMetadata(
            network,
            address
        );

        // Return normalized metadata or an explicit unavailable response
        res.status(200).json(result);
    } catch (error) {
        // Forward metadata errors without affecting market data endpoints
        next(error);
    }
};

// Export controller functions for protected token routes
module.exports = {
    searchTokens,
    getTokenMarketData,
    getTokenInformation
};
