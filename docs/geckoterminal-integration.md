# DeFi Sentinel — GeckoTerminal Integration

## Overview

GeckoTerminal integration extends DeFi Sentinel beyond
traditional project and task management by incorporating
on-chain token market intelligence into the research workflow.

This functionality is an additional feature implemented after
completion of the core application requirements.

## Objectives

- Enable token discovery during research project creation
- Automatically populate token identifiers
- Retrieve current token prices
- Retrieve liquidity pool information
- Retrieve 24-hour trading volume
- Display market data within the research workspace
- Preserve existing project and task management functionality

## External API

Provider: GeckoTerminal

Documentation:
https://api.geckoterminal.com/docs/index.html

Base URL:
https://api.geckoterminal.com/api/v2

The public API does not require an API key.

The API is currently in beta and its public request limit
is approximately 10 requests per minute.

Responses are cached by the provider for approximately
60 seconds.

## External API Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | /search/pools | Discover tokens through liquidity pools |
| GET | /networks/:network/tokens/:address | Retrieve token data |
| GET | /networks/:network/tokens/:address/pools | Retrieve token liquidity pools |

## Application API Endpoints

| Method | Endpoint | Authentication |
| --- | --- | --- |
| GET | /api/tokens/search?query=LINK | Required |
| GET | /api/tokens/:network/:tokenAddress | Required |

The application API will normalize external responses before
returning data to the frontend.

## Integration Architecture

The frontend communicates with authenticated Express API
endpoints rather than directly accessing GeckoTerminal.

The backend contains a dedicated service responsible for
external API requests, response caching, response normalization,
and external API error handling.

### Request Flow

1. User initiates a token search or market data request
2. React sends an authenticated request to the Express API
3. Authentication middleware validates the JWT
4. The token controller validates request parameters
5. The GeckoTerminal service checks its response cache
6. The service requests external data when necessary
7. External data is normalized
8. The backend returns the response to the frontend
9. React renders the results

## Database Design

The existing Project schema contains the following fields:

- tokenSymbol
- tokenAddress
- network

No additional MongoDB collections or schema modifications
are required for the initial integration.

Token market data will be retrieved on demand rather than
permanently stored in the database.

## Token Discovery

GeckoTerminal provides pool-based search functionality.

The backend will extract token information from associated
base and quote token resources.

Search results will be filtered against the requested search
term and deduplicated using the network and token address.

Tokens with identical symbols on different networks will
remain separate search results.

Selecting a token will populate the corresponding project
form fields.

Manual token entry will remain available.

## Market Data

The initial market intelligence component will display:

- Token price in USD
- 24-hour price change when available for the selected token
- Representative liquidity pool reserves in USD
- Representative liquidity pool 24-hour trading volume
- Liquidity pool name
- Data retrieval timestamp
- Market data provider

A representative liquidity pool will be selected from the
returned pools using reported liquidity.

Pool-specific metrics will be explicitly labeled and will
not be represented as aggregate token market metrics.

Price change data will only be displayed when it can be
correctly attributed to the selected token.

Unavailable values will be displayed as unavailable rather
than replaced with zero.

## Caching and Request Management

The backend will implement an in-memory response cache.

The initial cache duration will be 60 seconds.

Cache keys will distinguish search queries and network-specific
token identifiers.

The cache will have a bounded size to prevent uncontrolled
memory growth.

External requests will use a timeout.

Token searches will require explicit user submission rather
than issuing a request for every keystroke.

Market data will load when a research project with valid
token identifiers is opened.

Users will be able to manually refresh market data, subject
to caching and request limits.

Continuous automatic polling will not be implemented.

## Error Handling

The integration will handle:

- Invalid request parameters
- Empty search results
- Unsupported networks
- Invalid token addresses
- Missing token market data
- External API rate limits
- External API timeouts
- External API service failures
- Unexpected response structures

External API failures must not prevent users from managing
their research projects or tasks.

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

Token search will be integrated into the existing research
project form.

The market intelligence component will be displayed within
the Project Details workspace.

Both components will follow the existing DeFi Sentinel
design system and support light and dark themes.

The interface will include loading, error, empty, and
unavailable-data states.

## Testing Strategy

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

## Known Limitations

- Public API rate limits may restrict request frequency
- Market data may be delayed by provider caching
- Token coverage depends on GeckoTerminal
- Pool-specific metrics do not represent all token markets
- In-memory caching resets when the backend restarts
- In-memory caching is not shared across backend instances
- Token discovery does not constitute a security audit
- Historical charting and automated monitoring are deferred

## Future Enhancements

- Historical price charts
- Token market capitalization and fully diluted valuation
- Liquidity analysis across multiple pools
- Trading activity analysis
- Token risk assessment
- Persistent market data caching
- Automated research alerts
- Additional market data providers

## Reference

GeckoTerminal API Documentation:
https://api.geckoterminal.com/docs/index.html