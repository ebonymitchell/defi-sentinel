# DeFi Sentinel — Token Metadata Integration

## 1. Overview

This integration implements stretch goal SG-01: Token Information
and Research Resources.

The integration extends the project workspace with descriptive
token information, automatically discovered research resources,
and independently collapsible research panels.

## 2. Objectives

- Retrieve token descriptions and identifying information.
- Automatically discover external research resources.
- Reduce manual research requirements.
- Keep metadata retrieval independent of market intelligence.
- Reuse existing CoinGecko request management infrastructure.
- Preserve existing project and task functionality.
- Maintain responsive and accessible workspace layouts.

## 3. External API Provider

| Configuration | Value |
| --- | --- |
| Provider | CoinGecko |
| Authentication | CoinGecko Demo API key |
| Base URL | `https://api.coingecko.com/api/v3` |
| Endpoint | `GET /coins/{id}` |
| Response format | JSON |

The integration uses the CoinGecko coin identifier returned
by the existing On-chain API integration.

Token symbols alone are not reliable identifiers because
multiple unrelated tokens may share the same symbol.

### 3.1 Request Parameters

| Parameter | Value |
| --- | --- |
| localization | false |
| tickers | false |
| market_data | false |
| sparkline | false |

Market data is excluded because the existing Market
Intelligence component retrieves it separately.

### 3.2 Request Headers

| Header | Value |
| --- | --- |
| Accept | application/json |
| x-cg-demo-api-key | Server-side environment variable |

The existing `COINGECKO_DEMO_API_KEY` environment variable
is reused.

### 3.3 Example Request

```http
GET https://api.coingecko.com/api/v3/coins/aave?localization=false&tickers=false&market_data=false&sparkline=false
```

API credentials must remain server-side and must not be
committed to version control.

## 4. API Research and Verification

Verification date: December 9, 2026

Testing tool: Postman

| Token | Symbol | CoinGecko ID | Result |
| --- | --- | --- | --- |
| Aave | AAVE | aave | Successful |
| Chainlink | LINK | chainlink | Successful |
| Uniswap | UNI | uniswap | Successful |

The Chainlink and Uniswap responses confirmed that the
request parameters excluded localization, market data,
and exchange ticker information.

### 4.1 Verified Metadata Fields

| Information | Response field |
| --- | --- |
| Coin identifier | id |
| Token name | name |
| Token symbol | symbol |
| Description | description.en |
| Token image | image |
| Categories | categories |
| Blockchain platforms | platforms |
| Contract information | detail_platforms |
| Website | links.homepage |
| Whitepaper | links.whitepaper |
| Blockchain explorers | links.blockchain_site |
| Source code repositories | links.repos_url |
| Community forums | links.official_forum_url |
| Community channels | links.chat_url |
| Announcements | links.announcement_url |
| Governance | links.snapshot_url |
| X / Twitter | links.twitter_screen_name |
| Telegram | links.telegram_channel_identifier |
| Reddit | links.subreddit_url |
| Facebook | links.facebook_username |

### 4.2 Resource Availability

| Resource | Aave | Chainlink | Uniswap |
| --- | --- | --- | --- |
| Description | Available | Available | Available |
| Token image | Available | Available | Available |
| Categories | Available | Available | Available |
| Website | Available | Available | Available |
| Whitepaper field | Available | Available | Available |
| Protocol documentation | Not identified | Not identified | Not identified |
| Blockchain explorers | Available | Available | Available |
| GitHub | Available | Available | Available |
| X / Twitter | Available | Available | Available |
| Discord | Available | Not identified | Available |
| Telegram | Available | Available | Not identified |
| Reddit | Available | Available | Available |
| Instagram | Available | Available | Not identified |
| LinkedIn | Not identified | Available | Not identified |
| Facebook | Available | Not identified | Not identified |
| Governance | Available | Not identified | Available |
| Announcements | Not identified | Available | Available |

Availability indicates that a corresponding value was
present in the external API response.

It does not guarantee that the value contains a usable
URL, is correctly classified, or appears in the normalized
application response.

External destinations were not independently verified.

## 5. Research Findings

### 5.1 Metadata Availability

All three tested tokens returned descriptions, images,
categories, websites, whitepaper fields, blockchain
explorer links, and GitHub repositories.

Social media and governance resources varied between tokens.

Missing optional metadata must not cause the entire
metadata request to fail.

### 5.2 Inconsistent Resource Classification

CoinGecko response fields do not always accurately
describe their associated resources.

Observed examples:

- Aave returned an Instagram link in its official forum field.
- Chainlink returned a LinkedIn link in its official forum field.
- Chainlink returned an Instagram link in its chat field.
- Uniswap returned a blog URL in its whitepaper field.

These findings informed the resource normalization and
classification strategy.

### 5.3 Protocol Documentation

No dedicated protocol documentation field was identified
in the tested responses.

Documentation resources are supported when identifiable
within available provider metadata.

Manual resource management would allow researchers to
supplement missing documentation and other resources.

### 5.4 Description Formatting

Provider descriptions vary in length and may contain HTML,
encoded entities, and multiple paragraphs.

The Aave response contained an encoded nonbreaking space.
The Chainlink response contained a longer description
with multiple paragraphs.

Descriptions are normalized for plain-text rendering.

### 5.5 Multi-Chain Token Information

Tokens may have contract addresses across multiple networks.

Token-level metadata must be distinguished from
network-specific contract information.

The Uniswap response demonstrated that an explorer URL
may reference a contract address different from the address
listed for the corresponding platform.

Network-aware explorer prioritization improves relevance
but does not independently verify contract addresses.

### 5.6 Whitepaper Availability

The presence of a whitepaper field does not guarantee
that its value contains a valid whitepaper URL.

Research Resources displays only categories containing
available normalized links. The Whitepaper category may
therefore be absent for some tokens.

Whitepaper display is implemented. Dedicated end-to-end
verification of a normalized whitepaper resource remains
outstanding.

## 6. Application Architecture

Metadata retrieval operates independently of market
intelligence. Both integrations reuse the existing
CoinGecko request management service.

Token Overview and Research Resources share one frontend
metadata hook.

```mermaid
flowchart TD
    A[Project Details] --> B[Market Intelligence]
    A --> C[Token Overview]
    A --> D[Research Resources]
    A --> E[Research Tasks]

    B --> F[Market Data Hook]
    C --> G[Shared Metadata Hook]
    D --> G

    F --> H[Protected Market Data Endpoint]
    G --> I[Protected Metadata Endpoint]

    H --> J[Token Controller]
    I --> J

    J --> K[Token Metadata Service]
    J --> L[CoinGecko Request Management]
    J --> M[DefiLlama Service]

    K --> L

    L --> N[CoinGecko On-chain API]
    L --> O[CoinGecko Coin Metadata API]

    M --> P[DefiLlama API]
```

The frontend retrieves metadata exclusively through
the application backend.

### 6.1 Metadata Request Lifecycle

```mermaid
sequenceDiagram
    participant UI as Project Workspace
    participant Hook as Metadata Hook
    participant API as Express API
    participant Service as Metadata Service
    participant CG as CoinGecko Service
    participant Provider as CoinGecko API

    UI->>Hook: Network and token address
    Hook->>API: Authenticated metadata request
    API->>API: Authenticate and validate request
    API->>Service: Retrieve token metadata
    Service->>CG: Retrieve on-chain token information
    CG->>Provider: Request token data when not cached
    Provider-->>CG: Token data
    CG-->>Service: CoinGecko coin identifier

    alt Coin identifier available
        Service->>CG: Retrieve descriptive metadata
        CG->>Provider: Request coin metadata when not cached
        Provider-->>CG: Coin metadata
        CG-->>Service: Metadata response
        Service->>Service: Normalize metadata and resources
        Service-->>API: Available metadata response
    else Coin identifier unavailable
        Service-->>API: Unavailable metadata response
    end

    API-->>Hook: JSON response
    Hook-->>UI: Shared metadata state
```

Cached responses may satisfy requests without additional
external API calls.

## 7. Backend Implementation

### 7.1 File Responsibilities

| File | Responsibility |
| --- | --- |
| backend/services/geckoTerminalService.js | CoinGecko request management and metadata API access |
| backend/services/tokenMetadataService.js | Token identification, metadata retrieval, and normalization |
| backend/controllers/tokenController.js | Request validation and response handling |
| backend/routes/tokenRoutes.js | Protected metadata endpoint |

### 7.2 REST API Endpoint

```http
GET /api/tokens/:network/:tokenAddress/metadata
```

Authentication: Required

Request body: None

| Parameter | Required | Description |
| --- | --- | --- |
| network | Yes | CoinGecko network identifier |
| tokenAddress | Yes | Network-specific token address |

Example request:

```http
GET /api/tokens/eth/0x514910771af9ca656af840dff83e8264ecf986ca/metadata
```

Required header:

```http
Authorization: Bearer <token>
```

Existing token search and market intelligence endpoints
remain unchanged.

### 7.3 Endpoint Design Decision

The initial integration plan proposed accepting a
CoinGecko coin identifier directly.

The implemented endpoint accepts the token network
and contract address instead.

Reasons for this change:

- Projects already store the network and token address.
- The backend can resolve the CoinGecko identifier.
- Token symbols are not unique identifiers.
- Metadata retrieval remains independent of market intelligence.
- Existing database schemas do not require modification.
- Provider-specific identification logic remains server-side.

### 7.4 Token Identification

The metadata service retrieves on-chain token information
using the supplied network and address.

The associated CoinGecko coin identifier is extracted
and used to request descriptive metadata.

Tokens without an associated identifier return an explicit
metadata availability response.

Missing metadata does not prevent project or task management.

### 7.5 Response Structure

| Field | Description |
| --- | --- |
| available | Indicates whether metadata is available |
| reason | Availability explanation when applicable |
| coinGeckoId | Associated CoinGecko coin identifier |
| metadata | Normalized descriptive information and research resources |
| source | Metadata provider |
| retrievedAt | Backend response retrieval timestamp |

Optional metadata fields may be unavailable.

The application does not generate placeholder links
for missing provider resources.

### 7.6 Request Validation

The token controller validates:

- Required network identifier and token address.
- Supported input characters.
- Network identifier length.
- Token address length.
- Contract address format for recognized EVM networks.

Recognized EVM networks require the `0x` prefix followed
by 40 hexadecimal characters.

Other networks use general input format and length
validation.

Input validation does not establish token existence.

### 7.7 Error Handling

| Status Code | Description |
| --- | --- |
| 200 | Metadata retrieved or explicitly unavailable |
| 400 | Invalid request parameters |
| 401 | Missing or invalid authentication |
| 404 | Token not found |
| 429 | External provider rate limit |
| 500 | Unexpected internal server failure |
| 502 | External provider failure or invalid response |
| 503 | Provider configuration or request capacity issue |
| 504 | External provider request timeout |

Unavailable descriptive metadata is distinguished from
invalid requests and external provider failures.

Unexpected failures use the existing centralized error
handling infrastructure.

See [API Design](api-design.md) for additional endpoint
and validation details.

## 8. Frontend Implementation

### 8.1 Component Responsibilities

| Component | Responsibility |
| --- | --- |
| ProjectDetails | Coordinate project information, tasks, and token research |
| useTokenMetadata | Retrieve and manage shared metadata |
| TokenOverview | Display descriptive token information |
| TokenMarketData | Display financial market intelligence |
| TokenResearchResources | Display categorized research resources |
| CollapsibleSection | Provide reusable expansion and collapse behavior |

### 8.2 Shared Metadata Retrieval

Token Overview and Research Resources consume the same
metadata state through `useTokenMetadata`.

The hook manages:

- Metadata requests.
- Loading and error states.
- Metadata availability.
- Manual refresh.
- Request cancellation.
- Selected token changes.

Market Intelligence continues to use its separate
data retrieval hook.

### 8.3 Token Overview

Token Overview displays available:

- Token name and symbol.
- Token image.
- CoinGecko identifier.
- Token description.
- Expandable token categories.
- Metadata source.
- Retrieval timestamp.

The token image and identifying information appear
within a compact inner card.

A refresh control allows users to request updated
metadata through the backend.

### 8.4 Research Resources

Research Resources displays available:

- Websites and whitepapers.
- Protocol documentation.
- Blockchain explorers.
- Source code repositories.
- Governance resources.
- Announcements and blogs.
- Social media and community channels.

Resources are grouped by category. Empty categories
are omitted.

Categories containing multiple links can provide
expansion controls.

The section header displays the normalized resource
count, including when the section is collapsed.

### 8.5 Market Intelligence

The existing Market Intelligence component continues
to display eight financial metrics, liquidity pool
information, protocol information, source attribution,
and retrieval timestamps.

Its refresh control remains independent of metadata
refresh functionality.

### 8.6 Workspace Organization

The project workspace is organized as follows:

1. Project information and research progress.
2. Token Overview.
3. Market Intelligence.
4. Research Resources.
5. Research Tasks.

### 8.7 Collapsible Research Panels

The reusable `CollapsibleSection` component supports:

- Section titles and icons.
- Expansion and collapse controls.
- Optional header metadata.
- Optional identity information.
- Optional action controls.
- Independent expansion state.
- Preserved mounted content.

Token Overview, Market Intelligence, and Research
Resources are initially collapsed.

Collapsing a section hides its content without unmounting
the component, preserving local component state.

### 8.8 Accessibility

Collapsible section controls use semantic HTML buttons.

Accessibility features include:

- Keyboard-operable controls.
- Semantic section headings.
- Accessible section identification.
- `aria-expanded` attributes.
- `aria-controls` attributes.
- Unique content identifiers.
- Visible focus indicators.
- Hidden collapsed content.

These features support accessibility but do not establish
full WCAG compliance.

### 8.9 Responsive Layout

Desktop layouts position token identity information
and refresh controls within a shared toolbar.

Narrower layouts allow toolbar content to stack vertically.

Financial metric grids and resource categories adapt
to available screen width.

All research panels support light and dark themes.

### 8.10 Interface States

The metadata interface handles:

- Projects without associated tokens.
- Loading.
- Successful retrieval.
- Partial metadata availability.
- Missing CoinGecko identifiers.
- Empty resource collections.
- External provider errors.
- Manual retry.

Token Overview provides the shared metadata refresh
control for both metadata components.

## 9. Resource Normalization

Provider responses are normalized before being returned
to the frontend.

### 9.1 Resource Classification

Provider fields supply initial classification context.

Recognizable hostnames and URL paths provide additional
context when provider classifications are inconsistent.

Social media resources may be categorized according
to their actual platform.

Uncertain classifications use generic resource labels
rather than claiming a verified resource type.

### 9.2 URL Validation

Normalization addresses:

- Empty resource values.
- Malformed URLs.
- Unsupported URL protocols.
- URLs containing embedded credentials.
- Social profile identifiers.

External resource URLs must use HTTP or HTTPS.

URL validation does not establish destination
authenticity or safety.

### 9.3 Duplicate Resource Handling

Duplicate resource URLs are removed during normalization.

Resource counts reflect normalized resources rather
than raw provider response values.

### 9.4 Description Normalization

External descriptions are normalized for plain-text
presentation.

Provider-supplied descriptions are not injected into
the application as executable HTML.

### 9.5 Explorer Resources

Explorer links may reference multiple blockchain networks.

Network-aware prioritization helps surface resources
relevant to the selected token network.

Contract addresses and explorer destinations still
require independent verification.

## 10. Request Management

| Configuration | Implemented value |
| --- | --- |
| Market data cache duration | 60 seconds |
| Metadata cache duration | 24 hours |
| Maximum cache entries | 100 |
| Request timeout | 10 seconds |
| Maximum pending unique requests | 5 |
| Minimum CoinGecko request interval | 6.5 seconds |
| Request deduplication | Enabled |
| Request queue | Shared CoinGecko request queue |

Descriptive metadata changes less frequently than
financial market data, allowing a longer cache duration.

Both integrations share request scheduling because
they use the same provider credentials and API allowance.

### 10.1 Metadata Refresh

Manual refresh initiates a new request to the
application backend.

The backend may return cached provider data.

Refresh does not bypass backend caching or guarantee
newly retrieved external data.

### 10.2 Request Deduplication

Concurrent requests for identical external data reuse
the existing pending request infrastructure.

The shared frontend hook also avoids independent
metadata requests from Token Overview and Research Resources.

### 10.3 Cache Limitations

Caches are stored in backend application memory.

Cached responses are not preserved across service
restarts or shared between backend instances.

## 11. Security Considerations

### 11.1 Application Security

- External API credentials remain server-side.
- Metadata endpoints require JWT authentication.
- Network identifiers and token addresses are validated.
- External URLs are restricted to supported protocols.
- External descriptions are rendered as plain text.
- External links use browser isolation attributes.
- Token images use a restricted referrer policy.
- The backend does not request arbitrary research resource URLs.
- Existing centralized error handling is preserved.

### 11.2 Authorization

Metadata represents external information rather than
a user-owned database resource.

The metadata endpoint requires authentication but does
not require ownership of a particular research project.

Existing project and task ownership restrictions
remain unchanged.

### 11.3 Security Boundaries

DeFi Sentinel does not independently verify:

- Protocol legitimacy.
- Website ownership.
- Smart contract safety.
- Research resource authenticity.
- External resource reputation.
- Provider-supplied contract information.

Researchers should verify external destinations and
contract addresses before connecting wallets or signing
transactions.

The application has not undergone a comprehensive
independent security audit.

## 12. Database Considerations

Automatic metadata discovery does not require database
schema changes.

Metadata is retrieved on demand and cached in backend
memory.

Existing project token information initiates metadata
requests.

The User, Project, and Task collections remain unchanged.

Future manual resource management may require persistent
project-specific resource fields and corresponding
ownership validation.

## 13. Testing and Verification

Verification date: December 9, 2026

### 13.1 Backend Testing

| Test | Result |
| --- | --- |
| Aave metadata retrieval | Passed |
| Chainlink metadata retrieval | Passed |
| Uniswap metadata retrieval | Passed |
| Authenticated endpoint access | Passed |
| Unauthenticated request rejection | Passed |
| Invalid token address handling | Passed |
| Nonexistent token handling | Passed |
| Missing descriptive metadata handling | Passed |
| Research resource retrieval | Passed |

### 13.2 Backend Test Scenarios

| Scenario | Expected Result | Result |
| --- | --- | --- |
| Available metadata | 200 with available metadata and resources | Passed |
| INER token on Base | Explicit metadata unavailable response | Passed |
| Invalid token address | 400 Bad Request | Passed |
| Nonexistent token | 404 Not Found | Passed |
| Unauthenticated request | 401 Unauthorized | Passed |

The INER token was used to verify that missing descriptive
metadata does not result in fabricated token information
or research resources.

### 13.3 Frontend Integration Testing

| Test | Result |
| --- | --- |
| Token Overview rendering | Passed |
| Token image and identity | Passed |
| Expandable token categories | Passed |
| Research resource rendering | Passed |
| Categorized resource links | Passed |
| Missing metadata states | Passed |
| Metadata refresh controls | Passed |
| Shared metadata retrieval | Passed |
| Independent panel expansion and collapse | Passed |
| Resource count presentation | Passed |
| Responsive layouts | Passed |
| Light and dark themes | Passed |

### 13.4 Visual Regression Testing

- [x] Collapsed section layout
- [x] Expanded section layout
- [x] Token Overview identity card
- [x] Token identity and refresh control alignment
- [x] Market Intelligence layout
- [x] Financial metric presentation
- [x] Research Resources layout
- [x] Resource count visibility while collapsed
- [x] Resource count visibility while expanded
- [x] Responsive toolbar behavior
- [x] Light theme
- [x] Dark theme

### 13.5 Frontend Code Quality

Final checks were executed from the frontend directory:

```bash
npm run lint
npm run build
```

| Check | Result |
| --- | --- |
| Lint errors | 0 |
| Lint warnings | 2 |
| Production build | Passed |

Both lint warnings concern synchronous state updates
inside React effects.

| File | Warning |
| --- | --- |
| src/hooks/useTokenMetadata.js | react(set-state-in-effect) |
| src/hooks/useTokenMarketData.js | react(set-state-in-effect) |

The warnings remain documented technical debt.

### 13.6 Production Verification

Both Render services were successfully deployed and
verified on December 9, 2026.

| Workflow | Result |
| --- | --- |
| Authentication and session restoration | Passed |
| Project management | Passed |
| Task management | Passed |
| Token search and association | Passed |
| Token Overview | Passed |
| Market Intelligence | Passed |
| Research Resources | Passed |
| External resource navigation | Passed |
| Refresh controls | Passed |
| Independent panel expansion and collapse | Passed |
| Collapsed resource count visibility | Passed |
| Light and dark themes | Passed |
| Mobile layout | Passed |

Final application smoke testing: 19/19 passed.

The smoke tests verify deployed application workflows.
They do not constitute exhaustive backend, security,
or automated regression testing.

### 13.7 Outstanding Verification

- [ ] End-to-end whitepaper retrieval and display
- [ ] Malformed and unsupported URL edge cases
- [ ] URLs containing embedded credentials
- [ ] Duplicate resource removal edge cases
- [ ] Description normalization edge cases
- [ ] Metadata cache expiration
- [ ] Concurrent request deduplication
- [ ] Request scheduling under concurrent load
- [ ] Simulated external provider failures
- [ ] Metadata failure isolation under simulated failures

See [Integration Testing](integration-testing.md) and
[Frontend Testing](frontend-testing.md) for additional
application testing results.

## 14. Limitations

- Metadata availability depends on CoinGecko coverage.
- Some tokens lack an associated CoinGecko identifier.
- Provider resource classifications may be inaccurate.
- External links may become outdated.
- Provider contract information may contain inconsistencies.
- Whitepaper and documentation availability varies.
- Manual resource management is not implemented.
- Cached metadata may be delayed.
- Manual refresh does not guarantee uncached data.
- External API usage remains subject to provider limits.
- In-memory caches are lost during service restarts.
- External resources are not independently verified.
- Testing is primarily manual.

## 15. Implementation Status

SG-01 status: Complete

Production verification: December 9, 2026

| Milestone | Status |
| --- | --- |
| CoinGecko metadata API research | Complete |
| Backend metadata service | Complete |
| Authenticated metadata endpoint | Complete |
| Metadata and resource normalization | Complete |
| Metadata caching | Complete |
| Shared frontend metadata hook | Complete |
| Token Overview | Complete |
| Research Resources | Complete |
| Metadata refresh | Complete |
| Missing metadata handling | Complete |
| Reusable collapsible panels | Complete |
| Collapsed resource count | Complete |
| Responsive layouts | Complete |
| Local integration testing | Passed |
| Frontend lint | Passed with 2 warnings |
| Production build | Passed |
| Backend deployment | Verified |
| Frontend deployment | Verified |
| Production smoke testing | 19/19 passed |

### Deferred Enhancements

- Manual research resource creation.
- Project-specific resource persistence.
- Manual resource overrides.
- Additional research resource providers.
- Independent resource authenticity verification.
- Automated regression testing.

## 16. References

- [CoinGecko API Documentation](https://docs.coingecko.com/)
- [CoinGecko Coin Data by ID](https://docs.coingecko.com/reference/coins-id)
- [CoinGecko](https://www.coingecko.com/)
- [MDN URL API](https://developer.mozilla.org/en-US/docs/Web/API/URL)
- [MDN ARIA Expanded](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-expanded)
- [MDN ARIA Controls](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-controls)
- [OWASP Cross-Site Scripting Prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)

### Related Project Documentation

- [Project Scope](project-scope.md)
- [Requirements](requirements.md)
- [Architecture](architecture.md)
- [API Design](api-design.md)
- [CoinGecko Migration](coingecko-migration.md)
- [DefiLlama Integration](defillama-integration.md)
- [Backend Testing](backend-testing.md)
- [Frontend Testing](frontend-testing.md)
- [Integration Testing](integration-testing.md)
- [Deployment](deployment.md)
- [Development Roadmap](development-roadmap.md)