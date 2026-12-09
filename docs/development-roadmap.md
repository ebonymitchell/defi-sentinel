# DeFi Sentinel — Development Roadmap

## Development Strategy

Development follows an incremental approach, prioritizing core application requirements before introducing additional functionality.

Each development milestone includes implementation, testing, documentation where appropriate, and version control.

## Phase 1 — Project Initialization

- [x] Create GitHub repository
- [x] Create initial README
- [x] Obtain instructor approval
- [x] Initialize Node.js backend
- [x] Install backend dependencies
- [x] Initialize React frontend with Vite
- [x] Install frontend dependencies
- [x] Configure environment files and gitignore

## Phase 2 — Planning and Design

- [x] Document project scope
- [x] Document application requirements
- [x] Establish development roadmap
- [x] Design application architecture
- [x] Design database schemas and relationships
- [x] Document REST API endpoints
- [x] Document visual design references
- [x] Create UI wireframes
- [x] Create desktop and mobile UI mockups
- [x] Document application design system

## Phase 3 — Backend Development

- [x] Initialize Express server
- [x] Configure environment variables
- [x] Establish MongoDB Atlas connection
- [x] Configure CORS
- [x] Implement centralized error handling
- [x] Implement User model
- [x] Implement Project model
- [x] Implement Task model
- [x] Implement user registration
- [x] Implement user login and JWT generation
- [x] Implement authentication middleware
- [x] Implement project creation and retrieval
- [x] Implement project updates and deletion
- [x] Implement task creation and retrieval
- [x] Implement task updates and deletion
- [x] Verify ownership-based authorization
- [x] Test backend endpoints

## Phase 4 — Frontend Development

- [x] Configure application routing
- [x] Configure Axios API client
- [x] Implement authentication context
- [x] Implement theme context
- [x] Implement light and dark mode
- [x] Implement theme preference persistence
- [x] Establish application design system and global styles
- [x] Build registration page
- [x] Build login page
- [x] Implement protected routes and logout
- [x] Build application navigation
- [x] Build research dashboard
- [x] Implement project creation
- [x] Build project details page
- [x] Implement project editing and deletion
- [x] Implement task creation
- [x] Implement task editing and deletion
- [x] Implement task status management
- [x] Implement loading, error, and empty states
- [x] Implement responsive styling
- [x] Test frontend functionality

## Phase 5 — Deployment and Testing

- [x] Verify core application requirements
- [x] Test authentication and authorization
- [x] Test data validation
- [x] Test responsive design
- [x] Test light and dark mode functionality
- [x] Verify accessibility and color contrast
- [x] Run frontend lint and build checks
- [x] Review dependency vulnerabilities
- [x] Deploy backend to Render
- [x] Deploy frontend to Render
- [x] Configure production environment variables
- [x] Verify production functionality

## Phase 6 — Additional Functionality

Complete only after core application requirements are satisfied.

### Initial GeckoTerminal Integration

- [x] Review GeckoTerminal API documentation
- [x] Document GeckoTerminal integration design
- [x] Implement GeckoTerminal API service
- [x] Implement backend token search endpoint
- [x] Implement token market data retrieval
- [x] Implement frontend token search
- [x] Display token market data
- [x] Handle external API errors
- [x] Test API integration
- [x] Verify production functionality

### Production API Migration

- [x] Investigate production API rate-limiting errors
- [x] Evaluate authenticated CoinGecko API access
- [x] Obtain CoinGecko Demo API key
- [x] Configure secure API environment variables
- [x] Migrate GeckoTerminal service to CoinGecko
- [x] Verify existing backend endpoint compatibility
- [x] Update frontend data source attribution
- [x] Deploy authenticated API integration
- [x] Resolve production API authentication issues
- [x] Verify production market intelligence functionality
- [x] Document API migration and production verification

### Expanded Market Intelligence

- [x] Verify CoinGecko valuation metrics
- [x] Evaluate DefiLlama API endpoints
- [x] Verify parent protocol relationships
- [x] Implement DefiLlama API service
- [x] Implement protocol identification
- [x] Implement independent response caching
- [x] Implement external provider failure handling
- [x] Display market capitalization
- [x] Display fully diluted valuation
- [x] Display protocol TVL
- [x] Calculate Market Cap / TVL ratio
- [x] Update market intelligence attribution
- [x] Verify responsive metric layouts
- [x] Complete local integration testing
- [x] Document expanded market intelligence
- [x] Verify expanded production functionality

## Phase 7 — Stretch Goals

Stretch goals are optional and are not required for core capstone completion.

Required documentation, presentation preparation, demonstration rehearsal, and submission readiness take precedence over stretch goal implementation.

### SG-01 — Token Information and Research Resources

Status: Implemented. Final documentation and production verification pending.

#### API Research and Planning

- [x] Review CoinGecko coin metadata API documentation
- [x] Verify CoinGecko Demo API endpoint availability
- [x] Verify available research resource and community link fields
- [x] Document token metadata integration design

#### Backend Integration

- [x] Implement token metadata retrieval using CoinGecko coin identifiers
- [x] Implement research resource and community link normalization
- [x] Implement external URL validation and duplicate removal
- [x] Implement caching and external API request management
- [x] Implement metadata failure isolation
- [x] Verify authenticated backend metadata retrieval
- [x] Handle missing CoinGecko identifiers
- [x] Handle unavailable descriptive token metadata
- [x] Validate token network and contract address parameters
- [x] Improve backend inline code documentation

#### Frontend Integration

- [x] Implement shared token metadata retrieval hook
- [x] Implement independent Token Overview component
- [x] Implement independent Research Resources component
- [x] Display token logos, names, and symbols
- [x] Display CoinGecko coin identifiers
- [x] Display descriptive token information
- [x] Display token categories
- [x] Implement expandable token category lists
- [x] Display available project website links
- [x] Implement conditional whitepaper link display
- [x] Display available protocol documentation links
- [x] Display available blog and announcement links
- [x] Display available blockchain explorer links
- [x] Display available source code repository links
- [x] Display available governance links
- [x] Display available X / Twitter links
- [x] Display available Discord links
- [x] Display available Telegram links
- [x] Display available Reddit links
- [x] Display available community forum links
- [x] Support additional community platforms
- [x] Prioritize blockchain explorers by selected network
- [x] Normalize resource display labels
- [x] Implement expandable resource categories
- [x] Display available research resource counts
- [x] Implement secure external link behavior
- [x] Implement metadata source attribution
- [x] Implement loading, error, and unavailable states
- [x] Implement manual metadata refresh
- [x] Integrate token information into the project details page
- [x] Verify responsive layouts and light and dark mode support

#### Research Workspace Interface Refinement

- [x] Implement reusable collapsible section component
- [x] Implement accessible expansion controls
- [x] Preserve mounted content during section collapse
- [x] Integrate collapsible Token Overview panel
- [x] Integrate collapsible Market Intelligence panel
- [x] Integrate collapsible Research Resources panel
- [x] Align token identity information with refresh controls
- [x] Preserve token logo identity card styling
- [x] Display resource counts within section headers
- [x] Reduce unnecessary vertical spacing
- [x] Implement responsive toolbar layouts
- [x] Verify section expansion and collapse behavior
- [x] Verify refresh control functionality
- [x] Verify light and dark mode presentation
- [x] Verify mobile layouts
- [x] Complete final visual regression checks

#### Testing and Deployment

- [x] Verify research resource and community link retrieval
- [x] Verify missing metadata and unsupported token handling
- [x] Verify authenticated metadata endpoint behavior
- [x] Verify invalid token address handling
- [x] Verify nonexistent token handling
- [x] Verify existing market intelligence functionality
- [ ] Complete final external URL validation and security verification
- [ ] Complete final metadata failure isolation verification
- [ ] Complete final authentication and authorization regression testing
- [ ] Complete final project and task management regression testing
- [ ] Verify whitepaper retrieval when provider data is available
- [ ] Run final frontend lint and build checks
- [ ] Document token information and research resources integration
- [ ] Deploy token information and research resources functionality
- [ ] Verify production functionality

#### Resource Availability and Limitations

Research resource availability depends on the metadata supplied by CoinGecko.

Resource categories are displayed only when valid links are available. Whitepapers, documentation, governance resources, and community links may not be supplied for every token.

Whitepaper display is implemented, but successful retrieval remains dependent on provider metadata.

External resource URLs are validated for supported protocols and structure. URL validation does not independently establish the authenticity or safety of a destination.

Users should independently verify websites and contract addresses before connecting a wallet or signing a transaction.

Automatic token metadata retrieval retains the existing three-schema database architecture.

### SG-02 — Manual Research Resource Management

Status: Deferred to future development.

Manual research resource management was evaluated as an optional enhancement but was not included in the capstone implementation.

- [ ] Evaluate optional Project schema resource fields
- [ ] Implement backend manual resource URL validation
- [ ] Implement manual resource creation and updates
- [ ] Implement manual resource removal
- [ ] Implement manual resource overrides
- [ ] Implement frontend manual resource management
- [ ] Verify resource persistence and ownership-based authorization
- [ ] Test manual resource management
- [ ] Update application documentation
- [ ] Verify production functionality

### SG-03 — Web3 Wallet Authentication

Status: Deferred to future development.

Wallet authentication requires additional implementation and security testing and was not included in the capstone implementation.

- [ ] Research Sign-In with Ethereum
- [ ] Implement wallet connection
- [ ] Implement wallet ownership verification
- [ ] Integrate wallet authentication
- [ ] Test wallet authentication and security

### Stretch Goal Priorities

1. Automatic token information, research resources, and community link discovery
2. Optional manual research resource management
3. Web3 wallet authentication

Automatic token information and research resource discovery were selected for implementation because they directly support the application's research workflow.

Manual resource management may introduce optional fields within the existing Project schema if persistence is implemented in a future release.

Stretch goal implementation must not compromise existing application functionality, security, deployment stability, or submission readiness.

Unsupported resource types may be deferred when the external provider does not supply the necessary metadata.

Incomplete stretch goals are retained as future development opportunities.

## Phase 8 — Final Documentation and Release

- [x] Finalize initial project README
- [x] Document local setup instructions
- [x] Finalize core API documentation
- [x] Finalize core technical decisions
- [x] Verify wireframes and diagrams are included
- [x] Finalize development references
- [x] Include production deployment URLs
- [x] Verify minimum 30 meaningful commits
- [ ] Update README with token metadata and research resources
- [ ] Update API documentation with token metadata endpoint
- [ ] Finalize token metadata integration documentation
- [ ] Document final integration testing results
- [ ] Verify final production deployment
- [ ] Verify final submission requirements

### Final Documentation Verification

Final documentation verification must ensure consistency between the implemented application, documented requirements, architecture, database design, REST API contracts, testing results, and production deployment.

Supporting documentation includes:

- [Project README](../README.md)
- [Project Scope](project-scope.md)
- [Application Requirements](requirements.md)
- [Application Architecture](architecture.md)
- [Database Design](database-design.md)
- [REST API Documentation](api-design.md)
- [Design System](design-system.md)
- [Design References](design-references/README.md)
- [Wireframes](wireframes/README.md)
- [UI Mockups](mockups/README.md)
- [Backend Testing](backend-testing.md)
- [Frontend Testing](frontend-testing.md)
- [Integration Testing](integration-testing.md)
- [Deployment](deployment.md)
- [GeckoTerminal Integration](geckoterminal-integration.md)
- [CoinGecko API Migration](coingecko-migration.md)
- [Expanded Market Intelligence](defillama-integration.md)

Documentation must distinguish implemented functionality from proposed functionality.

Previously recorded testing results must retain their original testing context.

Any stretch goal implemented before submission must be tested and documented before being marked complete.

## Version Control Strategy

- Maintain a minimum of 30 meaningful commits
- Use concise, descriptive commit messages
- Test functionality before committing
- Update the development roadmap as milestones are completed
- Push completed milestones to GitHub
- Exclude sensitive credentials and generated files

## Development Workflow

1. Plan
2. Implement
3. Test
4. Document
5. Update development roadmap
6. Commit
7. Push

## Priority

Core requirements take precedence over additional functionality and stretch goals.

Required documentation, presentation preparation, and demonstration rehearsal must be completed before pursuing remaining stretch goals.

Sufficient time must be reserved for final verification and project submission.

The roadmap may be adjusted based on development progress, technical constraints, and available time.

The capstone implementation scope is now frozen. Remaining development activities are limited to documentation, final verification, deployment, and submission readiness.