// Import React hooks
import { useEffect, useState } from 'react';

// Import the token API service
import { getTokenMarketData } from '../services/tokenService';

// Manage token market data retrieval
export const useTokenMarketData = (network, tokenAddress) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [revision, setRevision] = useState(0);

    const hasToken = Boolean(
        network?.trim() && tokenAddress?.trim()
    );

    // Retrieve market data when token identifiers change
    useEffect(() => {
        if (!hasToken) {
            setData(null);
            setLoading(false);
            setError('');

            return;
        }

        const controller = new AbortController();

        const loadMarketData = async () => {
            setLoading(true);
            setError('');
            setData(null);

            try {
                const result = await getTokenMarketData(
                    network,
                    tokenAddress,
                    controller.signal
                );

                if (!controller.signal.aborted) {
                    setData(result);
                }
            } catch {
                if (!controller.signal.aborted) {
                    setError(
                        'Market data is currently unavailable. Please try again.'
                    );
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        loadMarketData();

        // Cancel pending requests when dependencies change
        return () => {
            controller.abort();
        };
    }, [network, tokenAddress, hasToken, revision]);

    // Trigger a new market data request
    const refresh = () => {
        setRevision((current) => current + 1);
    };

    return {
        data,
        loading,
        error,
        hasToken,
        refresh
    };
};