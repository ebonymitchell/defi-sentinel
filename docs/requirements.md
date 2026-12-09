
# DeFi Sentinel — Application Requirements

## Functional Requirements

### FR-01: User Registration

- Users must be able to create an account
- Email addresses must be unique
- Passwords must be hashed before being stored
- Invalid registration requests must return appropriate errors

### FR-02: User Authentication

- Users must be able to log in using their credentials
- Valid credentials must result in a JWT
- Invalid credentials must return an appropriate error
- Protected endpoints must require a valid JWT
- Users must be able to log out
- Authentication state must be restored when a valid stored token is available
- Invalid or expired authentication tokens must not grant access to protected resources

### FR-03: Research Project Management

- Users must be able to create research projects
- Users must be able to view their own research projects
- Users must be able to view individual project details
- Users must be able to update their research projects
- Users must be able to delete their research projects
- Projects must support basic token information
- Users must not be able to access another user's projects
- Project ownership must be assigned to the authenticated user
- Users must be able to confirm or cancel project deletion

### FR-04: Research Task Management

- Users must be able to create tasks within a research project
- Users must be able to view tasks associated with a project
- Users must be able to update task titles and descriptions
- Users must be able to update task status
- Users must be able to delete tasks
- Tasks must belong to an existing project
- Users must not be able to access tasks belonging to another user's project
- Users must be able to confirm or cancel task deletion

### FR-05: Task Status Management

Tasks must support the following statuses:

- To Do
- In Progress
- Done

New tasks will default to To Do.

Additional requirements:

- Tasks must be organized according to their current status
- Users must be able to change task statuses
- Invalid task statuses must be rejected
- Task status changes must persist in the database
- Research progress must reflect completed tasks

### FR-06: Research Dashboard

- Users must be able to view their research projects
- Users must be able to navigate to individual projects
- Users must be able to create new research projects
- The dashboard must display an appropriate empty state when no projects exist
- The dashboard must display research activity summaries
- Project cards must display research progress
- Project details must display task summaries and completion progress
- Research progress must be calculated using completed tasks and total tasks
- Projects without tasks must display zero percent completion
- Dashboard information must reflect persisted project and task data

### FR-07: Application Navigation

- Users must be able to navigate between application pages
- Unauthenticated users must be redirected away from protected pages
- Authenticated users must be able to access their dashboard
- Navigation must support desktop and mobile devices
- Authenticated users must be redirected away from public authentication pages
- Invalid application routes must display an appropriate not-found page

### FR-08: Theme Management

- Users must be able to switch between light and dark mode
- The selected theme must apply throughout the application
- Theme preferences must persist across browser sessions
- The initial theme must respect the user's system preference
- Both themes must maintain accessible color contrast
- Application functionality must remain consistent across themes

## Non-Functional Requirements

### NFR-01: Security

- Passwords must be hashed using bcrypt
- Authentication must use JWT
- Authorization must be enforced on the backend
- Sensitive environment variables must not be committed to GitHub
- Database credentials and JWT secrets must remain server-side
- External API credentials must remain server-side
- API requests must be validated
- Production communication must use HTTPS
- Protected resources must require valid authentication
- Project ownership must be verified before granting access to project resources
- Parent project ownership must be verified before granting access to task resources
- Password hashes must not be included in public API responses
- Invalid authentication credentials must return appropriate errors
- Internal server errors must not expose sensitive implementation details
- Environment variable templates must not contain actual credentials
- Production CORS configuration must restrict browser access to the configured frontend origin

Client-side route protection supplements backend authentication and authorization.

Client-side logout removes stored authentication credentials and clears authentication state.

The current JWT implementation does not provide server-side token revocation. Previously issued tokens remain subject to their configured expiration and backend validation.

### NFR-02: Maintainability

- Backend code must follow a modular architecture
- Frontend code must use reusable React components
- Application responsibilities must be separated
- Variables and functions must use descriptive names
- Code must include meaningful comments where appropriate
- Frontend code must pass Oxlint checks
- External API integration logic must be separated from core application logic
- Shared frontend state must be managed consistently
- Reusable API service functions must centralize frontend API communication
- Shared design tokens must support consistent application styling

### NFR-03: Usability

- The application must provide intuitive navigation
- Forms must provide meaningful validation feedback
- Asynchronous operations must display appropriate loading states
- Failed operations must display meaningful error messages
- Empty collections must display appropriate empty states
- Destructive operations must require user confirmation
- Financial information must use understandable labels and formatting
- Unavailable financial information must be clearly distinguished from zero values
- External resource links must be identifiable as external links
- Core research management functionality must remain accessible when external market data is unavailable

### NFR-04: Responsiveness

- The application must support desktop, tablet, and mobile devices
- Navigation, forms, and content must adapt to different screen sizes
- Project cards and task management layouts must adapt to available screen space
- Financial metric layouts must adapt to available screen space
- Interactive controls must remain usable on mobile devices
- Both light and dark themes must support responsive layouts
- Content must avoid unintended horizontal page overflow

### NFR-05: Data Integrity

- Required fields must be validated
- User email addresses must be unique
- Projects must reference valid users
- Tasks must reference valid projects
- Deleting a project must not leave orphaned tasks
- Task statuses must conform to the supported status values
- Project and task updates must be restricted to supported fields
- User ownership must not be assignable through unauthorized project updates
- Tasks must remain associated with their original parent projects
- Research progress must be derived from actual task statuses
- External financial data must not overwrite persisted research project or task information

The current project deletion implementation removes associated tasks before deleting the parent project.

These operations are performed sequentially rather than within a MongoDB transaction.

Transactional deletion and stronger guarantees against partial failures may be considered for future development.

### NFR-06: Deployment

- The backend must be deployed as a Render Web Service
- The frontend must be deployed as a Render Static Site
- MongoDB Atlas must provide persistent database storage
- Production environment variables must be configured
- The deployed frontend must communicate with the deployed backend
- Client-side routes must remain accessible when directly visited or refreshed
- Production external API credentials must be configured securely
- Application functionality must be verified in production
- External API integration must be verified in production

### NFR-07: Version Control and Documentation

- The repository must contain at least 30 meaningful commits
- Commit messages must be concise and descriptive
- Project documentation must be maintained throughout development
- Wireframes, diagrams, and development references must be included
- The README must include setup instructions, API documentation, and deployment URLs
- Environment variable templates must support local application configuration
- Technical decisions must be documented
- Significant implementation changes must be documented
- Testing procedures and observed results must be documented
- Production deployment procedures must be documented
- External API integrations and known limitations must be documented
- Documentation must distinguish implemented functionality from proposed functionality

## User Stories and Acceptance Criteria

### US-01: Create an Account

As a new user, I want to create an account so that I can manage my research projects.

Acceptance criteria:

- Valid registration information creates an account
- Duplicate email addresses are rejected
- Invalid input produces an appropriate error
- Passwords are not stored in plaintext

### US-02: Log In

As a registered user, I want to log in so that I can access my research dashboard.

Acceptance criteria:

- Valid credentials grant access
- Invalid credentials are rejected
- Unauthenticated users cannot access protected resources
- Successful authentication provides a valid JWT
- Authentication state is restored when a valid stored token is available

### US-03: Create a Research Project

As a researcher, I want to create a project so that I can organize my token research.

Acceptance criteria:

- A project can be created with valid information
- The project is associated with the authenticated user
- The project appears on the user's dashboard
- Basic token information can be associated with the project
- Invalid project information produces appropriate validation feedback

### US-04: Manage Research Projects

As a researcher, I want to view, update, and delete my projects so that I can maintain my research.

Acceptance criteria:

- Users can view their own projects
- Project updates persist in the database
- Deleted projects are removed
- Associated tasks are removed when a project is successfully deleted
- Unauthorized project access is rejected
- Users can confirm or cancel project deletion

### US-05: Manage Research Tasks

As a researcher, I want to create and manage tasks so that I can organize my research activities.

Acceptance criteria:

- Tasks can be created within an existing project
- Tasks can be viewed, updated, and deleted
- Changes persist in the database
- Unauthorized task access is rejected
- Tasks are displayed within their associated research projects
- Users can confirm or cancel task deletion

### US-06: Track Research Progress

As a researcher, I want to update task statuses so that I can track my research progress.

Acceptance criteria:

- New tasks default to To Do
- Tasks can be moved to In Progress or Done
- Updated statuses persist in the database
- Invalid statuses are rejected
- Tasks are displayed according to their current status
- Project completion percentages reflect completed tasks
- Research progress updates after successful task changes
- Projects without tasks display zero percent completion

### US-07: Log Out

As an authenticated user, I want to log out so that I can end my session.

Acceptance criteria:

- Client-side authentication state is cleared
- Stored client-side authentication tokens are removed
- The user is redirected to the login page
- Protected pages are no longer accessible through the logged-out client

### US-08: Discover Research Tokens

As a researcher, I want to search for digital assets so that I can associate accurate token information with my research projects.

Acceptance criteria:

- Users can search using a token name, symbol, or contract address
- Search results display available token names, symbols, networks, and contract addresses
- Users can select a token from the search results
- Selecting a token populates the corresponding project token fields
- Existing project names and descriptions are preserved when selecting a token
- Users can manually enter token information
- Empty search results display an appropriate message
- Failed searches display appropriate error messages
- Token search functionality is available when creating or editing a research project

This user story supports the additional token discovery functionality.

### US-09: View Market Intelligence

As a researcher, I want to view financial metrics associated with a token so that I can conduct fundamental research within my research workspace.

Acceptance criteria:

- Available market data is displayed for the associated token
- Available token prices and 24-hour price changes are displayed
- Available market capitalization and fully diluted valuation are displayed
- Available protocol TVL is displayed
- Available liquidity pool reserves and trading volume are displayed
- The Market Cap / TVL ratio is displayed when valid values are available
- Protocol-level TVL is distinguished from liquidity pool data
- Unavailable financial values are clearly identified
- External data sources are identified
- A market data retrieval timestamp is displayed
- Users can request a market data refresh
- Financial metrics remain readable across supported screen sizes and themes

This user story supports the additional market intelligence functionality.

### US-10: Continue Research During External API Failures

As a researcher, I want to continue managing my research projects and tasks when external financial data is unavailable so that provider outages do not interrupt my research workflow.

Acceptance criteria:

- External API failures display appropriate error or unavailable states
- Users can continue viewing their research projects
- Users can continue creating, updating, and deleting research tasks
- Research progress remains available
- Users can retry market data retrieval
- Unavailable DefiLlama data does not prevent available CoinGecko market data from being displayed
- External provider failures do not modify persisted project or task information

This user story supports external API reliability and failure isolation.

## Additional Functionality

The following requirements extend the core application beyond the original Pro-Tasker functionality.

These features were optional under the approved capstone scope and have been implemented following completion of the core application.

### AF-01: Token Discovery

The application must allow users to discover digital assets and associate token information with research projects.

Requirements:

- Users can search for digital assets by token name
- Users can search for digital assets by token symbol
- Users can search for digital assets by contract address
- Search results display available token names, symbols, networks, and contract addresses
- Duplicate token results are removed
- Relevant exact matches are prioritized when available
- Users can select a token from the search results
- Token selection populates the corresponding project token fields
- Users can manually enter or modify token information
- Token search is available during project creation and editing
- Search requests are validated
- Empty results display an appropriate empty state
- Failed searches display appropriate error messages
- Token discovery endpoints require valid authentication

Token discovery was originally implemented using the public GeckoTerminal API.

The current implementation uses the authenticated CoinGecko On-chain API, powered by GeckoTerminal.

### AF-02: Token Market Intelligence

The application must display available financial information associated with the selected token.

#### Supported Financial Metrics

| Metric | Requirement |
| --- | --- |
| Token Price | Display the reported token price in USD |
| 24-Hour Price Change | Display the available percentage price change over 24 hours |
| Market Capitalization | Display the reported circulating market capitalization in USD |
| Fully Diluted Valuation | Display the reported fully diluted valuation in USD |
| Protocol TVL | Display total value locked for the associated protocol in USD |
| Pool Liquidity | Display reported reserves for the selected liquidity pool in USD |
| 24-Hour Pool Volume | Display reported 24-hour trading volume for the selected liquidity pool in USD |
| Market Cap / TVL | Display the calculated market capitalization to protocol TVL ratio |

#### Market Data Presentation

- Financial metrics must use appropriate currency, percentage, and ratio formatting
- Large financial values must use readable compact formatting where appropriate
- Small token prices must retain meaningful precision
- Positive and negative price changes must be visually distinguishable
- Missing financial values must display an unavailable state
- Missing values must not be incorrectly represented as zero
- Available protocol names must be displayed
- Available liquidity pool names must be displayed
- External market data sources must be identified
- Available provider links must be displayed
- A market data retrieval timestamp must be displayed
- Users must be able to request a market data refresh
- Financial information must remain readable in light and dark mode
- Financial metric layouts must support desktop, tablet, and mobile devices

#### Market Data Sources

CoinGecko provides token and liquidity pool information.

DefiLlama provides protocol-level total value locked when a supported protocol association and valid TVL result are available.

Financial data is retrieved from external providers rather than persisted as separate database collections.

#### Financial Data Limitations

- Financial data may be delayed or cached
- Financial data is subject to external provider availability
- Financial metrics may not be available for every digital asset
- Protocol TVL may include activity across multiple supported networks
- Liquidity pool reserves and trading volume describe the selected pool rather than the entire protocol
- Financial reporting methodologies may differ between providers
- Financial metrics do not constitute automated investment recommendations or risk assessments

### AF-03: External API Request Management

The application must manage external API requests to improve reliability and reduce unnecessary provider usage.

Requirements:

- External API requests must originate from the backend
- External API credentials must remain server-side
- Repeated requests must use cached responses when valid cached data is available
- Concurrent identical requests must be deduplicated
- External API requests must use request timeouts
- Pending external API requests must be bounded
- In-memory response caches must be bounded
- CoinGecko requests must be throttled
- External provider rate-limit responses must be handled appropriately
- External provider authentication failures must be handled appropriately
- Unexpected provider responses must be handled appropriately
- External API errors must not expose sensitive provider credentials
- External API failures must not prevent core research project and task management
- Failed DefiLlama requests must not prevent available CoinGecko market data from being displayed

#### Request Management Configuration

| Configuration | CoinGecko | DefiLlama |
| --- | --- | --- |
| Response Cache Duration | 60 seconds | 5 minutes |
| Request Timeout | 10 seconds | 10 seconds |
| Maximum Cache Entries | 100 | 100 |
| Maximum Pending Requests | 5 | 5 |
| Minimum Request Start Interval | 6.5 seconds | Not explicitly configured |
| API Authentication | Server-side Demo API key | Public API access |

The request timeout applies to the external fetch operation rather than the entire end-to-end application request.

CoinGecko requests may experience additional waiting time because of request queueing and throttling.

Cached responses are maintained in backend process memory.

Cache contents are not shared between separate backend instances and do not persist across backend restarts.

Request management reduces unnecessary external API usage but does not guarantee that provider rate limits or monthly usage quotas will never be exceeded.

### AF-04: Protocol Identification and Financial Ratios

The application must associate supported digital assets with relevant protocol-level financial information when a valid association can be established.

#### Protocol Identification

- The application must use the available CoinGecko coin identifier for protocol identification
- Explicit protocol mappings may be used for supported assets
- DefiLlama protocol metadata may be used to identify additional supported assets
- Parent protocol identifiers must be used where appropriate
- Ambiguous protocol associations must not be arbitrarily selected
- Missing protocol associations must be handled gracefully
- Unavailable protocol TVL must not be incorrectly represented as zero

The current implementation includes explicit protocol mappings for:

- Aave
- Uniswap
- Chainlink

Additional protocol associations may be resolved through matching CoinGecko identifiers in DefiLlama protocol metadata.

Automatically resolved associations depend on external provider metadata and may require additional verification.

#### Liquidity Pool Selection

- The selected liquidity pool must be associated with the requested token
- Available matching pools must be evaluated using reported liquidity reserves
- The matching pool with the highest reported reserves must be selected
- Pool-specific financial metrics must be distinguished from protocol-level financial metrics
- Unavailable pool-specific values must be handled gracefully
- The application must not incorrectly attribute a base token price change to a quote token

#### Market Cap / TVL Ratio

The Market Cap / TVL ratio is calculated using the following formula:

    Market Cap / TVL = Market Capitalization / Protocol TVL

Requirements:

- Market capitalization must be available and non-negative
- Protocol TVL must be available and greater than zero
- The calculated result must be finite
- Invalid or unavailable input values must result in an unavailable ratio
- The ratio must be displayed using an appropriate numeric format

The ratio provides a comparative research metric rather than an automated assessment of investment quality.

Differences in protocol categories, token economics, and TVL reporting methodologies may limit comparisons between assets.

## Stretch Goals

The following requirements describe proposed functionality.

Stretch goals are optional and are not required for core capstone completion.

Implementation is subject to available development time, technical feasibility, testing requirements, and the submission deadline.

### SG-01: Token Information and Research Resources

The application may provide access to token metadata, research resources, technical documentation, and community links within the research workspace.

This functionality is intended to support fundamental token research and protocol due diligence.

#### SG-01.1: Token Metadata Retrieval

- Retrieve available token metadata using the associated CoinGecko coin identifier
- Evaluate supported CoinGecko coin metadata endpoints
- Retrieve available research resource links
- Retrieve available community and social links
- Normalize external metadata into a consistent application response
- Reuse existing server-side API authentication where supported
- Apply response caching and request deduplication
- Respect external provider rate limits and usage quotas
- Handle missing or unsupported token identifiers gracefully
- Handle unavailable metadata gracefully

Where supported, research resources and community links should be retrieved through a single additional coin metadata request.

The exact external API endpoint and available response fields must be verified before implementation.

#### SG-01.2: Research Resource Links

The application may display the following resources when available:

| Resource | Description |
| --- | --- |
| Official Website | The project's primary website |
| Whitepaper | Documentation describing the project's technical or economic foundations |
| Protocol Documentation | Technical and functional documentation |
| Blockchain Explorer | Relevant blockchain explorer or token contract links |
| Source Code Repository | Publicly available project source code repositories |

Requirements:

- Display available research resources associated with the selected token
- Identify each resource using an appropriate label
- Distinguish whitepapers from general protocol documentation
- Support multiple blockchain explorer links when appropriate
- Support available source code repository links
- Omit empty or invalid resource URLs
- Prevent duplicate resource links
- Avoid representing unavailable resources as valid links

Not every digital asset maintains a traditional whitepaper.

The application must not fabricate a whitepaper URL or substitute an unrelated resource.

#### SG-01.3: Community and Social Links

The application may display the following community resources when available:

| Resource | Description |
| --- | --- |
| X / Twitter | Project announcements and public communications |
| Discord | Community discussions and support channels |
| Telegram | Community groups and announcement channels |
| Reddit | Project-related community discussions |
| Community Forums | Governance proposals and community discussions |

Requirements:

- Display available community links associated with the selected token
- Identify community platforms using appropriate labels or icons
- Omit empty or invalid community URLs
- Prevent duplicate community links
- Distinguish community resources from technical research resources
- Avoid fabricating missing social media profiles or community channels

Community integration is limited to external resource links.

The application will not retrieve social media posts, community messages, engagement statistics, or sentiment analysis as part of this stretch goal.

#### SG-01.4: Research Workspace Presentation

- Display available token information within the project details page
- Organize research resources into clearly identified categories
- Organize community and social links into clearly identified categories
- Use appropriate labels and icons
- Identify the external metadata source
- Display appropriate loading states
- Display appropriate error states
- Display an appropriate unavailable state when no resources exist
- Support light and dark mode
- Support desktop, tablet, and mobile layouts
- Maintain consistency with the established application design system
- Preserve access to existing market intelligence and research task management

#### SG-01.5: External Link Security

- Restrict external resource links to valid HTTP or HTTPS URLs
- Reject malformed URLs
- Reject unsupported or unsafe URL schemes
- Open external resources in a separate browser tab
- Apply appropriate browser security protections to external links
- Prevent newly opened external pages from accessing the originating window through the opener relationship
- Keep external API credentials on the backend
- Preserve existing authentication and authorization requirements
- Avoid representing provider-supplied links as independently verified
- Avoid representing manually supplied links as independently verified

The application will link to external resources rather than download, host, or automatically analyze their contents.

External resource availability and authenticity cannot be guaranteed solely through provider metadata.

#### SG-01.6: Manual Research Resource Management

If sufficient development time remains, users may be able to manually supply or override research resource URLs.

Potential requirements:

- Users can manually enter a whitepaper URL
- Users can manually enter a protocol documentation URL
- Users can manually enter a project website URL
- Users can update manually supplied research resource URLs
- Users can remove manually supplied research resource URLs
- Users can override automatically retrieved research resource URLs
- Manually supplied URLs must pass validation
- Manual resource changes must respect project ownership
- Manual resource changes must persist when persistence is implemented
- Existing projects must remain compatible with optional resource fields

Persistent manual resource links may be stored as optional fields within the existing Project schema.

Automatic metadata retrieval and display take precedence over manual resource management.

Manual resource management is not required for the initial implementation of automatic research and community link discovery.

#### SG-01.7: Reliability and Failure Isolation

- Token metadata failures must not prevent users from accessing their research projects
- Token metadata failures must not prevent users from managing research tasks
- Token metadata failures must not prevent available market intelligence from being displayed
- Missing resource links must not cause application errors
- Unsupported tokens must display appropriate unavailable states
- External metadata requests must use appropriate request management
- Metadata retrieval must not modify persisted project or task information unless the user explicitly saves supported manual resource changes

#### SG-01.8: User Story and Acceptance Criteria

As a researcher, I want to access token whitepapers, protocol documentation, project websites, source code repositories, blockchain explorers, and community channels from my research workspace so that I can conduct fundamental research more efficiently.

Acceptance criteria for automatic resource discovery:

- Available research resources are retrieved for supported tokens
- Available community and social links are retrieved for supported tokens
- Research resources and community links are clearly categorized
- Valid external links open in a separate browser tab
- Invalid or unsafe URLs are not displayed as clickable links
- Missing resources are handled gracefully
- Duplicate resource links are not displayed
- External metadata sources are identified
- Metadata retrieval failures do not interrupt core research functionality
- Resource links remain usable across supported screen sizes and themes
- Existing authentication and authorization functionality remains intact
- The implementation retains the existing three-schema database architecture

Additional acceptance criteria if manual resource management is implemented:

- Users can enter supported research resource URLs
- Valid manual resource changes persist
- Users can update or remove manually supplied resource URLs
- Invalid manual resource URLs are rejected
- Unauthorized resource modifications are rejected
- Manual resources are distinguishable from automatically retrieved resources

### SG-02: Web3 Wallet Authentication

The application may support authentication using Sign-In with Ethereum (SIWE).

Requirements:

- Users may authenticate using a compatible Web3 wallet
- Wallet ownership must be verified through a signed message
- Authentication must protect against signature replay
- Wallet authentication must not replace the required authentication system
- Authentication nonces must be generated securely
- Authentication messages must be validated on the backend
- Authentication messages must be validated against the expected domain
- Expired authentication messages must be rejected
- Previously consumed authentication nonces must not be accepted
- Invalid signatures must be rejected
- Successful wallet authentication must integrate with the existing authentication system
- Existing ownership-based authorization must remain enforced
- Existing email and password authentication must remain available

Wallet authentication must not require users to submit private keys or wallet recovery phrases.

Wallet authentication must not require blockchain transaction execution, smart contract deployment, or cryptocurrency payments.

#### SG-02.1: User Story and Acceptance Criteria

As a researcher, I want to authenticate using a compatible Web3 wallet so that I can access my research workspace using a blockchain-based identity.

Acceptance criteria:

- Users can connect a supported Web3 wallet
- Users can sign an authentication message
- Valid signatures are verified on the backend
- Invalid signatures are rejected
- Replayed authentication messages are rejected
- Expired authentication messages are rejected
- Successful wallet authentication grants authorized application access
- Existing email and password authentication remains functional
- Existing project and task authorization remains functional

## Requirement Priorities

| Requirement Category | Priority | Status |
| --- | --- | --- |
| Functional Requirements | Required | Implemented |
| Non-Functional Requirements | Required | Implemented with documented limitations and final verification pending |
| Core User Stories and Acceptance Criteria | Required | Implemented and tested |
| Additional Functionality | Optional | Implemented |
| Token Information and Research Resources | Optional Stretch Goal | Proposed |
| Web3 Wallet Authentication | Optional Stretch Goal | Proposed |

### Core Requirements

The following requirements establish the minimum application functionality:

- FR-01 through FR-08
- NFR-01 through NFR-07
- US-01 through US-07

Core requirements must be completed and tested before additional functionality or stretch goals are implemented.

### Additional Functionality

The following requirements extend the core application:

- AF-01: Token Discovery
- AF-02: Token Market Intelligence
- AF-03: External API Request Management
- AF-04: Protocol Identification and Financial Ratios
- US-08: Discover Research Tokens
- US-09: View Market Intelligence
- US-10: Continue Research During External API Failures

These requirements support the application's decentralized finance research objectives.

Additional functionality has been implemented and verified in the deployed application.

### Stretch Goal Priorities

| Priority | Requirement | Description |
| --- | --- | --- |
| 1 | SG-01 | Automatic token metadata, research resources, and community link discovery |
| 2 | SG-01.6 | Optional manual research resource management |
| 3 | SG-02 | Web3 wallet authentication |

Automatic research resource and community link discovery takes precedence over manual resource management and Web3 wallet authentication.

Required documentation, presentation preparation, and capstone submission take precedence over all stretch goals.

## Requirements Verification

Application requirements are verified through backend testing, frontend testing, integration testing, and production deployment verification.

Supporting documentation:

| Document | Verification Purpose |
| --- | --- |
| [Backend Testing](backend-testing.md) | Authentication, authorization, validation, and CRUD operations |
| [Frontend Testing](frontend-testing.md) | Navigation, user interface, forms, responsiveness, and application behavior |
| [Integration Testing](integration-testing.md) | External API integration and research workflow verification |
| [Deployment](deployment.md) | Production configuration and application verification |
| [CoinGecko API Migration](coingecko-migration.md) | Authenticated external API access and production reliability |
| [Expanded Market Intelligence](defillama-integration.md) | Additional financial metrics and protocol-level data |
| [Development Roadmap](development-roadmap.md) | Implementation milestones and completion status |

Testing documentation records the procedures and results associated with each development phase.

Previously recorded test results represent the application state at the time those tests were performed.

New functionality must be tested before being marked complete.

## Requirements Implementation Status

As of December 9, 2026, the core application and additional market intelligence functionality have been implemented and verified in production.

The application retains the three originally approved database schemas:

- User
- Project
- Task

The current implementation includes:

- Email and password registration
- JWT authentication
- Ownership-based authorization
- Research project management
- Research task management
- Research progress tracking
- Responsive application navigation
- Persistent light and dark mode preferences
- Token discovery
- Authenticated CoinGecko API integration
- DefiLlama protocol TVL integration
- Eight financial market intelligence metrics when available
- External API request management
- External API failure handling
- Production deployment

### Proposed Functionality

The following functionality remains optional and has not been implemented:

- Automatic token metadata retrieval
- Whitepaper links
- Official project website links
- Protocol documentation links
- Blockchain explorer links
- Source code repository links
- Community and social links
- Manual research resource management
- Web3 wallet authentication

Proposed functionality must not be represented as implemented until development and verification are complete.

### Remaining Deliverables

- Final documentation verification
- Technical decision documentation verification
- Wireframe and development reference verification
- Presentation preparation
- Live application demonstration rehearsal
- Capstone submission

## Related Documentation

- [Project Scope](project-scope.md)
- [Development Roadmap](development-roadmap.md)
- [Application Architecture](architecture.md)
- [Database Design](database-design.md)
- [REST API Documentation](api-design.md)
- [Design System](design-system.md)
- [Project README](../README.md)
