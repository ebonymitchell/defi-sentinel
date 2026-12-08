import { useEffect, useRef, useState } from 'react';
import { searchTokens } from '../services/tokenService';

// Manage token search state and request cancellation
export const useTokenSearch = () => {
    const [tokens, setTokens] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [hasSearched, setHasSearched] = useState(false);

    const controllerRef = useRef(null);

    // Cancel pending requests when the component unmounts
    useEffect(() => {
        return () => {
            controllerRef.current?.abort();
        };
    }, []);

    // Search for matching tokens
    const search = async (query) => {
        const searchTerm = query.trim();

        controllerRef.current?.abort();

        setError('');
        setTokens([]);
        setHasSearched(false);

        if (
            searchTerm.length < 2 ||
            searchTerm.length > 100
        ) {
            setLoading(false);
            setError(
                'Enter a search term between 2 and 100 characters.'
            );

            return;
        }

        const controller = new AbortController();

        controllerRef.current = controller;

        setLoading(true);

        try {
            const results = await searchTokens(
                searchTerm,
                controller.signal
            );

            if (!controller.signal.aborted) {
                setTokens(results);
                setHasSearched(true);
            }
        } catch (error) {
            if (!controller.signal.aborted) {
                setError(
                    error.response?.data?.message ||
                    'Unable to search tokens. Please try again.'
                );
            }
        } finally {
            if (!controller.signal.aborted) {
                setLoading(false);
            }
        }
    };

    // Clear search results and cancel pending requests
    const reset = () => {
        controllerRef.current?.abort();

        setTokens([]);
        setLoading(false);
        setError('');
        setHasSearched(false);
    };

    return {
        tokens,
        loading,
        error,
        hasSearched,
        search,
        reset
    };
};