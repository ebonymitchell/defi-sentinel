# DeFi Sentinel — GeckoTerminal Integration

## Overview

GeckoTerminal integration extended DeFi Sentinel beyond
traditional project and task management by incorporating
on-chain token market intelligence into the research workflow.

This functionality was implemented after completion of the
core application requirements.

This document records the original public GeckoTerminal API
integration, its design decisions, and its implementation.

The application subsequently migrated to authenticated
CoinGecko On-chain API access and expanded its market
intelligence functionality through DefiLlama.

For current integration details, see:

- [CoinGecko API Migration](coingecko-migration.md)
- [Expanded Market Intelligence](defillama-integration.md)

## Objectives

- Enable token discovery during research project creation
- Automatically populate token identifiers
- Retrieve current token prices
- Retrieve liquidity pool information
- Retrieve 24-hour trading volume
- Display market data within the research workspace
- Preserve existing project and task management functionality

## Original External API

Provider: GeckoTerminal

Documentation:
https://api.geckoterminal.com/docs/index.html

Original base URL:
https://api.geckoterminal.com/api/v2

The original public API integration did not require an API key.

The initial integration was designed around an approximate
public request limit of 10 requests per minute and a provider
cache duration of approximately 60 seconds.

These assumptions informed the original request management
strategy and do not represent guaranteed current provider limits.

The public API configuration has since been replaced by
authenticated CoinGecko On-chain API access.

## External API Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | /search/pools | Discover tokens through liquidity pools |
| GET | /networks/:network/tokens/:address | Retrieve token data |
| GET | /networks/:network/tokens/:address/pools | Retrieve token liquidity pools |

The subsequent CoinGecko migration preserved these relative
endpoint paths while changing the external API base URL
and authentication configuration.

## Application API Endpoints

| Method | Endpoint | Authentication |
| --- | --- | --- |
| GET | /api/tokens/search?query=LINK | Required |
| GET | /api/tokens/:network/:tokenAddress | Required |

The application API normalizes external responses before
returning data to the frontend.

These application endpoints were preserved during subsequent
market intelligence enhancements.

## Integration Architecture

The frontend communicates with authenticated Express API
endpoints rather than directly accessing external market
data providers.

The backend contains a dedicated service responsible for
external API requests, response caching, and external API
error handling.

The token controller validates requests and normalizes
external provider responses.

### Request Flow

1. User initiates a token search or market data request
2. React sends an authenticated request to the Express API
3. Authentication middleware validates the JWT
4. The token controller validates request parameters
5. The GeckoTerminal service checks its response cache
6. The service requests external data when necessary
7. The token controller normalizes external data
8. The backend returns the response to the frontend
9. React renders the results

## Database Design

The existing Project schema contains the following fields:

- tokenSymbol
- tokenAddress
- network

No additional MongoDB collections or schema modifications
were required for the initial integration.

Token market data is retrieved on demand rather than
permanently stored in the database.

This approach separates persistent research information
from frequently changing external financial data.

## Token Discovery

GeckoTerminal provides pool-based search functionality.

The backend extracts token information from associated
base and quote token resources.

Search results are filtered against the requested search
term and deduplicated using the network and token address.

Tokens with identical symbols on different networks remain
separate search results.

Selecting a token populates the corresponding project
form fields.

Manual token entry remains available.

## Initial Market Data

The initial market intelligence component displayed four
financial metrics:

- Token price in USD
- 24-hour price change when available for the selected token
- Representative liquidity pool reserves in USD
- Representative liquidity pool 24-hour trading volume

Additional contextual information included:

- Liquidity pool name
- Data retrieval timestamp
- Market data provider

A representative liquidity pool is selected from the
returned matching pools using reported liquidity.

Pool-specific metrics are explicitly labeled and are not
represented as aggregate token market metrics.

Price change data is displayed only when it can be
correctly attributed to the selected token.

Unavailable values are displayed as unavailable rather
than replaced with zero.

## Caching and Request Management

The backend implements an in-memory response cache.

The initial cache duration was configured to 60 seconds.

Cache keys distinguish search queries and network-specific
token identifiers.

The cache has a bounded size to prevent uncontrolled
memory growth.

External requests use a timeout.

Token searches require explicit user submission rather
than issuing a request for every keystroke.

Market data loads when a research project with token
identifiers is opened.

Users can manually refresh market data, subject to
caching and request limits.

Continuous automatic polling was not implemented.

Additional request management details are documented in
the [CoinGecko API Migration](coingecko-migration.md).

## Error Handling

The integration was designed to handle:

- Invalid request parameters
- Empty search results
- Unsupported networks
- Invalid token addresses
- Missing token market data
- External API rate limits
- External API timeouts
- External API service failures
- Unexpected response structures

External API failures are handled independently of core
research project and task management functionality.

## Security Considerations

- Require authentication for token API endpoints
- Validate and encode request parameters
- Use a fixed external API base URL
- Restrict external request frequency
- Avoid exposing internal error details
- Treat external API responses as untrusted data
- Preserve existing ownership-based authorization

Token discovery does not establish that a token is legitimate,
safe, or suitable for investment.

## User Interface

Token search was integrated into the existing research
project form.

The market intelligence component was implemented within
the Project Details workspace.

Both components follow the existing DeFi Sentinel design
system and support light and dark themes.

The interface includes loading, error, empty, and
unavailable-data states.

### Frontend Implementation

- `frontend/src/services/tokenService.js`
- `frontend/src/hooks/useTokenSearch.js`
- `frontend/src/hooks/useTokenMarketData.js`
- `frontend/src/components/tokens/TokenSearch.jsx`
- `frontend/src/components/tokens/TokenMarketData.jsx`
- `frontend/src/styles/tokens.css`

### Backend Implementation

- `backend/services/geckoTerminalService.js`
- `backend/controllers/tokenController.js`
- `backend/routes/tokenRoutes.js`

## Testing Strategy

The original integration testing strategy included:

- Verify token search
- Verify token identifier extraction
- Verify duplicate token handling
- Verify network-specific token identification
- Verify token selection and project form population
- Verify market data retrieval
- Verify market data formatting
- Verify caching behavior
- Verify request validation
- Verify authentication enforcement
- Verify external API error handling
- Verify responsive design
- Verify light and dark mode compatibility
- Verify existing project and task functionality
- Verify production deployment

## Testing and Verification

The original integration was successfully implemented
and tested during local development.

Production verification identified persistent HTTP 429
responses from the public GeckoTerminal API.

The application was subsequently migrated to authenticated
CoinGecko On-chain API access.

Local and production verification results are documented in:

- [Integration Testing](integration-testing.md)
- [CoinGecko API Migration](coingecko-migration.md)
- [Expanded Market Intelligence](defillama-integration.md)

## Known Limitations

- External API rate limits may restrict request frequency
- Market data may be delayed by provider caching
- Token coverage depends on external provider availability
- Pool-specific metrics do not represent all token markets
- In-memory caching resets when the backend restarts
- In-memory caching is not shared across backend instances
- Token discovery does not constitute a security audit
- Historical charting and automated monitoring are deferred

## Subsequent Enhancements

Following the initial GeckoTerminal integration, the
application introduced:

- Authenticated CoinGecko On-chain API access
- Updated market data source attribution
- Token market capitalization
- Fully diluted valuation
- DefiLlama protocol identification
- Protocol-wide total value locked
- Market Cap / TVL ratio
- Independent DefiLlama response caching
- Independent DefiLlama error handling

These enhancements expanded the original four financial
metrics to eight financial metrics without requiring
additional database collections.

The expanded integration was successfully verified
in production on December 9, 2026.

## Future Enhancements

- Historical price charts
- Liquidity analysis across multiple pools
- Trading activity analysis
- Token risk assessment
- Persistent market data caching
- Automated research alerts
- Additional market data providers

## References

- [GeckoTerminal API Documentation](https://api.geckoterminal.com/docs/index.html)
- [CoinGecko API Documentation](https://docs.coingecko.com/)
- [DefiLlama](https://defillama.com/)
- [CoinGecko API Migration](coingecko-migration.md)
- [Expanded Market Intelligence](defillama-integration.md)

## Conclusion

The original GeckoTerminal integration established the
foundation for DeFi Sentinel's market intelligence
functionality.

Its modular architecture enabled the application to migrate
to authenticated API access and incorporate additional
financial data providers without redesigning the core
research project and task management functionality.
