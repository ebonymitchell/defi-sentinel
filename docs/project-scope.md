# DeFi Sentinel — Project Scope

## Project Overview

DeFi Sentinel is a full-stack MERN application designed to help users organize and manage decentralized finance (DeFi) token research projects and tasks.

The application builds upon the core functionality of Pro-Tasker while introducing DeFi-specific functionality through token discovery, market intelligence, and protocol-level financial data.

## Project Objective

Build a secure, responsive research management application that satisfies the core requirements of the Pro-Tasker capstone while aligning with blockchain and decentralized finance research.

Development prioritizes core application functionality before introducing additional features.

## Project Approval

- **Status:** Approved
- **Approval Date:** December 3, 2026
- **Approved By:** Jade Del Rosario-Bell

The approved project will maintain the three core schemas (User, Project, and Task) and the required functionality of Pro-Tasker.

Additional features, including GeckoTerminal API integration and Web3 wallet authentication, will be pursued after the core requirements have been satisfied.

## Target Users

- DeFi researchers
- Cryptocurrency investors
- Blockchain enthusiasts
- Individuals conducting token due diligence

## Core Requirements (MVP)

### User Management

- User registration
- User login and logout
- Secure password hashing with bcrypt
- JWT authentication
- Protected routes
- Ownership-based authorization

### Research Project Management

- Create research projects
- View research projects
- View individual project details
- Update research projects
- Delete research projects
- Associate basic token information with research projects
- Restrict project access to authorized users

### Research Task Management

- Create tasks within research projects
- View project tasks
- Update task titles and descriptions
- Update task status
- Delete tasks
- Track research progress
- Restrict task access to authorized users

### User Interface

- Registration page
- Login page
- Research dashboard
- Research project listing page
- Project details page
- Project creation and editing forms
- Task creation and editing forms
- Responsive navigation
- Loading, error, and empty states
- Responsive design across desktop, tablet, and mobile devices

### Application Deployment

- Deploy the backend as a Render Web Service
- Deploy the frontend as a Render Static Site
- Host the database on MongoDB Atlas
- Configure production environment variables
- Verify frontend and backend communication
- Test application functionality in production

## Database Design

The application maintains three primary Mongoose schemas.

### User

Stores user account information and hashed authentication credentials.

Responsibilities:

- User identification
- Account information
- Secure password storage
- Authentication

### Project

Stores research project information, ownership, and basic token information.

Responsibilities:

- Project identification
- Project name and description
- Project ownership
- Associated token information

### Task

Stores individual research tasks associated with a project.

Responsibilities:

- Task identification
- Task title and description
- Task status
- Associated research project

### Schema Relationships

- A User can own multiple Projects
- A Project belongs to one User
- A Project can contain multiple Tasks
- A Task belongs to one Project

Additional financial data is retrieved from external APIs rather than maintained as separate database schemas.

The application retains the three originally approved database schemas.

## Additional Functionality

### Theme Management

The application supports light and dark mode through a shared theme management system.

Implemented functionality includes:

- Application-wide theme switching
- Persistent theme preferences
- Initial theme selection based on system preferences
- Consistent application functionality across themes
- Responsive layouts across both themes
- Semantic colors for application states

### Original GeckoTerminal Integration

After completing the core application requirements, DeFi Sentinel implemented token discovery and market data retrieval using the public GeckoTerminal API.

The original integration provided:

- Token search
- Token prices
- 24-hour price changes
- Liquidity pool data
- 24-hour pool trading volume
- External API error handling

The integration allowed users to associate digital assets with research projects and retrieve financial information directly within their research workspace.

### CoinGecko API Migration

Production rate-limiting issues prompted a migration from the public GeckoTerminal API to the authenticated CoinGecko On-chain API, powered by GeckoTerminal.

The migration preserved the existing application API contracts and frontend functionality.

Request management and security measures include:

- Secure server-side API authentication
- Response caching
- Concurrent request deduplication
- Request throttling
- Request timeouts
- Bounded pending requests
- Controlled external API error handling

The migration was successfully verified in production.

### Expanded Market Intelligence

Following successful production verification, the application expanded its financial research capabilities through additional CoinGecko metrics and DefiLlama integration.

The implemented market intelligence functionality provides eight financial metrics when available:

| Metric | Description |
| --- | --- |
| Token Price | Current reported token price in USD |
| 24-Hour Price Change | Reported percentage change in token price |
| Market Capitalization | Reported circulating market capitalization |
| Fully Diluted Valuation (FDV) | Reported valuation based on fully diluted token supply |
| Protocol TVL | Total value locked within the associated protocol |
| Pool Liquidity | Reported reserves within the selected liquidity pool |
| 24-Hour Pool Volume | Trading volume within the selected liquidity pool |
| Market Cap / TVL | Market capitalization divided by protocol TVL |

Additional functionality includes:

- Token discovery by name, symbol, or contract address
- Automatic population of associated token information
- Manual token information entry
- Protocol identification using CoinGecko identifiers
- Parent protocol identification where appropriate
- Independent external provider caching
- Graceful handling of unavailable financial data
- Financial data source attribution
- Market data retrieval timestamps
- Market data refresh controls
- Responsive financial metric layouts
- Light and dark mode support

CoinGecko provides token and liquidity pool information.

DefiLlama provides protocol-level total value locked when a valid protocol association and TVL result are available.

The Market Cap / TVL ratio is calculated by the backend when valid market capitalization and positive protocol TVL values are available.

Unavailable financial values are not represented as zero.

External market data failures do not prevent users from managing their research projects and tasks.

### Financial Data Limitations

DeFi Sentinel is a research management and market intelligence application.

Financial information is subject to external provider availability, caching, rate limits, and reporting methodologies.

Protocol TVL represents protocol-level financial information, while pool liquidity and trading volume describe a selected liquidity pool.

Protocol associations and financial metrics may not be available for every digital asset.

The application does not provide automated investment recommendations or financial risk assessments.

### Integration Documentation

- [Original GeckoTerminal Integration](geckoterminal-integration.md)
- [CoinGecko API Migration](coingecko-migration.md)
- [Expanded Market Intelligence](defillama-integration.md)

## Stretch Goals

Stretch goals may be implemented after core application requirements, required documentation, and presentation preparation have been completed.

Stretch goals are optional and are not required for successful capstone completion.

### SG-01: Whitepaper and Protocol Documentation

DeFi Sentinel may provide direct access to whitepapers and protocol documentation within the research workspace.

This functionality would support fundamental token research by allowing users to access primary research resources associated with a digital asset.

Potential functionality includes:

- Retrieve whitepaper URLs through CoinGecko when available
- Retrieve protocol documentation links when available
- Retrieve official project website links when available
- Support manual whitepaper URL entry
- Support manual protocol documentation URL entry
- Allow users to update or override retrieved research resource URLs
- Validate external resource URLs
- Display research resource links within project details
- Open external research resources in a separate browser tab
- Handle unavailable research resources gracefully

The application would attempt to identify research resources using the associated CoinGecko coin identifier.

Automatic resource discovery is subject to external API availability, supported response fields, and provider usage limits.

Not every digital asset maintains a traditional whitepaper. Some protocols provide technical documentation, developer documentation, or other primary research resources instead.

The application would distinguish between whitepapers, protocol documentation, and official project websites when the resource type is known.

Manually supplied links would not be represented as verified official resources.

External links would be restricted to valid HTTP or HTTPS URLs and opened using appropriate browser security protections.

External resource retrieval failures must not prevent users from managing their research projects and tasks or accessing available market intelligence.

If persistent manual resource links are implemented, they would be stored as optional fields within the existing Project schema.

This functionality would not require an additional database schema.

The application would link to external research resources rather than download, host, or automatically analyze their contents.

### SG-02: Web3 Wallet Authentication

If time permits, the application may incorporate Web3 wallet authentication using Sign-In with Ethereum (SIWE).

This functionality would supplement, rather than replace, the required authentication system.

Potential functionality includes:

- Web3 wallet connection
- Wallet ownership verification
- Signed authentication messages
- Server-generated authentication nonces
- Signature replay protection
- Integration with the existing authentication system
- JWT generation following successful wallet authentication

Wallet authentication would not require blockchain transaction execution, smart contract deployment, or cryptocurrency payments.

Wallet authentication is not required for core project completion.

### Stretch Goal Priorities

Stretch goals will be evaluated in the following order:

1. Whitepaper and protocol documentation
2. Web3 wallet authentication

Whitepaper and protocol documentation integration takes precedence because it directly supports the application's primary research and due diligence objectives.

Stretch goal implementation is subject to available development time, technical feasibility, testing requirements, and the capstone submission deadline.

Required documentation, presentation preparation, and submission take precedence over stretch goal implementation.

## Out of Scope

The following features are not included in the initial project scope:

- Cryptocurrency trading
- Token swaps
- Portfolio management
- Smart contract development
- Smart contract auditing
- Automated risk assessments
- Real-time market monitoring
- AI-powered token analysis
- Automated whitepaper analysis
- Whitepaper hosting and document storage
- Blockchain transaction execution
- Collaborative research and shared projects

These features may be considered for future development beyond the capstone.

## Technology Stack

### Frontend

- React
- Vite
- React Router
- Axios
- Context API
- CSS
- Oxlint
- Lucide React
- Inter
- IBM Plex Mono

### Backend

- Node.js
- Express.js
- Mongoose
- MongoDB Atlas
- JSON Web Tokens (JWT)
- bcrypt
- dotenv
- CORS
- Nodemon

### External APIs

- CoinGecko On-chain API (powered by GeckoTerminal)
- DefiLlama API

The public GeckoTerminal API was used during initial development before migrating to authenticated CoinGecko API access.

### Deployment

- Render Web Service
- Render Static Site
- MongoDB Atlas

### Development and Version Control

- Visual Studio Code
- Git
- GitHub
- Git Bash
- Postman
- cURL
- Chrome DevTools
- Lighthouse

## Development Priorities

The following priorities established the original development strategy.

Detailed implementation milestones and completion statuses are maintained in the [Development Roadmap](development-roadmap.md).

### Phase 1 — Planning and Design

- Initialize project repository
- Initialize frontend and backend
- Document project scope
- Define application requirements
- Establish development roadmap
- Design application architecture
- Design database schemas and relationships
- Create UI wireframes
- Document REST API endpoints

### Phase 2 — Backend Development

- Configure Express server
- Establish MongoDB connection
- Implement User, Project, and Task models
- Implement user registration and authentication
- Implement authentication middleware
- Implement project CRUD operations
- Implement task CRUD operations
- Implement ownership-based authorization
- Test backend functionality

### Phase 3 — Frontend Development

- Configure client-side routing
- Implement authentication context
- Implement registration and login pages
- Implement protected routes
- Implement theme management
- Build research dashboard
- Implement project management interface
- Implement task management interface
- Integrate frontend with backend API
- Implement loading, error, and empty states
- Implement responsive styling
- Test frontend functionality

### Phase 4 — Deployment and Testing

- Deploy backend
- Deploy frontend
- Configure production environment variables
- Verify application functionality
- Test authentication and authorization
- Test responsive design
- Resolve identified issues

### Phase 5 — Additional Functionality

- Integrate public GeckoTerminal API
- Implement token search
- Display token market data
- Test external API integration
- Resolve production API rate-limiting issues
- Migrate to authenticated CoinGecko API access
- Verify production market data functionality
- Integrate DefiLlama protocol data
- Expand financial market intelligence
- Verify expanded functionality in production
- Implement whitepaper and protocol documentation integration if time permits
- Implement Web3 wallet authentication if time permits

### Phase 6 — Documentation and Presentation

- Finalize project documentation
- Complete README
- Document application setup instructions
- Document API endpoints
- Document technical decisions
- Include deployment URLs
- Prepare presentation
- Prepare live application demonstration

## Project Documentation

The repository contains documentation supporting the planning, development, testing, deployment, and presentation of the application.

Documentation includes:

- Project scope
- Functional and non-functional requirements
- User stories and acceptance criteria
- Development roadmap
- Application architecture
- Database relationship diagrams
- UI wireframes
- Desktop and mobile UI mockups
- Application design system
- REST API documentation
- Backend testing
- Frontend testing
- External API integration testing
- Production deployment
- External API migration
- Expanded market intelligence
- Technical decisions
- Development references

All wireframes, diagrams, and references used during development must be included in the repository.

Presentation preparation is completed as part of the final project milestones.

### Supporting Documentation

| Document | Purpose |
| --- | --- |
| [Project README](../README.md) | Application overview and setup instructions |
| [Application Requirements](requirements.md) | Functional and non-functional requirements |
| [Development Roadmap](development-roadmap.md) | Development milestones and progress |
| [Application Architecture](architecture.md) | Application structure and data flow |
| [Database Design](database-design.md) | Database schemas and relationships |
| [REST API Documentation](api-design.md) | Application API contracts |
| [Design System](design-system.md) | Visual design standards |
| [Design References](design-references/README.md) | Visual design inspiration |
| [Wireframes](wireframes/README.md) | Initial interface layouts |
| [UI Mockups](mockups/README.md) | Desktop and mobile visual designs |
| [Backend Testing](backend-testing.md) | Backend functionality verification |
| [Frontend Testing](frontend-testing.md) | Frontend functionality verification |
| [Integration Testing](integration-testing.md) | External API integration verification |
| [Deployment](deployment.md) | Production configuration and verification |
| [GeckoTerminal Integration](geckoterminal-integration.md) | Original market data integration |
| [CoinGecko API Migration](coingecko-migration.md) | Authenticated API migration |
| [Expanded Market Intelligence](defillama-integration.md) | Additional financial metrics and protocol data |

## Version Control

The project maintains a minimum requirement of 30 meaningful Git commits.

Commits represent incremental development progress, including:

- Project initialization
- Planning and documentation
- Application configuration
- Feature implementation
- Testing and debugging
- Deployment
- External API integration
- Production troubleshooting
- Final documentation

Commit messages are concise and descriptive.

Environment variables, sensitive credentials, installed dependencies, and generated build files are excluded from version control.

Environment variable templates are included to support local application setup without exposing actual credentials.

## Definition of Done

The core project will be considered complete when:

- All required Pro-Tasker functionality is implemented
- User, Project, and Task schemas are implemented
- Authentication and authorization are functional
- Users can manage their own research projects and tasks
- Frontend and backend communicate successfully
- The application handles loading, error, and empty states
- The application is responsive
- Frontend and backend are successfully deployed
- Core application functionality has been tested
- The repository contains at least 30 meaningful commits
- Project documentation, wireframes, and references are included
- README includes setup instructions, API documentation, and deployment URLs
- The application is ready for presentation and live demonstration

Additional functionality and stretch goals are not required for core project completion.

## Project Constraints

- Capstone submission deadline
- Available development time
- External API availability and rate limits
- External API usage quotas
- Hosting platform limitations
- Financial data availability and accuracy
- Research resource availability and accuracy
- Completion of core requirements before additional functionality

## Scope Management

Development prioritizes the approved core requirements.

Additional features are implemented only after the core application is functional and tested.

Significant changes to the project scope are documented and evaluated against the capstone requirements and available development time.

The migration from public GeckoTerminal access to authenticated CoinGecko access addressed production reliability issues without changing the core application architecture.

The addition of DefiLlama expanded the application's research capabilities without introducing additional database schemas or replacing required functionality.

Whitepaper and protocol documentation integration was added as an optional stretch goal on December 9, 2026, to further support fundamental token research and due diligence.

The addition of this stretch goal does not change the approved core requirements or the three-schema database architecture.

## Scope Implementation Status

As of December 9, 2026, the core application functionality has been implemented and verified in production.

The application maintains the approved three-schema database architecture and required Pro-Tasker functionality.

Additional market intelligence functionality has been implemented beyond the original minimum requirements.

### Implemented Functionality

| Feature | Status |
| --- | --- |
| User Registration | Implemented |
| JWT Authentication | Implemented |
| Ownership-Based Authorization | Implemented |
| Research Project Management | Implemented |
| Research Task Management | Implemented |
| Research Progress Tracking | Implemented |
| Responsive Application Design | Implemented |
| Light and Dark Mode | Implemented |
| Theme Preference Persistence | Implemented |
| Token Discovery | Implemented |
| Authenticated CoinGecko Integration | Implemented |
| DefiLlama Integration | Implemented |
| Expanded Market Intelligence | Implemented |
| External API Request Management | Implemented |
| Production Deployment | Implemented |
| Production Functionality Verification | Completed |
| Minimum Git Commit Requirement | Satisfied |

### Optional Stretch Goals

| Feature | Priority | Status |
| --- | --- | --- |
| Whitepaper and Protocol Documentation | 1 | Proposed |
| Web3 Wallet Authentication | 2 | Proposed |

### Production Deployment

Frontend:

https://defi-sentinel-frontend.onrender.com

Backend:

https://defi-sentinel-backend.onrender.com

Source repository:

https://github.com/ebonymitchell/defi-sentinel

### Remaining Deliverables

- Final documentation verification
- Presentation preparation
- Live demonstration rehearsal
- Capstone submission

### Optional Remaining Functionality

- Whitepaper and protocol documentation integration
- Web3 wallet authentication

Optional functionality will only be implemented if sufficient development and testing time remains.

Final documentation, presentation preparation, and submission remain the priority.
