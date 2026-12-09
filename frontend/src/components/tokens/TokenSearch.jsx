import { useState } from 'react';
import { Search, X } from 'lucide-react';
import { useTokenSearch } from '../../hooks/useTokenSearch';
import '../../styles/tokens.css';

// Provide token discovery and selection
const TokenSearch = ({ onSelect, disabled = false }) => {
    const [query, setQuery] = useState('');

    const {
        tokens,
        loading,
        error,
        hasSearched,
        search,
        reset
    } = useTokenSearch();

    // Execute an explicit token search
    const handleSearch = () => {
        if (!loading && !disabled) {
            search(query);
        }
    };

    // Support keyboard search without submitting the project form
    const handleKeyDown = (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            handleSearch();
        }
    };

    // Populate project fields with the selected token
    const handleSelect = (token) => {
        onSelect(token);
        setQuery('');
        reset();
    };

    // Clear the current search
    const handleClear = () => {
        setQuery('');
        reset();
    };

    return (
        <section
            className="token-search"
            aria-label="Token discovery"
        >
            <div className="token-search-heading">
                <label htmlFor="token-search-query">
                    Search Tokens
                </label>

                <p className="token-search-description">
                    Find a token or enter its details manually.
                </p>
            </div>

            <div className="token-search-controls">
                <input
                    id="token-search-query"
                    type="search"
                    value={query}
                    placeholder="Search name, symbol, or address"
                    onChange={(event) => {
                        setQuery(event.target.value);
                        reset();
                    }}
                    onKeyDown={handleKeyDown}
                    maxLength={100}
                    disabled={disabled}
                    autoComplete="off"
                />

                <button
                    type="button"
                    className="token-search-button"
                    onClick={handleSearch}
                    disabled={
                        disabled ||
                        loading ||
                        query.trim().length < 2
                    }
                >
                    <Search size={16} aria-hidden="true" />

                    {loading ? 'Searching...' : 'Search'}
                </button>

                {query && (
                    <button
                        type="button"
                        className="token-search-clear"
                        onClick={handleClear}
                        aria-label="Clear token search"
                        disabled={disabled}
                    >
                        <X size={18} aria-hidden="true" />
                    </button>
                )}
            </div>

            {loading && (
                <p
                    className="token-search-message"
                    role="status"
                >
                    Searching CoinGecko...
                </p>
            )}

            {error && (
                <p
                    className="token-search-error"
                    role="alert"
                >
                    {error}
                </p>
            )}

            {hasSearched && tokens.length === 0 && (
                <p
                    className="token-search-message"
                    role="status"
                >
                    No matching tokens found. Try another search
                    or enter token details manually.
                </p>
            )}

            {tokens.length > 0 && (
                <div className="token-search-results">
                    <p
                        className="token-search-message"
                        role="status"
                    >
                        {tokens.length} matching tokens
                    </p>

                    <ul className="token-result-list">
                        {tokens.map((token) => (
                            <li
                                key={`${token.network}:${token.address}`}
                            >
                                <button
                                    type="button"
                                    className="token-result"
                                    onClick={() => handleSelect(token)}
                                    disabled={disabled}
                                >
                                    <div className="token-result-heading">
                                        <strong>
                                            {token.name || token.symbol}
                                        </strong>

                                        <span className="token-network">
                                            {token.network}
                                        </span>
                                    </div>

                                    <span className="token-result-symbol">
                                        {token.symbol}
                                    </span>

                                    <span className="token-result-address">
                                        {token.address}
                                    </span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            <p className="token-search-source">
                Data provided by{' '}
                <a
                    href="https://www.coingecko.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    CoinGecko
                </a>
                {' '}(powered by GeckoTerminal)
            </p>
        </section>
    );
};

export default TokenSearch;