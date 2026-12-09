// Import interface icons
import { Activity, RefreshCw } from 'lucide-react';

// Import the market data hook
import { useTokenMarketData } from '../../hooks/useTokenMarketData';

// Import reusable interface components
import CollapsibleSection from '../ui/CollapsibleSection';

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

// Format valuation ratios without losing small positive values
const formatRatio = (value) => {
    if (!Number.isFinite(value) || value < 0) {
        return 'Unavailable';
    }

    if (value > 0 && value < 0.001) {
        return `${value.toExponential(2)}x`;
    }

    return `${value.toFixed(3)}x`;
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
    // Retrieve market data independently of section visibility
    const {
        data,
        loading,
        error,
        hasToken,
        refresh
    } = useTokenMarketData(network, tokenAddress);

    // Extract token, market, and protocol information
    const token = data?.token;
    const marketData = data?.marketData;
    const protocol = data?.protocol;

    // Determine whether market intelligence is available
    const marketDataAvailable = Boolean(data && marketData);

    return (
        <CollapsibleSection
            title="Market Intelligence"
            icon={Activity}
            className="market-intelligence"
            defaultExpanded={false}
            identity={
                marketDataAvailable && (
                    // Display the token identity alongside refresh controls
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
                )
            }
            actions={
                hasToken && (
                    // Provide independent market data refresh controls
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
                )
            }
        >
            {/* Display guidance when no token is associated */}
            {!hasToken && (
                <p
                    className="market-message"
                    role="status"
                >
                    Add a token network and contract address
                    to this project to view market intelligence.
                </p>
            )}

            {/* Display market data loading feedback */}
            {loading && (
                <p
                    className="market-message"
                    role="status"
                >
                    Retrieving market data from CoinGecko
                    and DefiLlama...
                </p>
            )}

            {/* Display market data retrieval errors */}
            {error && (
                <p
                    className="market-error"
                    role="alert"
                >
                    {error}
                </p>
            )}

            {/* Display available token market intelligence */}
            {marketDataAvailable && (
                <>
                    {/* Display formatted token and protocol metrics */}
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
                            label="Market Cap"
                            value={formatCurrency(
                                marketData.marketCapUsd
                            )}
                        />

                        <MarketMetric
                            label="FDV"
                            value={formatCurrency(
                                marketData.fdvUsd
                            )}
                        />

                        <MarketMetric
                            label="Protocol TVL"
                            value={formatCurrency(
                                marketData.protocolTvlUsd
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

                        <MarketMetric
                            label="Market Cap / TVL"
                            value={formatRatio(
                                marketData.marketCapToTvl
                            )}
                        />
                    </div>

                    {/* Display protocol, pool, and data source information */}
                    <div className="market-metadata">
                        <div className="market-metadata-row">
                            <span>Protocol</span>

                            <strong>
                                {protocol?.name ||
                                    'Unavailable'}
                            </strong>
                        </div>

                        <div className="market-metadata-row">
                            <span>Liquidity Pool</span>

                            <strong>
                                {marketData.poolName ||
                                    'Unavailable'}
                            </strong>
                        </div>

                        {/* Provide access to the market data provider */}
                        <div className="market-metadata-row">
                            <span>Market Data Source</span>

                            <a
                                href="https://www.coingecko.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {data.source ||
                                    'CoinGecko (powered by GeckoTerminal)'}
                            </a>
                        </div>

                        {/* Provide access to the associated protocol data */}
                        <div className="market-metadata-row">
                            <span>TVL Data Source</span>

                            {protocol?.slug ? (
                                <a
                                    href={`https://defillama.com/protocol/${encodeURIComponent(protocol.slug)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    DefiLlama
                                </a>
                            ) : (
                                <span>Unavailable</span>
                            )}
                        </div>

                        {/* Display the market data retrieval timestamp */}
                        <div className="market-metadata-row">
                            <span>Last Retrieved</span>

                            <span>
                                {formatTimestamp(data.retrievedAt)}
                            </span>
                        </div>
                    </div>

                    {/* Explain market metric definitions and limitations */}
                    <p className="market-disclaimer">
                        FDV represents fully diluted valuation.
                        Protocol TVL represents total value locked
                        across supported protocol networks.
                        Liquidity and volume represent the selected
                        pool rather than aggregate token activity.
                        TVL methodologies vary between protocols.
                        Market data may be cached or delayed.
                    </p>
                </>
            )}
        </CollapsibleSection>
    );
};

// Export the market intelligence component
export default TokenMarketData;