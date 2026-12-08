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