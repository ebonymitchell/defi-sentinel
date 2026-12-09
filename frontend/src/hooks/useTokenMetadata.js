// Import React hooks
import { useEffect, useState } from 'react';

// Import the token API service
import { getTokenMetadata } from '../services/tokenService';

// Manage token metadata and research resource retrieval
export const useTokenMetadata = (network, tokenAddress) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [revision, setRevision] = useState(0);

    // Determine whether a token has been selected
    const hasToken = Boolean(
        network?.trim() && tokenAddress?.trim()
    );

    // Retrieve metadata when token identifiers change
    useEffect(() => {
        // Reset metadata state when no token is selected
        if (!hasToken) {
            setData(null);
            setLoading(false);
            setError('');

            return;
        }

        // Create a controller for request cancellation
        const controller = new AbortController();

        const loadMetadata = async () => {
            // Reset state before requesting new metadata
            setLoading(true);
            setError('');
            setData(null);

            try {
                // Retrieve metadata independently of market data
                const result = await getTokenMetadata(
                    network,
                    tokenAddress,
                    controller.signal
                );

                // Prevent canceled requests from updating state
                if (!controller.signal.aborted) {
                    setData(result);
                }
            } catch {
                // Display an error only for active requests
                if (!controller.signal.aborted) {
                    setError(
                        'Token information is currently unavailable. Please try again.'
                    );
                }
            } finally {
                // Complete the loading state for active requests
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        loadMetadata();

        // Cancel pending requests when dependencies change
        return () => {
            controller.abort();
        };
    }, [network, tokenAddress, hasToken, revision]);

    // Trigger a new metadata request
    const refresh = () => {
        setRevision((current) => current + 1);
    };

    // Expose metadata state and refresh functionality
    return {
        data,
        loading,
        error,
        hasToken,
        refresh
    };
};