# DeFi Sentinel — REST API Documentation

## Overview

The DeFi Sentinel backend exposes a RESTful API using
Express.js.

The frontend communicates with the API through HTTP
requests using Axios.

The API uses JSON for request and response bodies,
except for successful responses that do not contain
a response body.

The API supports authentication, research project
management, research task management, token discovery,
expanded market intelligence, descriptive token metadata,
and research resource discovery.

## Base URLs

### Local Development

http://localhost:3001/api

### Production

https://defi-sentinel-backend.onrender.com/api

Endpoint paths in this document include the `/api` prefix.

When using an API client configured with either base URL,
append only the portion of the endpoint following `/api`.

## Request Headers

Requests containing JSON bodies should include:

```http
Content-Type: application/json
```

Protected endpoints require:

```http
Authorization: Bearer <token>
```

## Authentication

Protected endpoints require a valid JSON Web Token (JWT)
in the Authorization header.

The backend verifies the token before processing protected
requests.

Tokens are signed using HS256 and expire after 24 hours.

Authentication establishes user identity. Authorization
determines whether the authenticated user has permission
to access a requested resource.

Missing, invalid, or expired authentication tokens result
in a 401 Unauthorized response.

## API Endpoints

### Authentication

| Method | Endpoint | Protected | Description |
| --- | --- | --- | --- |
| POST | /api/auth/register | No | Register a user |
| POST | /api/auth/login | No | Authenticate a user |
| GET | /api/auth/me | Yes | Retrieve authenticated user profile |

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

### Token Discovery, Market Intelligence, and Metadata

| Method | Endpoint | Protected | Description |
| --- | --- | --- | --- |
| GET | /api/tokens/search?query=:query | Yes | Search for digital assets |
| GET | /api/tokens/:network/:tokenAddress | Yes | Retrieve expanded market intelligence |
| GET | /api/tokens/:network/:tokenAddress/metadata | Yes | Retrieve token information and research resources |

## Authentication Endpoints

### Register a User

POST /api/auth/register

Authentication: Not required

Request body:

```json
{
    "name": "Demo User",
    "email": "demo@example.com",
    "password": "ExamplePassword123!"
}
```

Successful response: 201 Created

```json
{
    "message": "User registered successfully"
}
```

Registration requirements:

- Name is required
- Email address must be valid
- Email addresses must be unique
- Password must contain at least eight characters
- Password must not exceed 72 bytes

Email addresses are normalized before storage.

Passwords are hashed using bcrypt before being stored
in the database.

Duplicate email addresses result in a 409 Conflict
response.

### Log In

POST /api/auth/login

Authentication: Not required

Request body:

```json
{
    "email": "demo@example.com",
    "password": "ExamplePassword123!"
}
```

Successful response: 200 OK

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

The returned JWT is used to authenticate subsequent
protected API requests.

Invalid credentials result in a 401 Unauthorized
response.

Password hashes are not returned in API responses.

### Retrieve the Authenticated User

GET /api/auth/me

Authentication: Required

Request body: None

Successful response: 200 OK

```json
{
    "user": {
        "id": "<userId>",
        "name": "Demo User",
        "email": "demo@example.com"
    }
}
```

This endpoint supports restoration of the frontend
authentication state when the application is reopened
or refreshed.

## Research Project Endpoints

All project endpoints require authentication.

Project responses below are abbreviated for readability.
Stored documents also include database-generated metadata,
such as timestamps.

### Create a Research Project

POST /api/projects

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

Successful response: 201 Created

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

Project ownership is assigned by the backend using
the authenticated user's identity.

The project name is required.

Description, token symbol, token address, and network
are optional fields.

Projects can be created without associating a digital
asset.

### Retrieve Research Projects

GET /api/projects

Request body: None

Successful response: 200 OK

Returns an array of projects belonging to the authenticated
user.

Projects are returned in descending creation order.

An empty array is returned when the user has no projects.

Example response:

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

### Retrieve a Research Project

GET /api/projects/:projectId

Request body: None

Successful response: 200 OK

Returns the requested project if it belongs to the
authenticated user.

Invalid project identifiers result in a 400 Bad Request
response.

Missing or inaccessible projects result in a 404 Not Found
response.

### Update a Research Project

PATCH /api/projects/:projectId

Request body:

```json
{
    "description": "Evaluate token fundamentals and adoption"
}
```

Successful response: 200 OK

Returns the updated project.

Permitted update fields:

- name
- description
- tokenSymbol
- tokenAddress
- network

Project ownership cannot be modified through this endpoint.

Empty updates, unsupported update fields, and invalid
field values are rejected.

### Delete a Research Project

DELETE /api/projects/:projectId

Request body: None

Successful response: 204 No Content

Deleting a project also removes its associated tasks.

The deletion response does not contain a JSON body.

Project and task deletion operations are not implemented
as a single database transaction.

## Research Task Endpoints

All task endpoints require authentication and ownership
of the associated research project.

Task responses below are abbreviated for readability.

### Create a Research Task

POST /api/projects/:projectId/tasks

Request body:

```json
{
    "title": "Review tokenomics",
    "description": "Evaluate token supply and distribution",
    "status": "To Do"
}
```

Successful response: 201 Created

```json
{
    "_id": "<taskId>",
    "project": "<projectId>",
    "title": "Review tokenomics",
    "description": "Evaluate token supply and distribution",
    "status": "To Do"
}
```

The project reference is assigned by the backend using
the project identifier in the request URL.

The task title is required.

The description is optional.

The default task status is `To Do`.

### Retrieve Research Tasks

GET /api/projects/:projectId/tasks

Request body: None

Successful response: 200 OK

Returns an array of tasks associated with the requested
project.

An empty array is returned when the project has no tasks.

Example response:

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

### Retrieve a Research Task

GET /api/projects/:projectId/tasks/:taskId

Request body: None

Successful response: 200 OK

Returns the requested task if it belongs to the specified
project and the authenticated user owns that project.

### Update a Research Task

PATCH /api/projects/:projectId/tasks/:taskId

Request body:

```json
{
    "status": "In Progress"
}
```

Successful response: 200 OK

Returns the updated task.

Permitted update fields:

- title
- description
- status

Allowed status values:

- To Do
- In Progress
- Done

The associated project cannot be modified through
this endpoint.

Empty updates, unsupported update fields, and invalid
field values are rejected.

### Delete a Research Task

DELETE /api/projects/:projectId/tasks/:taskId

Request body: None

Successful response: 204 No Content

The deletion response does not contain a JSON body.

## Token Discovery Endpoints

Token discovery, market intelligence, and metadata
endpoints require authentication.

These endpoints retrieve external financial data and
descriptive token metadata rather than user-owned
database resources.

### Search for Digital Assets

GET /api/tokens/search?query=LINK

Request body: None

Query parameters:

| Parameter | Required | Description |
| --- | --- | --- |
| query | Yes | Token name, symbol, or contract address |

The search query must contain between 2 and 100 characters
after surrounding whitespace is removed.

The backend retrieves matching liquidity pools from
CoinGecko and extracts associated token information.

Results are filtered against the requested search term
and deduplicated using the network and token address.

Exact matches are prioritized over partial matches.

A maximum of 20 token results is returned.

Successful response: 200 OK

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

When no matching tokens are found, the endpoint returns:

```json
{
    "tokens": []
}
```

An empty search result is a successful response rather
than an application error.

### Retrieve Expanded Market Intelligence

GET /api/tokens/:network/:tokenAddress

Request body: None

Path parameters:

| Parameter | Required | Description |
| --- | --- | --- |
| network | Yes | CoinGecko network identifier |
| tokenAddress | Yes | Network-specific token address |

Example request:

```http
GET /api/tokens/eth/0x7fc66500c84a76ad7e9c93437bfc5ac33e2ddae9
```

The backend retrieves token and liquidity pool information
from CoinGecko.

The backend also attempts to associate the token with a
DefiLlama protocol using the CoinGecko coin identifier.

When a protocol association is available, protocol-wide
total value locked is retrieved from DefiLlama.

Successful response: 200 OK

The following example represents an authenticated Aave
market intelligence response captured during local
verification on December 9, 2026.

Financial values are historical examples and do not
represent current market conditions.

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
| priceChange24h | Selected token's 24-hour price change when attributable | CoinGecko |
| marketCapUsd | Reported circulating market capitalization | CoinGecko |
| fdvUsd | Fully diluted valuation | CoinGecko |
| protocolTvlUsd | Protocol-wide total value locked | DefiLlama |
| poolLiquidityUsd | Selected liquidity pool reserves in USD | CoinGecko |
| poolVolume24hUsd | Selected pool's 24-hour trading volume in USD | CoinGecko |
| marketCapToTvl | Market capitalization divided by protocol TVL | Calculated |

Financial values are normalized into numeric values
when valid.

Unavailable financial values are represented as `null`
rather than zero.

### Market Data Context

| Field | Description |
| --- | --- |
| token.coinGeckoId | CoinGecko coin identifier used for protocol association |
| marketData.poolName | Selected liquidity pool name |
| marketData.poolAddress | Selected liquidity pool address |
| protocol.name | Associated protocol name |
| protocol.slug | DefiLlama protocol identifier |
| protocol.source | Protocol data provider |
| source | Token and liquidity pool data provider |
| retrievedAt | Timestamp when the backend assembled the response |

The retrieval timestamp does not guarantee that all
financial values were updated by their respective
providers at that exact time.

### Liquidity Pool Selection

The backend identifies returned liquidity pools associated
with the requested token.

A representative pool is selected using reported liquidity.

Pool liquidity and pool trading volume describe the selected
pool rather than aggregate activity across all token markets.

The 24-hour price change is returned only when it can be
correctly attributed to the selected token.

### Protocol Identification

The backend uses CoinGecko coin identifiers to associate
digital assets with DefiLlama protocols.

Explicit protocol mappings include:

| CoinGecko ID | DefiLlama Slug |
| --- | --- |
| aave | aave |
| uniswap | uniswap |
| chainlink | chainlink |

Dynamic protocol identification is attempted for other
CoinGecko identifiers using exact provider identifier
matches.

Parent protocol identifiers are used where available to
avoid retrieving TVL for only one protocol version.

Ambiguous or unavailable protocol associations do not
produce an assumed TVL value.

### Market Cap / TVL Calculation

The Market Cap / TVL ratio is calculated as:

```text
Market Cap / TVL = Market Capitalization / Protocol TVL
```

The calculation requires a valid, nonnegative market
capitalization and a valid, positive protocol TVL.

Unavailable or invalid inputs result in a `null` ratio.

Protocol TVL methodologies vary between protocol categories.
The ratio should not be treated as a standalone measure of
investment quality or directly comparable across all
protocol types.

### Unavailable Protocol Data

When protocol identification or TVL retrieval is unsuccessful,
available CoinGecko market data can still be returned.

TVL-related fields are represented as:

```json
{
    "protocolTvlUsd": null,
    "marketCapToTvl": null
}
```

The top-level `protocol` field is `null` when no successful
protocol TVL result is available.

DefiLlama failures are handled independently of CoinGecko
market data retrieval.

## Token Metadata and Research Resources

### Retrieve Token Information

GET /api/tokens/:network/:tokenAddress/metadata

Authentication: Required

Request body: None

Path parameters:

| Parameter | Required | Description |
| --- | --- | --- |
| network | Yes | CoinGecko network identifier |
| tokenAddress | Yes | Network-specific token address |

Example request:

```http
GET /api/tokens/eth/0x7fc66500c84a76ad7e9c93437bfc5ac33e2ddae9/metadata
```

The backend retrieves token information from the CoinGecko
On-chain API and resolves the associated CoinGecko coin
identifier.

The coin identifier is used to retrieve descriptive
information through the CoinGecko coin metadata API.

The token metadata service normalizes the external
provider response before returning application-specific
metadata to the frontend.

Successful response: 200 OK

### Response Structure

| Field | Description |
| --- | --- |
| available | Indicates whether descriptive metadata is available |
| reason | Availability explanation when applicable |
| coinGeckoId | Associated CoinGecko coin identifier |
| metadata | Normalized descriptive metadata and research resources |
| source | Metadata provider |
| retrievedAt | Backend response retrieval timestamp |

The metadata object contains available descriptive token
information and normalized research resources.

Descriptive information may include:

- Token name
- Token symbol
- Token logo
- Project description
- Token categories

The availability of individual metadata fields depends
on the information supplied by CoinGecko.

### Research Resource Categories

Supported research resource categories include:

| Category | Description |
| --- | --- |
| Website | Available project websites |
| Whitepaper | Available project whitepapers |
| Documentation | Protocol and technical documentation |
| Blog | Project blogs and announcements |
| Explorer | Blockchain explorer links |
| Repository | Source code repositories |
| Governance | Protocol governance resources |
| X / Twitter | Project social media accounts |
| Discord | Community Discord links |
| Telegram | Community Telegram links |
| Reddit | Project subreddit links |
| Forum | Community discussion forums |
| Additional community platforms | Other supported community resources |

Resource availability depends on the metadata supplied
by CoinGecko.

Missing resource categories do not constitute an API error.

Whitepaper display is supported when the provider supplies
a valid whitepaper URL.

The frontend displays resource categories conditionally
rather than presenting empty resource groups.

### Metadata Normalization

The dedicated token metadata service normalizes external
provider responses into an application-specific structure.

Normalization includes:

- Descriptive metadata extraction
- Research resource extraction
- Community link extraction
- Resource categorization
- External URL validation
- Duplicate URL removal
- Handling of missing metadata fields

The complete external provider response is not exposed
directly to the frontend.

### External Resource URL Validation

External research resource URLs are validated before
being included in normalized metadata responses.

Supported URL protocols:

- HTTP
- HTTPS

Malformed URLs and unsupported URL protocols are excluded
from normalized research resources.

Duplicate resource URLs are removed to reduce unnecessary
repetition within the research workspace.

URL validation establishes supported URL structure and
protocol requirements. It does not establish the
authenticity, reputation, or safety of a destination.

Automatically retrieved research resources are not
independently verified.

Users should independently verify websites and contract
addresses before connecting cryptocurrency wallets or
signing transactions.

### Unavailable Metadata

A token may exist without an associated CoinGecko coin
identifier or available descriptive metadata.

These conditions are represented through an explicit
metadata availability response.

Unavailable descriptive metadata is distinguished from
invalid requests, nonexistent tokens, and external
provider failures.

A valid token without descriptive metadata does not
require the application to fabricate token information
or research resources.

Unavailable descriptive metadata does not prevent users
from accessing independently available market intelligence
or managing research projects and tasks.

### Metadata Request Validation

The metadata endpoint validates network identifiers and
token addresses before requesting external provider data.

Network identifiers must satisfy the supported input
format and length requirements.

Recognized Ethereum Virtual Machine networks require
contract addresses consisting of the `0x` prefix followed
by 40 hexadecimal characters.

Other networks use general token address format and
length validation.

These checks validate request input rather than establish
that the requested token exists.

External provider responses determine token existence
and metadata availability.

### Metadata Error Handling

| Status Code | Usage |
| --- | --- |
| 200 | Metadata retrieved or explicitly unavailable |
| 400 | Invalid network or token address |
| 401 | Missing or invalid authentication |
| 404 | Requested token not found |
| 429 | External provider rate limit |
| 500 | Unexpected server failure |
| 502 | External provider failure or invalid response |
| 503 | Provider configuration or request capacity issue |
| 504 | External provider request timeout |

Metadata retrieval is separate from core project and
task management operations.

Metadata errors do not require deletion or modification
of the associated research project.

### Metadata Caching

Descriptive token metadata is cached for 24 hours.

Descriptive information generally changes less frequently
than financial market data and therefore uses a longer
cache duration.

Metadata retrieval uses the existing CoinGecko request
management infrastructure, including:

- In-memory response caching
- Request spacing
- Request timeouts
- Bounded pending requests
- Concurrent request deduplication

Frontend refresh requests remain subject to backend
caching and external provider limits.

### Frontend Metadata Integration

The Token Overview and Research Resources components
share metadata retrieval through a common frontend hook.

Shared metadata retrieval centralizes:

- Metadata requests
- Loading states
- Error states
- Availability states
- Refresh behavior

This approach avoids unnecessary independent metadata
requests from each research component.

Token Overview and Research Resources are displayed
within independently collapsible research panels.

The metadata integration does not require additional
database collections or modifications to existing
database relationships.

## External API Integrations

### CoinGecko On-chain API

Base URL:

https://api.coingecko.com/api/v3/onchain

Authentication:

```http
x-cg-demo-api-key: <apiKey>
```

The API key is retrieved from the backend environment
configuration.

External endpoints:

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | /search/pools | Token discovery |
| GET | /networks/:network/tokens/:address | Token information |
| GET | /networks/:network/tokens/:address/pools | Liquidity pool information |

The integration uses CoinGecko's authenticated On-chain API,
powered by GeckoTerminal.

### CoinGecko Coin Metadata API

Base URL:

https://api.coingecko.com/api/v3

Authentication:

```http
x-cg-demo-api-key: <apiKey>
```

External endpoint:

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | /coins/:id | Descriptive token metadata and research resources |

The coin metadata API uses the existing backend-managed
CoinGecko Demo API key.

The CoinGecko coin identifier is resolved using token
information retrieved through the On-chain API.

The token metadata service extracts descriptive token
information and normalizes available research resources.

Descriptive metadata uses a longer cache duration than
financial market data.

### DefiLlama API

Base URL:

https://api.llama.fi

The endpoints used by the application do not require
an API key.

External endpoints:

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | /protocols | Protocol identification |
| GET | /tvl/:slug | Protocol-wide total value locked |

### Request Management

| Configuration | CoinGecko | DefiLlama |
| --- | --- | --- |
| Market data cache duration | 60 seconds | 5 minutes |
| Token metadata cache duration | 24 hours | Not applicable |
| Maximum cache entries | 100 | 100 |
| Request timeout | 10 seconds | 10 seconds |
| Maximum pending unique requests | 5 | 5 |
| Minimum request spacing | 6.5 seconds | Not explicitly throttled |

Both services implement independent in-memory caching,
concurrent request deduplication, bounded pending requests,
and request timeouts.

CoinGecko requests are additionally serialized and spaced
to reduce the frequency of external requests.

Market data and descriptive metadata use different cache
durations based on their expected update frequency.

Manual frontend refresh requests remain subject to
backend caching and external provider limits.

## HTTP Status Codes

| Status Code | Meaning | Usage |
| --- | --- | --- |
| 200 | OK | Successful retrieval, login, or update |
| 201 | Created | Successful resource creation |
| 204 | No Content | Successful deletion |
| 400 | Bad Request | Invalid request data or identifiers |
| 401 | Unauthorized | Missing or invalid authentication |
| 404 | Not Found | Resource does not exist or is inaccessible |
| 409 | Conflict | Duplicate email address |
| 429 | Too Many Requests | External provider rate limit |
| 500 | Internal Server Error | Unexpected server failure |
| 502 | Bad Gateway | External provider failure or invalid response |
| 503 | Service Unavailable | Provider configuration or request capacity issue |
| 504 | Gateway Timeout | External provider request timeout |

DefiLlama failures are handled within the DefiLlama service
and do not necessarily result in an unsuccessful application
API response.

Missing descriptive token metadata may be represented
through a successful metadata availability response.

## Error Response Format

Error responses use a consistent JSON structure.

Illustrative response:

```json
{
    "message": "Resource not found"
}
```

The specific message depends on the failed operation.

Internal server errors and other server-side failures
are returned using a generic message.

```json
{
    "message": "Internal server error"
}
```

Detailed internal error information is retained in backend
logs rather than exposed to clients.

Error responses must not expose sensitive application
information, database credentials, external API keys,
or stack traces.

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
- Token search query length
- Network identifier format and length
- Token address format and length
- EVM contract address format for recognized networks in metadata requests

Network identifiers are restricted to supported input
characters and a maximum length of 50 characters.

Token addresses are restricted to supported input
characters and a maximum length of 128 characters.

General network and token address validation accepts
alphanumeric characters, underscores, and hyphens.

The metadata endpoint additionally applies EVM contract
address validation for recognized EVM networks.

These checks validate the input format rather than
establishing that a network or token actually exists.

External provider responses determine whether the requested
network and token data are available.

External research resource URLs are separately validated
during metadata normalization.

Client-side validation improves usability but does not
replace backend validation.

## Authorization Strategy

### Project Authorization

Project queries are restricted using both the requested
project identifier and the authenticated user's identifier.

Users cannot access, update, or delete projects belonging
to other users.

### Task Authorization

Before performing a task operation, the backend verifies:

1. The requested project exists
2. The authenticated user owns the project
3. The requested task belongs to the specified project,
   when applicable

Task authorization is determined through project ownership.

Resources that do not exist or are not accessible to the
authenticated user return a 404 response.

### Token Endpoint Authorization

Token discovery, market intelligence, and metadata
endpoints require a valid authenticated user.

These endpoints retrieve external financial information
and descriptive token metadata and do not require
ownership of a particular research project.

Authentication middleware is applied to all routes within
the token router.

External provider API credentials are managed exclusively
by the backend and are not exposed to frontend clients.

## Logout

Logout is handled by the frontend.

The frontend removes the stored JWT and clears the
authentication state before redirecting the user to
the login page.

Removing a JWT from the client does not invalidate an
already-issued token.

Tokens remain valid until expiration unless another
mechanism invalidates them.

Server-side token revocation is not currently implemented.

## API Design Principles

- Resource-oriented endpoint naming
- Consistent HTTP methods
- Appropriate HTTP status codes
- Consistent JSON responses
- Stateless authentication
- Backend-enforced authorization
- Server-side request validation
- Secure error handling
- Separation of concerns
- External provider abstraction
- Independent market data failure handling
- Independent token metadata retrieval
- External research resource normalization
- External resource URL validation
- Backend-managed external API credentials
- Reusable external API request management

## Testing and Verification

The application API was tested throughout development
using manual endpoint testing, frontend integration
testing, and production verification.

Testing included:

- User registration and login
- Authentication enforcement
- Project CRUD operations
- Task CRUD operations
- Ownership-based authorization
- Invalid request handling
- Token discovery
- Market intelligence retrieval
- External provider failure handling
- Protocol TVL retrieval
- Market Cap / TVL calculation
- Production deployment of core and market intelligence functionality

### Token Metadata Verification

The token metadata endpoint was tested locally following
implementation.

Local verification included:

- Authenticated Aave metadata retrieval
- Authenticated Chainlink metadata retrieval
- Authenticated Uniswap metadata retrieval
- Research resource retrieval
- Missing descriptive metadata handling
- Invalid token address handling
- Nonexistent token handling
- Unauthenticated request rejection

Frontend integration testing included:

- Token Overview presentation
- Research Resources presentation
- Shared metadata retrieval
- Metadata refresh controls
- Unavailable metadata states
- Collapsible research panels
- Research resource count presentation
- Responsive layouts
- Light and dark mode presentation

Whitepaper retrieval remains dependent on provider
metadata availability.

Final production verification of the token metadata
integration remains pending.

Additional testing details are available in:

- [Backend Testing](backend-testing.md)
- [Frontend Testing](frontend-testing.md)
- [Integration Testing](integration-testing.md)
- [CoinGecko API Migration](coingecko-migration.md)
- [Expanded Market Intelligence](defillama-integration.md)
- [Token Metadata Integration](token-metadata-integration.md)

## Known Limitations

- External API availability depends on provider services
- Financial data may be cached or delayed
- Manual refresh does not guarantee uncached provider data
- Protocol associations are not available for every token
- Descriptive metadata is not available for every token
- Research resource availability depends on provider metadata
- Whitepaper retrieval depends on available provider data
- External URL validation does not guarantee destination authenticity or safety
- Automatically retrieved research resources are not independently verified
- Manual research resource management is not implemented
- In-memory caches are not shared across backend instances
- External API usage quotas are not explicitly enforced
- Server-side JWT revocation is not implemented
- Project and task deletion is not transactional
- Testing is primarily manual
- The application has not undergone a comprehensive independent security audit

## Implementation Status

The documented API supports the implemented DeFi Sentinel
application, including core MERN functionality, expanded
market intelligence, descriptive token metadata, and
research resource discovery.

The original public GeckoTerminal integration was replaced
by authenticated CoinGecko On-chain API access.

DefiLlama integration subsequently expanded the financial
metrics available within the research workspace.

Core application functionality and expanded market
intelligence were successfully verified in production
on December 9, 2026.

Automatic token metadata retrieval and research resource
discovery were subsequently implemented and locally tested.

The token metadata integration preserves the existing
database architecture and authenticated REST API design.

Final production verification of the token metadata
enhancements remains pending.

Manual research resource management and Web3 wallet
authentication remain future development opportunities.

## References

- [Express.js Documentation](https://expressjs.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [JSON Web Token Introduction](https://jwt.io/introduction)
- [CoinGecko API Documentation](https://docs.coingecko.com/)
- [DefiLlama API Documentation](https://api-docs.defillama.com/)
- [Application Architecture](architecture.md)
- [Database Design](database-design.md)
- [Token Metadata Integration](token-metadata-integration.md)