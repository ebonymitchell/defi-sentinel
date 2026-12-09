# CoinGecko API Migration

## Overview

DeFi Sentinel initially integrated the public GeckoTerminal API to support token discovery and market data retrieval.

Although the integration functioned successfully during local development, production requests encountered repeated HTTP 429 responses.

The application was migrated to the authenticated CoinGecko On-chain API, which provides market data powered by GeckoTerminal.

## Technical Challenge

The original public API integration experienced persistent rate limiting after deployment to Render.

Shared outbound infrastructure was considered a possible contributing factor, although the exact cause of the rate limiting was not independently confirmed.

The integration needed to provide more reliable market data access without disrupting core research project and task management functionality.

## Solution

The backend market data service was migrated from the public GeckoTerminal API to the authenticated CoinGecko On-chain API.

### Original Base URL

```text
https://api.geckoterminal.com/api/v2
```

### Updated Base URL

```text
https://api.coingecko.com/api/v3/onchain
```

The authenticated integration uses a CoinGecko Demo API key supplied through a backend environment variable.

```env
COINGECKO_DEMO_API_KEY=your_coingecko_demo_api_key_here
```

The API key is included in outgoing provider requests using the following HTTP header:

```text
x-cg-demo-api-key
```

API credentials remain exclusively on the backend and are not exposed to the frontend application.

## Request Management

The existing market data service incorporates request management mechanisms to reduce unnecessary external API requests.

| Configuration | Value |
| --- | --- |
| Cache duration | 60 seconds |
| Maximum cache entries | 100 |
| Request timeout | 10 seconds |
| Minimum request spacing | 6.5 seconds |
| Maximum pending unique requests | 5 |

Additional request management functionality includes:

- In-memory response caching
- Concurrent request deduplication
- Serialized provider requests
- Expired cache entry removal
- Bounded pending requests
- Request timeout handling
- Controlled provider error handling

These mechanisms reduce redundant requests and help manage external API usage.

## Architecture

```mermaid
flowchart LR
    A[React Frontend] --> B[Express API]
    B --> C[Token Controller]
    C --> D[Market Data Service]
    D --> E[Request Management]
    E --> F[CoinGecko On-chain API]
    F --> E
    E --> D
    D --> C
    C --> B
    B --> A
```

The migration preserved the existing application API endpoints and frontend service interfaces.

This minimized the impact of changing external data providers.

## Implementation

The existing market data service was retained and updated to communicate with the authenticated CoinGecko API.

Primary implementation files include:

- `backend/services/geckoTerminalService.js`
- `backend/controllers/tokenController.js`
- `frontend/src/components/tokens/TokenSearch.jsx`
- `frontend/src/components/tokens/TokenMarketData.jsx`

Market data attribution was updated to identify CoinGecko as the provider, with GeckoTerminal identified as the underlying on-chain data platform.

## Production Configuration

The CoinGecko Demo API key was added to the Render backend environment configuration.

Initial authenticated production requests encountered provider authentication errors.

The production API credential configuration was corrected, and the backend was redeployed successfully.

No external API credentials were added to the frontend deployment.

## Verification

The migrated integration was tested locally and in production.

| Test | Result |
| --- | --- |
| Authenticated provider access | Passed |
| Chainlink token search | Passed |
| Aave token search | Passed |
| Token selection | Passed |
| Project token persistence | Passed |
| Market data retrieval | Passed |
| Token price display | Passed |
| 24-hour price change display | Passed |
| Pool liquidity display | Passed |
| Pool volume display | Passed |
| Manual data refresh | Passed |
| Data source attribution | Passed |
| Project management regression | Passed |
| Task management regression | Passed |
| External request failure handling | Passed |
| Recovery after request failure | Passed |
| Light and dark themes | Passed |
| Responsive mobile layout | Passed |

Production verification confirmed that the authenticated integration supported the intended research workflow.

## Security Considerations

- API credentials are stored in backend environment variables
- Actual environment files are excluded from version control
- Token discovery and market data endpoints require authentication
- External provider requests are managed by the backend
- Internal provider errors are handled through centralized error handling
- Frontend users do not receive external API credentials

## Known Limitations

- Authenticated API access remains subject to provider usage limits
- Request management does not guarantee uninterrupted provider availability
- Monthly API usage quotas are not explicitly enforced by the application
- In-memory caches are cleared when the backend restarts
- Cached responses may contain delayed market data
- Free-tier hosting may introduce cold-start delays
- Testing was primarily manual

## Subsequent Enhancements

Following successful production verification, the market intelligence integration was expanded to include market capitalization, fully diluted valuation, protocol TVL, and the Market Cap / TVL ratio.

See [Expanded Market Intelligence](defillama-integration.md) for additional implementation details.

## References

- [CoinGecko API Documentation](https://docs.coingecko.com/)
- [GeckoTerminal](https://www.geckoterminal.com/)
- [Render Documentation](https://render.com/docs)
- [Initial GeckoTerminal Integration](geckoterminal-integration.md)
- [Integration Testing](integration-testing.md)

## Conclusion

The migration from the public GeckoTerminal API to the authenticated CoinGecko On-chain API resolved the observed production integration issues during verification.

The updated integration preserved existing application functionality while establishing a foundation for expanded financial market intelligence.
