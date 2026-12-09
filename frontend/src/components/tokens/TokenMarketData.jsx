// Import interface icons
import { Activity, RefreshCw } from 'lucide-react';

// Import the market data hook
import { useTokenMarketData } from '../../hooks/useTokenMarketData';

// Import component styling
import '../../styles/tokens.css';

// Format token prices without losing small decimal values
const formatPrice = (value) => {
    if (!Number.isFinite(value)) {
        return 'Unavailable';
    }

    if (value > 0 && value < 0.000001) {
        return `$${value.toExponential(4)}`;
    }

    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 8
    }).format(value);
};

// Format large financial values
const formatCurrency = (value) => {
    if (!Number.isFinite(value)) {
        return 'Unavailable';
    }

    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        notation: value >= 1000000 ? 'compact' : 'standard',
        maximumFractionDigits: 2
    }).format(value);
};

// Format percentage changes
const formatPercentage = (value) => {
    if (!Number.isFinite(value)) {
        return 'Unavailable';
    }

    const prefix = value > 0 ? '+' : '';

    return `${prefix}${value.toFixed(2)}%`;
};

// Determine the semantic color for price changes
const getChangeClass = (value) => {
    if (!Number.isFinite(value) || value === 0) {
        return '';
    }

    return value > 0 ? 'text-success' : 'text-error';
};

// Format the market data retrieval timestamp
const formatTimestamp = (value) => {
    if (!value) {
        return 'Unavailable';
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return 'Unavailable';
    }

    return date.toLocaleString();
};

// Render a reusable market metric
const MarketMetric = ({
    label,
    value,
    valueClass = ''
}) => {
    return (
        <div className="market-metric">
            <span className="market-metric-label">
                {label}
            </span>

            <span
                className={`market-metric-value ${valueClass}`}
            >
                {value}
            </span>
        </div>
    );
};

// Display market intelligence for a research project
const TokenMarketData = ({ network, tokenAddress }) => {
    const {
        data,
        loading,
        error,
        hasToken,
        refresh
    } = useTokenMarketData(network, tokenAddress);

    const token = data?.token;
    const marketData = data?.marketData;

    return (
        <section
            className="card market-intelligence"
            aria-labelledby="market-intelligence-title"
        >
            <div className="market-header">
                <div className="market-heading">
                    <Activity
                        size={20}
                        aria-hidden="true"
                    />

                    <h2 id="market-intelligence-title">
                        Market Intelligence
                    </h2>
                </div>

                {hasToken && (
                    <button
                        type="button"
                        className="btn-secondary"
                        onClick={refresh}
                        disabled={loading}
                    >
                        <RefreshCw
                            size={16}
                            aria-hidden="true"
                        />

                        {loading ? 'Loading...' : 'Refresh'}
                    </button>
                )}
            </div>

            {!hasToken && (
                <p
                    className="market-message"
                    role="status"
                >
                    Add a token network and contract address
                    to this project to view market intelligence.
                </p>
            )}

            {loading && (
                <p
                    className="market-message"
                    role="status"
                >
                    Retrieving market data from CoinGecko...
                </p>
            )}

            {error && (
                <p
                    className="market-error"
                    role="alert"
                >
                    {error}
                </p>
            )}

            {data && marketData && (
                <>
                    <div className="market-token">
                        <h3>
                            {token?.name || 'Token'}

                            {token?.symbol
                                ? ` (${token.symbol})`
                                : ''}
                        </h3>

                        <p className="text-muted text-small">
                            Network: {token?.network || network}
                        </p>
                    </div>

                    <div className="market-metrics">
                        <MarketMetric
                            label="Token Price"
                            value={formatPrice(
                                marketData.priceUsd
                            )}
                        />

                        <MarketMetric
                            label="24h Price Change"
                            value={formatPercentage(
                                marketData.priceChange24h
                            )}
                            valueClass={getChangeClass(
                                marketData.priceChange24h
                            )}
                        />

                        <MarketMetric
                            label="Pool Liquidity"
                            value={formatCurrency(
                                marketData.poolLiquidityUsd
                            )}
                        />

                        <MarketMetric
                            label="24h Pool Volume"
                            value={formatCurrency(
                                marketData.poolVolume24hUsd
                            )}
                        />
                    </div>

                    <div className="market-metadata">
                        <div className="market-metadata-row">
                            <span>Liquidity Pool</span>

                            <strong>
                                {marketData.poolName ||
                                    'Unavailable'}
                            </strong>
                        </div>

                        <div className="market-metadata-row">
                            <span>Data Source</span>

                            <a
                                href="https://www.coingecko.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {data.source ||
                                    'CoinGecko (powered by GeckoTerminal)'}
                            </a>
                        </div>

                        <div className="market-metadata-row">
                            <span>Last Retrieved</span>

                            <span>
                                {formatTimestamp(data.retrievedAt)}
                            </span>
                        </div>
                    </div>

                    <p className="market-disclaimer">
                        Liquidity and volume represent the selected
                        pool rather than aggregate token activity.
                        Market data may be cached or delayed.
                    </p>
                </>
            )}
        </section>
    );
};

// Export the market intelligence component
export default TokenMarketData;