import api from './api';

// Search for tokens using the backend API
export const searchTokens = async (query, signal) => {
    const response = await api.get('/tokens/search', {
        params: { query },
        timeout: 60000,
        signal
    });

    return response.data.tokens;
};

// Retrieve market data for a specific token
export const getTokenMarketData = async (
    network,
    tokenAddress,
    signal
) => {
    const encodedNetwork = encodeURIComponent(network);
    const encodedAddress = encodeURIComponent(tokenAddress);

    const response = await api.get(
        `/tokens/${encodedNetwork}/${encodedAddress}`,
        {
            timeout: 60000,
            signal
        }
    );

    return response.data;
};

// Retrieve token metadata and research resources
export const getTokenMetadata = async (
    network,
    tokenAddress,
    signal
) => {
    // Encode identifiers for safe inclusion in the request URL
    const encodedNetwork = encodeURIComponent(network);
    const encodedAddress = encodeURIComponent(tokenAddress);

    // Request metadata independently of token market data
    const response = await api.get(
        `/tokens/${encodedNetwork}/${encodedAddress}/metadata`,
        {
            timeout: 60000,
            signal
        }
    );

    // Preserve metadata availability and source information
    return response.data;
};