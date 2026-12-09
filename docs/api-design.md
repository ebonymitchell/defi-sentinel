# DeFi Sentinel — REST API Documentation

## Overview

DeFi Sentinel uses an Express REST API to support user
authentication, research projects, research tasks, token
discovery, market intelligence, and token metadata.

The React frontend communicates with the backend using Axios.
Request and response bodies use JSON unless otherwise noted.

## Base URLs

| Environment | URL |
| --- | --- |
| Development | http://localhost:3001/api |
| Production | https://defi-sentinel-backend.onrender.com/api |

Endpoint paths below include the `/api` prefix. When using
a configured base URL, omit the duplicate prefix.

## Request Headers

Requests containing JSON bodies:

```http
Content-Type: application/json
```

Protected requests:

```http
Authorization: Bearer <token>
```

## Authentication

Protected endpoints require a valid JSON Web Token (JWT).

Tokens are signed using HS256 and expire after 24 hours.
Missing, invalid, or expired tokens return a 401 response.

## API Endpoints

### Authentication

| Method | Endpoint | Protected | Description |
| --- | --- | --- | --- |
| POST | /api/auth/register | No | Register a user |
| POST | /api/auth/login | No | Authenticate a user |
| GET | /api/auth/me | Yes | Retrieve authenticated user |

### Projects

| Method | Endpoint | Protected | Description |
| --- | --- | --- | --- |
| POST | /api/projects | Yes | Create a project |
| GET | /api/projects | Yes | Retrieve user's projects |
| GET | /api/projects/:projectId | Yes | Retrieve a project |
| PATCH | /api/projects/:projectId | Yes | Update a project |
| DELETE | /api/projects/:projectId | Yes | Delete a project |

### Tasks

| Method | Endpoint | Protected | Description |
| --- | --- | --- | --- |
| POST | /api/projects/:projectId/tasks | Yes | Create a task |
| GET | /api/projects/:projectId/tasks | Yes | Retrieve project tasks |
| GET | /api/projects/:projectId/tasks/:taskId | Yes | Retrieve a task |
| PATCH | /api/projects/:projectId/tasks/:taskId | Yes | Update a task |
| DELETE | /api/projects/:projectId/tasks/:taskId | Yes | Delete a task |

### Tokens

| Method | Endpoint | Protected | Description |
| --- | --- | --- | --- |
| GET | /api/tokens/search?query=:query | Yes | Search for digital assets |
| GET | /api/tokens/:network/:tokenAddress | Yes | Retrieve market intelligence |
| GET | /api/tokens/:network/:tokenAddress/metadata | Yes | Retrieve token metadata and research resources |

## Authentication Endpoints

### Register a User

`POST /api/auth/register`

Authentication: Not required

Request body:

```json
{
    "name": "Demo User",
    "email": "demo@example.com",
    "password": "ExamplePassword123!"
}
```

Response: `201 Created`

```json
{
    "message": "User registered successfully"
}
```

Validation:

- Name is required.
- Email must be valid and unique.
- Password must contain at least eight characters.
- Password must not exceed 72 bytes.

Email addresses are normalized before storage. Passwords
are hashed using bcrypt.

Duplicate email addresses return `409 Conflict`.

### Log In

`POST /api/auth/login`

Authentication: Not required

Request body:

```json
{
    "email": "demo@example.com",
    "password": "ExamplePassword123!"
}
```

Response: `200 OK`

```json
{
    "message": "Login successful",
    "token": "<jwt>",
    "user": {
        "id": "<userId>",
        "name": "Demo User",
        "email": "demo@example.com"
    }
}
```

The returned JWT authenticates subsequent protected requests.

Invalid credentials return `401 Unauthorized`. Password
hashes are not included in API responses.

### Retrieve the Authenticated User

`GET /api/auth/me`

Authentication: Required

Request body: None

Response: `200 OK`

```json
{
    "user": {
        "id": "<userId>",
        "name": "Demo User",
        "email": "demo@example.com"
    }
}
```

The frontend uses this endpoint to restore authentication
state after a page refresh or application restart.

## Research Project Endpoints

All project endpoints require authentication. Users can
only access projects they own.

Response examples are abbreviated and omit database-generated
metadata such as timestamps.

### Create a Research Project

`POST /api/projects`

Request body:

```json
{
    "name": "Chainlink Research",
    "description": "Evaluate Chainlink token fundamentals",
    "tokenSymbol": "LINK",
    "tokenAddress": "0x514910771AF9Ca656af840dff83E8264EcF986CA",
    "network": "eth"
}
```

Response: `201 Created`

```json
{
    "_id": "<projectId>",
    "owner": "<userId>",
    "name": "Chainlink Research",
    "description": "Evaluate Chainlink token fundamentals",
    "tokenSymbol": "LINK",
    "tokenAddress": "0x514910771AF9Ca656af840dff83E8264EcF986CA",
    "network": "eth"
}
```

The project name is required. Description, token symbol,
token address, and network are optional.

The backend assigns project ownership using the authenticated
user's identity.

Projects can be created without an associated token.

### Retrieve Research Projects

`GET /api/projects`

Request body: None

Response: `200 OK`

```json
[
    {
        "_id": "<projectId>",
        "owner": "<userId>",
        "name": "Chainlink Research",
        "description": "Evaluate Chainlink token fundamentals",
        "tokenSymbol": "LINK",
        "tokenAddress": "0x514910771AF9Ca656af840dff83E8264EcF986CA",
        "network": "eth"
    }
]
```

Returns the authenticated user's projects in descending
creation order.

Returns an empty array when no projects exist.

### Retrieve a Research Project

`GET /api/projects/:projectId`

Request body: None

Response: `200 OK`

Returns the requested project.

Invalid project identifiers return `400 Bad Request`.
Missing or inaccessible projects return `404 Not Found`.

### Update a Research Project

`PATCH /api/projects/:projectId`

Request body:

```json
{
    "description": "Evaluate token fundamentals and adoption"
}
```

Response: `200 OK`

Returns the updated project.

Permitted update fields:

- name
- description
- tokenSymbol
- tokenAddress
- network

Project ownership cannot be modified. Empty updates,
unsupported fields, and invalid values are rejected.

### Delete a Research Project

`DELETE /api/projects/:projectId`

Request body: None

Response: `204 No Content`

Deleting a project also deletes its associated tasks.

Project and task deletion operations are not performed
within a single database transaction.

## Research Task Endpoints

All task endpoints require authentication and ownership
of the associated project.

Response examples are abbreviated.

### Create a Research Task

`POST /api/projects/:projectId/tasks`

Request body:

```json
{
    "title": "Review tokenomics",
    "description": "Evaluate token supply and distribution",
    "status": "To Do"
}
```

Response: `201 Created`

```json
{
    "_id": "<taskId>",
    "project": "<projectId>",
    "title": "Review tokenomics",
    "description": "Evaluate token supply and distribution",
    "status": "To Do"
}
```

The task title is required. Description is optional.
The default status is `To Do`.

The backend assigns the project reference using the
project identifier in the request URL.

### Retrieve Research Tasks

`GET /api/projects/:projectId/tasks`

Request body: None

Response: `200 OK`

```json
[
    {
        "_id": "<taskId>",
        "project": "<projectId>",
        "title": "Review tokenomics",
        "description": "Evaluate token supply and distribution",
        "status": "To Do"
    }
]
```

Returns all tasks associated with the requested project.

Returns an empty array when no tasks exist.

### Retrieve a Research Task

`GET /api/projects/:projectId/tasks/:taskId`

Request body: None

Response: `200 OK`

Returns the requested task if it belongs to the specified
project and the authenticated user owns that project.

### Update a Research Task

`PATCH /api/projects/:projectId/tasks/:taskId`

Request body:

```json
{
    "status": "In Progress"
}
```

Response: `200 OK`

Returns the updated task.

Permitted update fields:

- title
- description
- status

Allowed status values:

- To Do
- In Progress
- Done

The associated project cannot be modified. Empty updates,
unsupported fields, and invalid values are rejected.

### Delete a Research Task

`DELETE /api/projects/:projectId/tasks/:taskId`

Request body: None

Response: `204 No Content`

## Token Discovery

Token endpoints require authentication but do not require
ownership of a research project.

### Search for Digital Assets

`GET /api/tokens/search?query=LINK`

Request body: None

| Parameter | Required | Description |
| --- | --- | --- |
| query | Yes | Token name, symbol, or contract address |

Search queries must contain between 2 and 100 characters
after trimming whitespace.

The backend retrieves matching liquidity pools from CoinGecko
and extracts associated tokens. Results are filtered against
the search query and deduplicated by network and token address.

Exact matches are prioritized. A maximum of 20 results
is returned.

Response: `200 OK`

Illustrative response:

```json
{
    "tokens": [
        {
            "name": "Chainlink",
            "symbol": "LINK",
            "address": "0x514910771af9ca656af840dff83e8264ecf986ca",
            "network": "eth",
            "imageUrl": null
        }
    ]
}
```

Token names and image URLs depend on provider data.

When no matching tokens are found:

```json
{
    "tokens": []
}
```

An empty search result is not an API error.

## Market Intelligence

### Retrieve Token Market Data

`GET /api/tokens/:network/:tokenAddress`

Request body: None

| Parameter | Required | Description |
| --- | --- | --- |
| network | Yes | CoinGecko network identifier |
| tokenAddress | Yes | Network-specific token address |

Example request:

```http
GET /api/tokens/eth/0x7fc66500c84a76ad7e9c93437bfc5ac33e2ddae9
```

The backend retrieves token and liquidity pool data from
CoinGecko. DefiLlama supplies protocol-wide TVL when a
protocol association is available.

Response: `200 OK`

The following Aave response was recorded during local
testing on December 9, 2026. Financial values are historical.

```json
{
    "token": {
        "name": "Aave Token",
        "symbol": "AAVE",
        "address": "0x7fc66500c84a76ad7e9c93437bfc5ac33e2ddae9",
        "network": "eth",
        "imageUrl": "https://coin-images.coingecko.com/coins/images/12645/large/aave-token-round.png?1720472354",
        "coinGeckoId": "aave"
    },
    "marketData": {
        "priceUsd": 88.8458809283,
        "priceChange24h": -4.72,
        "marketCapUsd": 1372311511.99368,
        "fdvUsd": 1421534067.00816,
        "protocolTvlUsd": 13886921943.397654,
        "poolLiquidityUsd": 4075019.1488,
        "poolVolume24hUsd": 1503729.03595576,
        "marketCapToTvl": 0.09882042381941426,
        "poolName": "AAVE / WETH 0.3%",
        "poolAddress": "0x5ab53ee1d50eef2c1dd3d5402789cd27bb52c1bb"
    },
    "protocol": {
        "name": "Aave",
        "slug": "aave",
        "source": "DefiLlama"
    },
    "source": "CoinGecko (powered by GeckoTerminal)",
    "retrievedAt": "2026-12-09T12:18:59.700Z"
}
```

### Financial Metrics

| Field | Description | Source |
| --- | --- | --- |
| priceUsd | Token price in USD | CoinGecko |
| priceChange24h | Token's 24-hour price change | CoinGecko |
| marketCapUsd | Circulating market capitalization | CoinGecko |
| fdvUsd | Fully diluted valuation | CoinGecko |
| protocolTvlUsd | Protocol-wide total value locked | DefiLlama |
| poolLiquidityUsd | Selected pool reserves in USD | CoinGecko |
| poolVolume24hUsd | Selected pool's 24-hour trading volume | CoinGecko |
| marketCapToTvl | Market capitalization divided by protocol TVL | Calculated |

Financial values are normalized into numeric values.
Unavailable values are represented as `null`, not zero.

### Additional Response Fields

| Field | Description |
| --- | --- |
| token.coinGeckoId | CoinGecko coin identifier |
| marketData.poolName | Selected liquidity pool name |
| marketData.poolAddress | Selected liquidity pool address |
| protocol.name | Associated protocol name |
| protocol.slug | DefiLlama protocol identifier |
| protocol.source | Protocol data provider |
| source | Token and liquidity pool data provider |
| retrievedAt | Backend response retrieval timestamp |

The retrieval timestamp does not necessarily represent
the provider's last financial data update.

### Liquidity Pool Selection

A representative liquidity pool is selected from pools
associated with the requested token using reported liquidity.

Liquidity and trading volume describe the selected pool,
not aggregate activity across all token markets.

The 24-hour price change is returned only when it can
be attributed to the requested token.

### Protocol Identification

CoinGecko coin identifiers are used to identify associated
DefiLlama protocols.

Explicit mappings:

| CoinGecko ID | DefiLlama Slug |
| --- | --- |
| aave | aave |
| uniswap | uniswap |
| chainlink | chainlink |

Other protocols are identified through exact provider
identifier matches. Parent protocol identifiers are used
where available to retrieve protocol-wide TVL.

Ambiguous associations do not produce an assumed TVL value.

### Market Cap / TVL Calculation

```text
Market Cap / TVL = Market Capitalization / Protocol TVL
```

The calculation requires a valid, nonnegative market
capitalization and a positive protocol TVL.

Invalid or unavailable inputs return `null`.

TVL methodologies vary between protocol categories.
This ratio should not be used as a standalone measure
of investment quality.

### Unavailable Protocol Data

DefiLlama failures do not prevent the return of available
CoinGecko market data.

When protocol TVL is unavailable, the following market
data fields return `null`:

```json
{
    "protocolTvlUsd": null,
    "marketCapToTvl": null
}
```

The top-level `protocol` field also returns `null` when
no successful protocol TVL result is available.

## Token Metadata and Research Resources

### Retrieve Token Information

`GET /api/tokens/:network/:tokenAddress/metadata`

Authentication: Required

Request body: None

| Parameter | Required | Description |
| --- | --- | --- |
| network | Yes | CoinGecko network identifier |
| tokenAddress | Yes | Network-specific token address |

Example request:

```http
GET /api/tokens/eth/0x7fc66500c84a76ad7e9c93437bfc5ac33e2ddae9/metadata
```

The backend retrieves token information through the CoinGecko
On-chain API, resolves the CoinGecko coin identifier, and
requests descriptive metadata through the `/coins/:id` endpoint.

The metadata service normalizes the provider response before
returning it to the frontend.

Response: `200 OK`

### Response Structure

| Field | Description |
| --- | --- |
| available | Indicates whether descriptive metadata is available |
| reason | Availability explanation when applicable |
| coinGeckoId | Associated CoinGecko coin identifier |
| metadata | Normalized token information and research resources |
| source | Metadata provider |
| retrievedAt | Backend response retrieval timestamp |

Available descriptive metadata may include:

- Token name and symbol
- Token logo
- Project description
- Token categories

### Research Resource Categories

| Category | Description |
| --- | --- |
| Website | Project websites |
| Whitepaper | Project whitepapers |
| Documentation | Protocol and technical documentation |
| Blog | Project blogs and announcements |
| Explorer | Blockchain explorers |
| Repository | Source code repositories |
| Governance | Protocol governance resources |
| X / Twitter | Project social media accounts |
| Discord | Discord communities |
| Telegram | Telegram communities |
| Reddit | Project subreddits |
| Forum | Community discussion forums |
| Additional community platforms | Other supported community links |

Resource availability depends on CoinGecko metadata.
The frontend only displays categories containing available
links.

Missing resource categories are not API errors.

Whitepaper display is implemented, but dedicated end-to-end
whitepaper retrieval testing remains outstanding.

### Metadata Normalization

The metadata service handles:

- Descriptive information extraction
- Research resource extraction and categorization
- Community link extraction
- External URL validation
- Duplicate URL removal
- Missing metadata fields

Only normalized application data is returned to the frontend.

### External URL Validation

Research resource URLs must use HTTP or HTTPS.

Malformed URLs and unsupported protocols are excluded.
Duplicate resource URLs are removed.

URL validation does not establish the authenticity or
safety of a destination. Automatically retrieved links
are not independently verified.

### Unavailable Metadata

Some tokens do not have an associated CoinGecko coin
identifier or descriptive metadata.

These conditions return an explicit metadata availability
response rather than fabricated information.

Unavailable metadata is distinguished from invalid requests,
nonexistent tokens, and provider failures.

Market intelligence, projects, and tasks remain independent
of metadata availability.

### Metadata Error Handling

| Status Code | Usage |
| --- | --- |
| 200 | Metadata retrieved or explicitly unavailable |
| 400 | Invalid network or token address |
| 401 | Missing or invalid authentication |
| 404 | Token not found |
| 429 | External provider rate limit |
| 500 | Unexpected server failure |
| 502 | External provider failure or invalid response |
| 503 | Provider configuration or request capacity issue |
| 504 | External provider request timeout |

### Metadata Caching

Descriptive metadata is cached for 24 hours using the
existing CoinGecko request management service.

Manual refresh requests remain subject to backend caching
and external provider limits.

### Frontend Integration

Token Overview and Research Resources share metadata
retrieval through `useTokenMetadata`.

The hook manages requests, loading states, errors,
availability, and refresh behavior.

Both components are displayed in independently collapsible
panels within Project Details.

The integration does not require additional database
collections or changes to existing database relationships.

See [Token Metadata Integration](token-metadata-integration.md)
for implementation details.

## External API Integrations

### CoinGecko On-chain API

Base URL:

https://api.coingecko.com/api/v3/onchain

Authentication:

```http
x-cg-demo-api-key: <apiKey>
```

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | /search/pools | Token discovery |
| GET | /networks/:network/tokens/:address | Token information |
| GET | /networks/:network/tokens/:address/pools | Liquidity pool information |

The On-chain API is powered by GeckoTerminal.

The original public GeckoTerminal integration was replaced
with authenticated CoinGecko access after production
rate-limiting issues.

### CoinGecko Coin Metadata API

Base URL:

https://api.coingecko.com/api/v3

Authentication:

```http
x-cg-demo-api-key: <apiKey>
```

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | /coins/:id | Descriptive metadata and research resources |

Both CoinGecko integrations use the same backend-managed
Demo API key.

### DefiLlama API

Base URL:

https://api.llama.fi

The endpoints used by DeFi Sentinel do not require an API key.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | /protocols | Protocol identification |
| GET | /tvl/:slug | Protocol-wide TVL |

### Request Management

| Configuration | CoinGecko | DefiLlama |
| --- | --- | --- |
| Market data cache | 60 seconds | 5 minutes |
| Metadata cache | 24 hours | Not applicable |
| Maximum cache entries | 100 | 100 |
| Request timeout | 10 seconds | 10 seconds |
| Maximum pending unique requests | 5 | 5 |
| Minimum request spacing | 6.5 seconds | Not explicitly throttled |

Both services implement in-memory caching, concurrent
request deduplication, bounded pending requests, and
request timeouts.

CoinGecko requests are additionally serialized and spaced
to reduce external API request frequency.

API credentials are stored in backend environment variables
and are not exposed to frontend clients.

## HTTP Status Codes

| Status Code | Meaning | Usage |
| --- | --- | --- |
| 200 | OK | Successful retrieval, login, or update |
| 201 | Created | Successful resource creation |
| 204 | No Content | Successful deletion |
| 400 | Bad Request | Invalid request data or identifiers |
| 401 | Unauthorized | Missing or invalid authentication |
| 404 | Not Found | Missing or inaccessible resource |
| 409 | Conflict | Duplicate email address |
| 429 | Too Many Requests | External provider rate limit |
| 500 | Internal Server Error | Unexpected server failure |
| 502 | Bad Gateway | External provider failure or invalid response |
| 503 | Service Unavailable | Provider configuration or request capacity issue |
| 504 | Gateway Timeout | External provider request timeout |

Successful deletion responses do not contain a response body.

## Error Response Format

Error responses use a consistent JSON structure.

Example:

```json
{
    "message": "Resource not found"
}
```

Unexpected internal server errors return a generic message:

```json
{
    "message": "Internal server error"
}
```

Internal error details are retained in backend logs.
Responses must not expose credentials, API keys, or
stack traces.

## Request Validation

The backend validates:

- Required fields
- Email addresses
- Password requirements
- MongoDB ObjectId values
- Task status values
- Permitted update fields
- Resource relationships
- Resource ownership
- Token search queries
- Network identifiers
- Token addresses
- External research resource URLs

### Token Request Validation

| Field | Requirement |
| --- | --- |
| Search query | 2–100 characters after trimming |
| Network identifier | Maximum 50 characters |
| Token address | Maximum 128 characters |

General network and token address validation accepts
alphanumeric characters, underscores, and hyphens.

For recognized EVM networks, the metadata endpoint requires
a contract address consisting of `0x` followed by 40
hexadecimal characters.

Input validation does not establish token existence.
Token existence and metadata availability are determined
by external provider responses.

Client-side validation does not replace backend validation.

## Authorization

### Projects

Project queries include both the project identifier and
the authenticated user's identifier.

Users cannot retrieve, update, or delete projects belonging
to another user.

### Tasks

Before performing a task operation, the backend verifies:

1. The project exists.
2. The authenticated user owns the project.
3. The task belongs to the specified project, when applicable.

Missing or inaccessible resources return `404 Not Found`.

### Tokens

All token routes require authentication.

Token endpoints retrieve external data and do not require
ownership of a particular research project.

## Logout

Logout is handled by the frontend by removing the stored
JWT, clearing authentication state, and redirecting the
user to the login page.

Removing a JWT from the client does not invalidate the
issued token. Tokens remain valid until expiration.

Server-side token revocation is not implemented.

## API Design Principles

- Resource-oriented endpoints
- Consistent HTTP methods and status codes
- Stateless authentication
- Backend-enforced authorization
- Server-side validation
- Centralized error handling
- Separation of concerns
- External provider abstraction
- Independent market data and metadata retrieval
- Backend-managed API credentials

## Testing and Verification

### Core API Testing

- [x] User registration and login
- [x] Authentication enforcement
- [x] Project CRUD operations
- [x] Task CRUD operations
- [x] Ownership-based authorization
- [x] Invalid request handling
- [x] Token discovery
- [x] Market intelligence retrieval
- [x] Protocol TVL retrieval
- [x] Market Cap / TVL calculation

### Token Metadata Testing

Local testing completed on December 9, 2026.

- [x] Aave metadata retrieval
- [x] Chainlink metadata retrieval
- [x] Uniswap metadata retrieval
- [x] Research resource retrieval
- [x] Missing metadata handling
- [x] Invalid token address handling
- [x] Nonexistent token handling
- [x] Unauthenticated request rejection

### Production Verification

Final production smoke testing was completed on
December 9, 2026.

| Workflow | Result |
| --- | --- |
| Authentication and session persistence | Passed |
| Project management | Passed |
| Task management | Passed |
| Token discovery | Passed |
| Market intelligence | Passed |
| Token metadata retrieval | Passed |
| Research resource presentation | Passed |
| Metadata refresh controls | Passed |
| Final application smoke tests | 19/19 passed |

The metadata integration is deployed and operational
in production.

Dedicated whitepaper retrieval testing, comprehensive URL
validation testing, and simulated metadata provider failure
testing remain outstanding.

### Testing Documentation

- [Backend Testing](backend-testing.md)
- [Frontend Testing](frontend-testing.md)
- [Integration Testing](integration-testing.md)
- [Deployment](deployment.md)
- [CoinGecko API Migration](coingecko-migration.md)
- [Expanded Market Intelligence](defillama-integration.md)
- [Token Metadata Integration](token-metadata-integration.md)

## Known Limitations

- External API availability depends on provider services.
- Financial data may be cached or delayed.
- Manual refresh does not guarantee uncached data.
- Protocol associations are unavailable for some tokens.
- Token metadata and research resources depend on provider data.
- Automatically retrieved research resources are not independently verified.
- Manual research resource management is not implemented.
- In-memory caches are not shared across backend instances.
- External API usage quotas are not explicitly enforced.
- Server-side JWT revocation is not implemented.
- Project and task deletion is not transactional.
- Testing is primarily manual.
- The application has not undergone a comprehensive independent security audit.

## Implementation Status

Last updated: December 9, 2026

| Feature | Status |
| --- | --- |
| Authentication | Complete |
| Project management | Complete |
| Task management | Complete |
| CoinGecko token discovery | Complete |
| CoinGecko market intelligence | Complete |
| DefiLlama protocol TVL | Complete |
| Token metadata | Complete |
| Automatic research resource discovery | Complete |
| Production deployment | Verified |
| Manual research resource management | Deferred |
| Web3 wallet authentication | Deferred |

## References

- [Express.js Documentation](https://expressjs.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [JSON Web Token Introduction](https://jwt.io/introduction)
- [CoinGecko API Documentation](https://docs.coingecko.com/)
- [DefiLlama API Documentation](https://api-docs.defillama.com/)
- [Application Architecture](architecture.md)
- [Database Design](database-design.md)
- [Token Metadata Integration](token-metadata-integration.md)