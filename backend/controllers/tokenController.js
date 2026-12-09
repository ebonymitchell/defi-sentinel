const {
    searchPools,
    getToken,
    getTokenPools
} = require('../services/geckoTerminalService');

const {
    getProtocolTvl
} = require('../services/defiLlamaService');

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

        const searchTerm = query.trim().toLowerCase();
        const result = await searchPools(query.trim());

        if (!Array.isArray(result.data)) {
            throw createError(
                'Invalid token search response.',
                502
            );
        }

        const included = Array.isArray(result.included)
            ? result.included
            : [];

        const tokenResources = new Map(
            included
                .filter((resource) => resource.type === 'token')
                .map((resource) => [resource.id, resource])
        );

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

                const attributes = resource.attributes || {};
                const network = getNetwork(resource.id);
                const address = attributes.address;
                const name = attributes.name || '';
                const symbol = attributes.symbol || '';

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

        const results = [...tokens.values()]
            .sort(
                (first, second) =>
                    getMatchPriority(first) -
                    getMatchPriority(second)
            )
            .slice(0, 20);

        res.status(200).json({
            tokens: results
        });
    } catch (error) {
        next(error);
    }
};

// Retrieve normalized token market data
const getTokenMarketData = async (req, res, next) => {
    try {
        const { network, tokenAddress } = req.params;

        // Validate network and token identifier formats
        if (!/^[a-zA-Z0-9_-]{1,50}$/.test(network)) {
            throw createError(
                'Invalid network identifier.',
                400
            );
        }

        if (!/^[a-zA-Z0-9_-]{1,128}$/.test(tokenAddress)) {
            throw createError(
                'Invalid token address.',
                400
            );
        }

        const address = normalizeAddress(tokenAddress);

        // Retrieve token information and associated pools
        const [tokenResult, poolResult] = await Promise.all([
            getToken(network, address),
            getTokenPools(network, address)
        ]);

        const token = tokenResult.data?.attributes;

        if (!token) {
            throw createError(
                'Token market data was not found.',
                404
            );
        }

        if (!Array.isArray(poolResult.data)) {
            throw createError(
                'Invalid liquidity pool response.',
                502
            );
        }

        // Identify the token resource associated with the pools
        const tokenId = tokenResult.data.id;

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

        const protocolTvlUsd = protocol?.tvlUsd ?? null;

        // Calculate the valuation ratio when both metrics are available
        const marketCapToTvl = calculateMarketCapToTvl(
            marketCapUsd,
            protocolTvlUsd
        );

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
        next(error);
    }
};

module.exports = {
    searchTokens,
    getTokenMarketData
};