# DeFi Sentinel — Development Roadmap

## Development Strategy

Development will follow an incremental approach, prioritizing core application requirements before introducing additional functionality.

Each development milestone will include implementation, testing, documentation where appropriate, and version control.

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

Complete only if development time permits.

Stretch goals are optional and are not required for core capstone completion.

Required documentation, presentation preparation, demonstration rehearsal, and submission readiness take precedence over stretch goal implementation.

### SG-01 — Token Information and Research Resources

#### API Research and Planning

- [ ] Review CoinGecko coin metadata API documentation
- [ ] Verify CoinGecko Demo API endpoint availability
- [ ] Verify available research resource and community link fields
- [ ] Document token metadata integration design

#### Backend Integration

- [ ] Implement token metadata retrieval using CoinGecko coin identifiers
- [ ] Implement research resource and community link normalization
- [ ] Implement external URL validation and duplicate removal
- [ ] Implement caching and external API request management
- [ ] Implement metadata failure isolation
- [ ] Verify authenticated backend metadata retrieval

#### Frontend Integration

- [ ] Implement token information and research resources component
- [ ] Display available official project website links
- [ ] Display available whitepaper links
- [ ] Display available protocol documentation links
- [ ] Display available blockchain explorer links
- [ ] Display available source code repository links
- [ ] Display available X / Twitter links
- [ ] Display available Discord links
- [ ] Display available Telegram links
- [ ] Display available Reddit links
- [ ] Display available community forum links
- [ ] Implement secure external link behavior
- [ ] Implement metadata source attribution
- [ ] Implement loading, error, and unavailable states
- [ ] Integrate token information into the project details page
- [ ] Verify responsive layouts and light and dark mode support

#### Testing and Deployment

- [ ] Verify research resource and community link retrieval
- [ ] Verify external URL validation and security
- [ ] Verify missing metadata and unsupported token handling
- [ ] Verify metadata failure isolation
- [ ] Verify existing authentication and authorization functionality
- [ ] Verify existing project and task management functionality
- [ ] Verify existing market intelligence functionality
- [ ] Run frontend lint and build checks
- [ ] Document token information and research resources integration
- [ ] Deploy token information and research resources functionality
- [ ] Verify production functionality

#### Optional Manual Research Resource Management

Complete only after automatic resource retrieval and display have been implemented and verified.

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

### SG-02 — Web3 Wallet Authentication

Complete only if sufficient development and security testing time remains.

- [ ] Research Sign-In with Ethereum
- [ ] Implement wallet connection
- [ ] Implement wallet ownership verification
- [ ] Integrate wallet authentication
- [ ] Test wallet authentication and security

### Stretch Goal Priorities

1. Automatic token information, research resources, and community link discovery
2. Optional manual research resource management
3. Web3 wallet authentication

Automatic token information retrieval should retain the existing three-schema database architecture.

Manual resource management may introduce optional fields within the existing Project schema if persistence is implemented.

Stretch goal implementation must not compromise existing application functionality, security, deployment stability, or submission readiness.

Unsupported resource types may be deferred when the external provider does not supply the necessary metadata.

Incomplete stretch goals may be retained as future development opportunities.

## Phase 8 — Documentation and Presentation

- [x] Finalize project README
- [x] Document local setup instructions
- [x] Finalize API documentation
- [x] Finalize technical decisions
- [x] Verify wireframes and diagrams are included
- [x] Finalize development references
- [x] Include production deployment URLs
- [x] Verify minimum 30 meaningful commits
- [ ] Prepare presentation
- [ ] Rehearse live application demonstration
- [ ] Submit capstone project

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
