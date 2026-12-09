# DeFi Sentinel — Token Metadata Integration

## 1. Overview

Token metadata integration extends DeFi Sentinel beyond quantitative market intelligence by providing descriptive token information and relevant external research resources directly within the project workspace.

This integration supports stretch goal SG-01: Token Information and Research Resources.

## 2. Objectives

- Automatically retrieve token descriptions and identifying information.
- Provide centralized access to protocol research resources.
- Discover websites, whitepapers, repositories, and community resources.
- Reduce the need for manual resource discovery.
- Maintain independent error handling for market intelligence and token metadata.
- Preserve existing project and task management functionality.

## 3. External API Provider

| Configuration | Value |
|---|---|
| Provider | CoinGecko |
| Authentication | CoinGecko Demo API key |
| Base URL | `https://api.coingecko.com/api/v3` |
| Endpoint | `GET /coins/{id}` |
| Response format | JSON |

The integration will use the CoinGecko coin identifier returned by the existing onchain token data integration.

Token identification will not rely exclusively on token symbols because multiple unrelated tokens may share the same symbol.

### 3.1 Request Parameters

| Parameter | Value |
|---|---|
| localization | false |
| tickers | false |
| market_data | false |
| sparkline | false |

These parameters reduce unnecessary response data because market intelligence is handled separately.

### 3.2 Request Headers

| Header | Value |
|---|---|
| Accept | application/json |
| x-cg-demo-api-key | Server-side environment variable |

The existing `COINGECKO_DEMO_API_KEY` environment variable will be reused.

### 3.3 Example Request

```http
GET https://api.coingecko.com/api/v3/coins/aave?localization=false&tickers=false&market_data=false&sparkline=false
```

API credentials must not be included in documentation, frontend source code, or version control.

## 4. API Research and Verification

**Verification date:** December 9, 2026

**Testing tool:** Postman

The metadata endpoint was successfully tested using three CoinGecko coin identifiers.

| Token | Symbol | CoinGecko ID | Result |
|---|---|---|---|
| Aave | AAVE | aave | Successful |
| Chainlink | LINK | chainlink | Successful |
| Uniswap | UNI | uniswap | Successful |

The Chainlink and Uniswap responses confirmed that the request parameters excluded localization, market data, and exchange ticker information.

### 4.1 Verified Metadata Fields

| Information | Response field |
|---|---|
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
|---|---|---|---|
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

Availability indicates that a corresponding value was present in the tested API response. External destinations were not independently verified.

## 5. Research Findings

### 5.1 Metadata Availability

All three tested tokens returned descriptions, images, categories, websites, whitepaper fields, blockchain explorer links, and GitHub repositories.

Social and governance resource availability varied between tokens.

The application must accommodate incomplete metadata without treating missing optional resources as integration failures.

### 5.2 Inconsistent Resource Classification

Provider response fields do not always accurately describe their associated resources.

Observed examples include:

- Aave returned an Instagram link within its official forum field.
- Chainlink returned a LinkedIn link within its official forum field.
- Chainlink returned an Instagram link within its chat field.
- Uniswap returned a blog URL within its whitepaper field.

Resource normalization must account for these inconsistencies.

Provider-supplied links must not be represented as independently verified resources.

### 5.3 Protocol Documentation

No dedicated protocol documentation field was identified in the tested responses.

Manual resource management will allow researchers to supplement automatically discovered information.

### 5.4 Description Formatting

Token descriptions vary in length and formatting.

Descriptions may contain HTML elements, encoded HTML entities, and multiple paragraphs.

The Aave response contained an encoded nonbreaking space.

The Chainlink response contained a substantially longer description with multiple paragraphs.

External descriptions must be safely normalized and rendered as plain text.

### 5.5 Multi-Chain Token Information

Tokens may have contract addresses across multiple blockchain networks.

The integration must distinguish between token-level metadata and network-specific contract information.

Provider-supplied contract addresses and explorer links should not be assumed to correspond to the currently selected network without additional matching.

The Uniswap response also demonstrated that an explorer URL may reference a contract address different from the address listed for the corresponding platform.

## 6. Proposed Architecture

Token metadata retrieval will operate separately from the existing market intelligence presentation.

Both integrations will reuse shared CoinGecko request management infrastructure.

```mermaid
flowchart TD
    A[Project Details] --> B[Market Intelligence]
    A --> C[Token Information]
    A --> D[Research Resources]
    A --> E[Research Tasks]

    B --> F[Protected Token API]
    C --> F
    D --> F

    F --> G[CoinGecko Request Management]
    G --> H[CoinGecko Onchain API]
    G --> I[CoinGecko Metadata API]

    I --> J[Metadata Normalization]
    J --> K[Token Information and Resources]
```

The metadata integration will reuse existing CoinGecko authentication, request throttling, caching infrastructure, and request deduplication.

## 7. Proposed Backend Implementation

### 7.1 File Responsibilities

| File | Planned responsibility |
|---|---|
| backend/services/geckoTerminalService.js | Extend shared CoinGecko request management |
| backend/services/tokenMetadataService.js | Retrieve and normalize token metadata |
| backend/controllers/tokenController.js | Handle metadata requests and responses |
| backend/routes/tokenRoutes.js | Expose the protected metadata endpoint |

### 7.2 Proposed REST API Endpoint

```http
GET /api/tokens/metadata/:coinId
```

Example:

```http
GET /api/tokens/metadata/chainlink
```

The endpoint will require existing JWT authentication.

Existing token search and market data endpoints will remain available.

### 7.3 Token Identification

The CoinGecko coin identifier will be obtained from the existing onchain token integration.

The application must handle tokens without a corresponding CoinGecko identifier.

Missing identifiers must not prevent researchers from accessing project details or managing research tasks.

The proposed endpoint accepts a coin identifier directly. The final implementation must determine how that identifier is resolved without unnecessarily coupling metadata availability to successful market intelligence retrieval.

## 8. Proposed Frontend Implementation

The project workspace will include two additional sections.

### 8.1 Token Information

The Token Information section will display:

- Token name and symbol.
- Token image.
- Token description.
- Token categories.
- Expandable descriptions and categories.
- Metadata source attribution.

### 8.2 Research Resources

The Research Resources section will provide access to:

- Websites.
- Whitepapers.
- Protocol documentation when available.
- Blockchain explorers.
- Source code repositories.
- Governance resources.
- Announcements and blogs.
- Social media and community channels.

Unavailable resources will be omitted rather than populated with unverified placeholder links.

### 8.3 Workspace Organization

The proposed project workspace order is:

1. Project information and progress.
2. Market Intelligence.
3. Token Information.
4. Research Resources.
5. Research Tasks.

The new sections will follow the existing DeFi Sentinel design system.

Both sections will support responsive layouts and existing light and dark themes.

### 8.4 Interface States

The metadata interface will accommodate:

- Loading.
- Successful retrieval.
- Partial metadata availability.
- Missing CoinGecko identifiers.
- Empty resource collections.
- External provider errors.
- Retry functionality.

Metadata errors must not prevent access to existing project and task management functionality.

## 9. Resource Normalization

The backend will normalize provider responses into a consistent application-specific structure.

Normalization will include:

- Removing empty resource values.
- Validating URL protocols.
- Rejecting URLs containing embedded credentials.
- Removing duplicate links.
- Identifying recognizable social media platforms.
- Classifying resources using provider fields, hostnames, and recognizable URL paths.
- Preserving generic resource labels when classification is uncertain.
- Constructing social profile URLs from validated identifiers.
- Safely normalizing external descriptions.
- Preserving meaningful paragraph formatting.

The application will not assume that every token has every resource type.

Resource classification must not be interpreted as verification of authenticity or safety.

## 10. Request Management

| Configuration | Proposed value |
|---|---|
| Metadata cache duration | 24 hours |
| Request timeout | 10 seconds |
| Minimum CoinGecko request interval | 6.5 seconds |
| Request deduplication | Enabled |
| Request queue | Shared with existing CoinGecko integration |

Metadata changes less frequently than financial market data.

A longer cache duration is intended to reduce unnecessary external API requests.

The existing market data cache duration will remain unchanged.

Cache capacity and pending request limits will remain bounded.

Both CoinGecko API integrations must share request scheduling because they use the same provider credentials and API allowance.

## 11. Security Considerations

The integration will follow existing application security practices.

- Keep external API credentials server-side.
- Require authentication for metadata endpoints.
- Validate CoinGecko coin identifiers.
- Accept only valid HTTP and HTTPS resource URLs.
- Reject URLs containing embedded credentials.
- Render external descriptions as plain text.
- Avoid injecting external HTML into the application.
- Open external resources with appropriate browser isolation.
- Avoid server-side requests to arbitrary resource URLs.
- Preserve centralized error handling.
- Prevent metadata failures from interrupting project and task management.

URL validation does not guarantee that an external destination is trustworthy.

Researchers remain responsible for evaluating external resources before interacting with them.

## 12. Database Considerations

Automatic metadata discovery will not initially require database schema changes.

Metadata will be retrieved on demand and cached in backend memory.

Manual resource management may introduce persistent project-specific resource fields during a subsequent development milestone.

Any persistent resource management implementation must preserve existing project ownership and authorization requirements.

## 13. Planned Testing

### 13.1 Backend Testing

- Verify metadata retrieval for Aave, Chainlink, and Uniswap.
- Verify authenticated endpoint access.
- Verify unauthorized request rejection.
- Verify invalid and unknown coin identifiers.
- Verify missing metadata handling.
- Verify resource classification.
- Verify URL validation.
- Verify duplicate resource removal.
- Verify description normalization.
- Verify cache behavior.
- Verify request deduplication.
- Verify shared request scheduling.
- Verify external provider failure handling.

### 13.2 Frontend Testing

- Verify token information rendering.
- Verify token image rendering.
- Verify expandable descriptions.
- Verify expandable categories.
- Verify research resource rendering.
- Verify social and community links.
- Verify missing resource handling.
- Verify loading and error states.
- Verify retry functionality.
- Verify responsive layouts.
- Verify light and dark themes.

### 13.3 Regression Testing

- Verify existing token search functionality.
- Verify existing market intelligence functionality.
- Verify existing project management functionality.
- Verify existing research task management functionality.
- Verify authentication and protected routes.
- Verify metadata failures do not interrupt existing functionality.

### 13.4 Production Verification

- Verify deployed backend metadata endpoints.
- Verify deployed frontend metadata sections.
- Verify external resource navigation.
- Verify production request management.
- Verify existing production functionality.

## 14. Limitations

- Metadata availability depends on CoinGecko coverage.
- Some onchain tokens may not have a CoinGecko coin identifier.
- Provider-supplied resource classifications may be inaccurate.
- External links may become outdated.
- Provider-supplied contract information may contain inconsistencies.
- Protocol documentation may require manual entry.
- Metadata may be delayed due to caching.
- External API usage remains subject to provider limits.
- In-memory caches are not preserved across server restarts.
- Resource discovery does not constitute independent protocol verification or security auditing.

## 15. Development References

- [CoinGecko API Documentation](https://docs.coingecko.com/)
- [CoinGecko Coin Data by ID](https://docs.coingecko.com/reference/coins-id)
- [CoinGecko](https://www.coingecko.com/)
- [MDN URL API](https://developer.mozilla.org/en-US/docs/Web/API/URL)
- [OWASP Cross-Site Scripting Prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)

### Related Project Documentation

- [Project Scope](project-scope.md)
- [Requirements](requirements.md)
- [Architecture](architecture.md)
- [API Design](api-design.md)
- [CoinGecko Migration](coingecko-migration.md)
- [DefiLlama Integration](defillama-integration.md)
- [Development Roadmap](development-roadmap.md)

## 16. Implementation Status

**Current status:** Research and integration planning complete.

### Completed

- CoinGecko metadata endpoint discovery.
- CoinGecko Demo API endpoint verification.
- Aave metadata retrieval.
- Chainlink metadata retrieval.
- Uniswap metadata retrieval.
- Research resource availability analysis.
- Metadata inconsistency identification.
- Token metadata integration planning.

### Pending

- Backend implementation.
- Frontend implementation.
- Manual resource management.
- Integration testing.
- Regression testing.
- Production verification.

The architecture and configuration described in this document represent planned implementation decisions until the corresponding development and testing milestones are completed.
