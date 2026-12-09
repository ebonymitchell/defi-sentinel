# DeFi Sentinel

A full-stack decentralized finance research and market intelligence
application built with the MERN stack.

## Project Overview

DeFi Sentinel provides a centralized workspace for researching digital
assets, evaluating financial metrics, discovering protocol resources,
and managing research projects and tasks.

The application was developed as an instructor-approved adaptation of
the Pro-Tasker capstone assignment for the Per Scholas AI-Native
Software Development program.

## Live Application

| Resource | URL |
| --- | --- |
| Frontend | https://defi-sentinel-frontend.onrender.com |
| Backend | https://defi-sentinel-backend.onrender.com |
| Repository | https://github.com/ebonymitchell/defi-sentinel |

The application is hosted on Render. Initial requests may experience
delays due to free-tier service cold starts.

## Problem Statement

Digital asset research often requires navigating multiple platforms
to retrieve financial metrics, investigate protocols, locate
documentation, and organize research findings.

DeFi Sentinel combines these activities within a single research
workspace, reducing the need to switch between platforms while
tracking research progress.

## Features

### Authentication and Authorization

- User registration and login
- Password hashing with bcrypt
- JWT-based authentication
- Protected application routes
- Persistent authenticated sessions
- Ownership-based authorization
- User logout

### Research Dashboard

- Research project overview
- Project and task counts
- Task completion statistics
- Research progress tracking
- Centralized project navigation

### Research Project Management

- Create, view, edit, and delete research projects
- Associate projects with digital assets
- Track project completion progress

### Research Task Management

- Create, view, edit, and delete research tasks
- Organize tasks by completion status
- Automatically calculate project completion percentages

Supported task statuses:

- To Do
- In Progress
- Done

### Token Discovery

- Search digital assets by name, symbol, or contract address
- Identify blockchain networks and token contract addresses
- Automatically populate project token information
- Support manual token information entry

### Token Overview

Descriptive token metadata is retrieved through the CoinGecko API.

Available information includes:

- Token name and symbol
- Token logo
- CoinGecko identifier
- Token description
- Token categories
- Data source and retrieval timestamp

Token Overview supports expandable category lists, manual refresh,
and explicit loading, error, and unavailable states.

Metadata availability depends on CoinGecko coverage.

### Market Intelligence

DeFi Sentinel integrates CoinGecko and DefiLlama to provide eight
financial metrics.

| Metric | Description | Source |
| --- | --- | --- |
| Token Price | Reported token price in USD | CoinGecko |
| 24h Price Change | Percentage price change for the selected pool when available | CoinGecko |
| Market Cap | Reported circulating market capitalization | CoinGecko |
| FDV | Fully diluted valuation | CoinGecko |
| Protocol TVL | Total value locked across supported protocol networks | DefiLlama |
| Pool Liquidity | Liquidity of the selected trading pool | CoinGecko |
| 24h Pool Volume | Trading volume of the selected pool | CoinGecko |
| Market Cap / TVL | Market capitalization divided by protocol TVL | Calculated |

Market Intelligence also provides protocol identification, liquidity
pool information, manual refresh, source attribution, and retrieval
timestamps.

Protocol TVL and pool liquidity represent different financial
measurements. Protocol TVL is not restricted to the selected token
network, while pool liquidity and volume represent the selected pool.

### Research Resources

Automatically discovered research resources may include:

- Project websites
- Whitepapers
- Protocol documentation
- Blogs and announcements
- Blockchain explorers
- Source code repositories
- Governance resources
- Social media and community channels

Provider responses are normalized, categorized, validated, and
deduplicated before being displayed.

Resource categories appear only when corresponding normalized links
are available.

External resources are not independently verified.

### Research Workspace

The project workspace combines research progress, token information,
financial metrics, research resources, and task management.

Three independently collapsible panels organize token research:

- Token Overview
- Market Intelligence
- Research Resources

The panels are initially collapsed to reduce unnecessary scrolling.

Component state is preserved during collapse, and available research
resource counts remain visible in the section header.

### User Interface

- Responsive desktop, tablet, and mobile layouts
- Light and dark themes
- Persistent theme preferences
- Reusable interface components
- Loading, error, and empty states
- Confirmation dialogs
- Accessible form and expansion controls
- Consistent application design system

## Technology Stack

| Category | Technologies |
| --- | --- |
| Frontend | React, JavaScript, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JSON Web Tokens, bcrypt |
| HTTP Client | Axios |
| Routing | React Router |
| Styling | CSS, CSS custom properties |
| Icons | Lucide React |
| Typography | Inter, IBM Plex Mono |
| Market Data | CoinGecko On-chain API |
| Token Metadata | CoinGecko API |
| Protocol Data | DefiLlama API |
| Code Quality | Oxlint |
| Deployment | Render |
| Version Control | Git, GitHub |

## Application Architecture

DeFi Sentinel follows a three-tier architecture consisting of a
React presentation layer, an Express application layer, and a
MongoDB data layer.

External financial data and token metadata are retrieved through
dedicated backend services.

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Express REST API]
    C --> D[Authentication Middleware]
    D --> E[Controllers]
    E --> F[Mongoose Models]
    F --> G[(MongoDB Atlas)]
    E --> H[CoinGecko Service]
    E --> I[DefiLlama Service]
    E --> L[Token Metadata Service]
    L --> H
    H --> J[CoinGecko On-chain API]
    H --> M[CoinGecko Coin Metadata API]
    I --> K[DefiLlama API]
```

The frontend communicates with the application backend rather than
directly accessing external data providers.

This keeps external API credentials, request management, data
normalization, authentication, and authorization within the backend.

See [Application Architecture](docs/architecture.md) for additional
details.

## Database Design

The application uses three primary MongoDB collections:

| Collection | Purpose |
| --- | --- |
| User | Account information and hashed passwords |
| Project | Research projects, ownership, and associated token information |
| Task | Research tasks, project references, and completion statuses |

### Entity Relationships

```mermaid
erDiagram
    USER ||--o{ PROJECT : owns
    PROJECT ||--o{ TASK : contains

    USER {
        ObjectId _id PK
        string name
        string email
        string password
        date createdAt
        date updatedAt
    }

    PROJECT {
        ObjectId _id PK
        ObjectId owner FK
        string name
        string description
        string tokenSymbol
        string tokenAddress
        string network
        date createdAt
        date updatedAt
    }

    TASK {
        ObjectId _id PK
        ObjectId project FK
        string title
        string description
        string status
        date createdAt
        date updatedAt
    }
```

A user may own multiple research projects, and each project may
contain multiple research tasks.

Backend authorization enforces resource ownership.

External market data and token metadata are retrieved on demand
and cached in application memory rather than stored in additional
database collections.

See [Database Design](docs/database-design.md) for additional details.

## Repository Structure

```text
defi-sentinel/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── .env.example
│   ├── index.js
│   ├── package.json
│   └── package-lock.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── auth/
│   │   │   ├── layout/
│   │   │   ├── projects/
│   │   │   ├── routes/
│   │   │   ├── tasks/
│   │   │   ├── tokens/
│   │   │   └── ui/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
├── docs/
│   ├── design-references/
│   ├── mockups/
│   ├── wireframes/
│   ├── api-design.md
│   ├── architecture.md
│   ├── backend-testing.md
│   ├── coingecko-migration.md
│   ├── database-design.md
│   ├── defillama-integration.md
│   ├── deployment.md
│   ├── design-system.md
│   ├── development-roadmap.md
│   ├── frontend-testing.md
│   ├── geckoterminal-integration.md
│   ├── integration-testing.md
│   ├── project-scope.md
│   ├── requirements.md
│   └── token-metadata-integration.md
├── .gitignore
└── README.md
```

## Local Installation and Setup

### Prerequisites

- Git
- Node.js 24 LTS
- npm
- MongoDB Atlas account or compatible MongoDB instance
- CoinGecko Demo API key

Local development was verified using Node.js v24.21.0.

### 1. Clone the Repository

```bash
git clone https://github.com/ebonymitchell/defi-sentinel.git

cd defi-sentinel
```

### 2. Install Backend Dependencies

```bash
cd backend

npm ci
```

### 3. Configure Backend Environment Variables

Create a local environment file.

```bash
cp .env.example .env
```

Configure `backend/.env`.

```env
PORT=3001
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
FRONTEND_URL=http://localhost:5173
COINGECKO_DEMO_API_KEY=your_coingecko_demo_api_key
```

| Variable | Purpose |
| --- | --- |
| PORT | Express server port |
| MONGODB_URI | MongoDB database connection |
| JWT_SECRET | JWT signing and verification secret |
| FRONTEND_URL | Allowed frontend origin for CORS |
| COINGECKO_DEMO_API_KEY | Authenticated CoinGecko API access |

Configure the MongoDB connection string to use the `defi-sentinel`
database and ensure the database user has the required permissions.

Generate a secure JWT secret using Node.js.

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Obtain a CoinGecko Demo API key from the CoinGecko developer platform.

DefiLlama does not require an API key for the endpoints used by
this application.

Never commit actual environment files, database credentials,
JWT secrets, or API keys to version control.

### 4. Start the Backend

```bash
npm run dev
```

Backend URL:

http://localhost:3001

Verify server connectivity.

```bash
curl http://localhost:3001
```

Expected response:

```json
{
    "message": "DeFi Sentinel API is running"
}
```

### 5. Install Frontend Dependencies

Open a separate terminal from the project root.

```bash
cd frontend

npm ci
```

### 6. Configure Frontend Environment Variables

```bash
cp .env.example .env
```

Configure `frontend/.env`.

```env
VITE_API_URL=http://localhost:3001/api
```

### 7. Start the Frontend

```bash
npm run dev
```

Frontend URL:

http://localhost:5173

Keep both development servers running while using the application.

## Using DeFi Sentinel

1. Register an account or log in.
2. Create a research project.
3. Search for a digital asset or manually enter token information.
4. Open the research project.
5. Expand Token Overview to review descriptive information.
6. Expand Market Intelligence to review financial metrics.
7. Expand Research Resources to access available research materials.
8. Create research tasks.
9. Update task statuses as research progresses.
10. Monitor project completion.

Projects without associated digital assets retain project and
task management functionality.

## REST API Endpoints

Local API base URL:

```text
http://localhost:3001/api
```

Production API base URL:

```text
https://defi-sentinel-backend.onrender.com/api
```

### Authentication

| Method | Endpoint | Authentication | Description |
| --- | --- | --- | --- |
| POST | /auth/register | No | Register a user |
| POST | /auth/login | No | Authenticate a user |
| GET | /auth/me | Yes | Retrieve authenticated user |

### Research Projects

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /projects | Retrieve user projects |
| POST | /projects | Create a project |
| GET | /projects/:projectId | Retrieve a project |
| PATCH | /projects/:projectId | Update a project |
| DELETE | /projects/:projectId | Delete a project and its tasks |

All project endpoints require authentication.

### Research Tasks

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /projects/:projectId/tasks | Retrieve project tasks |
| POST | /projects/:projectId/tasks | Create a task |
| GET | /projects/:projectId/tasks/:taskId | Retrieve a task |
| PATCH | /projects/:projectId/tasks/:taskId | Update a task |
| DELETE | /projects/:projectId/tasks/:taskId | Delete a task |

All task endpoints require authentication and project ownership.

### Token Discovery and Intelligence

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /tokens/search?query=:query | Search digital assets |
| GET | /tokens/:network/:tokenAddress | Retrieve market intelligence |
| GET | /tokens/:network/:tokenAddress/metadata | Retrieve token metadata and research resources |

All token endpoints require authentication.

Protected endpoints require an Authorization header.

```http
Authorization: Bearer <JWT>
```

See [REST API Documentation](docs/api-design.md) for request
parameters, response structures, validation, and error handling.

## Authentication and Security

Application-level security controls include:

- Password hashing with bcrypt
- JWT signature and expiration verification
- Authentication middleware
- Ownership-based authorization
- Protected frontend routes
- Request and input validation
- Network and contract address validation
- Restricted project and task update fields
- Environment-based credential management
- Configured CORS policies
- Centralized error handling
- Generic internal server error responses
- External resource URL validation
- Restricted external resource URL protocols
- External link security attributes
- Backend-managed external API requests

Backend authorization enforces access restrictions independently
of frontend route protection.

External research resources are restricted to supported HTTP
and HTTPS URLs. URL validation does not establish destination
authenticity, reputation, or safety.

Users should independently verify external resources and contract
addresses before connecting wallets or signing transactions.

The application has not undergone a comprehensive independent
security audit.

## External API Integrations

### CoinGecko On-chain API

Provides token discovery, token valuation, liquidity pool information,
and trading activity through authenticated API access.

The integration uses backend-managed request throttling, caching,
timeouts, and concurrent request deduplication.

### CoinGecko Token Metadata

Provides descriptive token information and external research resources.

The backend resolves the CoinGecko coin identifier associated with
the selected network and contract address before retrieving metadata.

Provider responses are normalized into an application-specific
structure.

Token Overview and Research Resources share a frontend metadata
hook to avoid independent requests for identical information.

Missing metadata does not prevent project or task management.

### DefiLlama

Provides protocol-wide total value locked.

CoinGecko identifiers, parent protocol identification, and explicit
protocol mappings are used to associate digital assets with
DefiLlama protocols.

The backend calculates the Market Cap / TVL ratio.

When DefiLlama data is unavailable, the application is designed
to preserve available CoinGecko market data.

### Request Management

| Configuration | CoinGecko | DefiLlama |
| --- | --- | --- |
| Market data cache duration | 60 seconds | 5 minutes |
| Token metadata cache duration | 24 hours | Not applicable |
| Maximum cache entries | 100 | 100 |
| Request timeout | 10 seconds | 10 seconds |
| Maximum pending unique requests | 5 | 5 |
| Request spacing | 6.5 seconds | Not explicitly throttled |

Both integrations use in-memory response caches.

Manual refresh requests remain subject to backend caching and
external provider request management.

Additional integration documentation:

- [GeckoTerminal Integration](docs/geckoterminal-integration.md)
- [CoinGecko Migration](docs/coingecko-migration.md)
- [DefiLlama Integration](docs/defillama-integration.md)
- [Token Metadata Integration](docs/token-metadata-integration.md)

## Technical Challenges and Solutions

### Production Database Connectivity

Initial production registration failed because the MongoDB
connection string did not explicitly identify the application
database.

Correcting the connection string to reference `defi-sentinel`
resolved the issue without expanding database user permissions.

### External API Rate Limiting

The original public GeckoTerminal integration encountered repeated
HTTP 429 responses in production.

The application was migrated to authenticated CoinGecko On-chain
API access. Request throttling, caching, concurrent request
deduplication, and bounded pending requests were implemented
to reduce unnecessary external requests.

### Protocol Identification

DefiLlama protocol versions do not consistently include CoinGecko
identifiers.

Retrieving TVL from an individual protocol version could
underrepresent protocol-wide TVL.

Parent protocol identification and explicit protocol mappings
were introduced to improve protocol-wide TVL retrieval.

### External Provider Failures

External market data availability should not prevent users from
managing research projects and tasks.

Market intelligence and descriptive metadata retrieval operate
independently of core project management functionality.

### Token Metadata Identification

Token contract addresses identify digital assets within specific
networks, while CoinGecko descriptive metadata requires a
CoinGecko coin identifier.

The backend resolves the associated identifier before requesting
metadata. Tokens without an identifier return an explicit
metadata availability response.

### Research Resource Normalization

External metadata may contain duplicate links, missing values,
inconsistent classifications, and unsupported URL protocols.

A dedicated metadata service normalizes descriptive information,
categorizes resources, validates URLs, and removes duplicates.

### Shared Metadata Retrieval

Token Overview and Research Resources depend on the same
descriptive metadata.

A shared frontend hook manages retrieval, loading states,
error states, and refresh behavior for both components.

### Workspace Information Density

Adding descriptive metadata and research resources increased
the amount of information displayed within the project workspace.

A reusable collapsible section component allows users to expand
individual research panels while preserving component state.

## Testing and Verification

Testing was conducted throughout development using Postman,
Chrome DevTools, Lighthouse, manual application testing,
linting, and production builds.

### Functional Testing

Testing covered:

- Authentication and session restoration
- Ownership-based authorization
- Project and task CRUD operations
- Research progress calculations
- Data persistence
- Token discovery
- Market intelligence
- Token metadata retrieval
- Research resource discovery
- Missing data and error states
- Refresh controls
- Collapsible research panels
- Responsive layouts
- Light and dark themes

### Frontend Code Quality

Run the following commands from the frontend directory.

```bash
npm run lint

npm run build
```

Final verification date: December 9, 2026

| Check | Result |
| --- | --- |
| Lint errors | 0 |
| Lint warnings | 2 |
| Production build | Passed |

The remaining lint warnings concern synchronous state updates
inside React effects in `useTokenMetadata.js` and
`useTokenMarketData.js`.

These warnings are documented technical debt.

To preview the production build locally:

```bash
npm run preview
```

### Performance and Accessibility

Lighthouse audits were conducted against local production builds
on December 8, 2026.

| Category | Login | Project Details |
| --- | ---: | ---: |
| Performance | 100 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 63 |

The Project Details SEO score reflects intentional crawler
restrictions for authenticated workspace routes.

These results represent the tested development stage and
are not a guarantee of current production Lighthouse scores.

The application targets WCAG 2.2 AA accessibility guidelines.
Full compliance has not been established.

### Production Verification

Final production verification was completed on December 9, 2026.

| Verification | Result |
| --- | --- |
| Backend deployment | Passed |
| Frontend deployment | Passed |
| Authentication | Passed |
| Project and task management | Passed |
| Token discovery | Passed |
| Market intelligence | Passed |
| Token metadata | Passed |
| Research resources | Passed |
| Collapsible research panels | Passed |
| Responsive layout | Passed |
| Theme switching | Passed |
| Production smoke tests | 19/19 passed |

Testing was primarily manual. Comprehensive automated regression
testing and targeted security testing remain future work.

### Testing Documentation

- [Backend Testing](docs/backend-testing.md)
- [Frontend Testing](docs/frontend-testing.md)
- [Integration Testing](docs/integration-testing.md)
- [DefiLlama Integration](docs/defillama-integration.md)
- [Token Metadata Integration](docs/token-metadata-integration.md)

## Deployment

DeFi Sentinel is deployed using Render and MongoDB Atlas.

### Backend

| Configuration | Value |
| --- | --- |
| Service type | Render Web Service |
| Root directory | backend |
| Build command | npm ci |
| Start command | npm start |

Backend environment variables are configured through the Render
service dashboard.

The CoinGecko Demo API key remains exclusively within the
backend environment configuration.

### Frontend

| Configuration | Value |
| --- | --- |
| Service type | Render Static Site |
| Root directory | frontend |
| Build command | npm ci && npm run build |
| Publish directory | dist |

The frontend uses the production backend API URL through the
`VITE_API_URL` environment variable.

A single-page application rewrite directs application routes
to `index.html`.

### Database

MongoDB Atlas provides persistent application data storage.

Both Render services were successfully deployed and verified
on December 9, 2026.

See [Deployment Documentation](docs/deployment.md) for additional
configuration and troubleshooting details.

## Design Philosophy

DeFi Sentinel combines institutional financial dashboard design
with tactical minimalism.

The interface prioritizes information hierarchy, readability,
consistent spacing, and efficient navigation.

The design system uses a neutral color palette with lime-green
accents, Inter typography, and IBM Plex Mono for financial
values and technical information.

Both light and dark themes follow the same design system.

### Desktop Interface

![Desktop Dark Mode Mockup](docs/mockups/desktop-dark.svg)

![Desktop Light Mode Mockup](docs/mockups/desktop-light.svg)

### Mobile Interface

| Dark Mode | Light Mode |
| --- | --- |
| ![Mobile Dark Mode Mockup](docs/mockups/mobile-dark.svg) | ![Mobile Light Mode Mockup](docs/mockups/mobile-light.svg) |

These mockups represent the original design planning stage.
The implemented interface includes subsequent functionality
and layout enhancements.

### Design Documentation

- [Visual Design References](docs/design-references/README.md)
- [Wireframes](docs/wireframes/README.md)
- [Desktop Wireframe](docs/wireframes/desktop.svg)
- [Mobile Wireframe](docs/wireframes/mobile.svg)
- [Application Mockups](docs/mockups/README.md)
- [Design System](docs/design-system.md)

## Project Documentation

| Document | Description |
| --- | --- |
| [Project Scope](docs/project-scope.md) | Project objectives and boundaries |
| [Application Requirements](docs/requirements.md) | Functional and nonfunctional requirements |
| [Development Roadmap](docs/development-roadmap.md) | Development milestones |
| [Application Architecture](docs/architecture.md) | System architecture |
| [Database Design](docs/database-design.md) | Data models and relationships |
| [REST API Documentation](docs/api-design.md) | Application endpoints |
| [Design References](docs/design-references/README.md) | Visual research |
| [Wireframes](docs/wireframes/README.md) | Interface planning |
| [Application Mockups](docs/mockups/README.md) | Desktop and mobile design concepts |
| [Design System](docs/design-system.md) | Interface design standards |
| [Backend Testing](docs/backend-testing.md) | Backend verification |
| [Frontend Testing](docs/frontend-testing.md) | Frontend verification |
| [Integration Testing](docs/integration-testing.md) | Application and API integration testing |
| [Deployment](docs/deployment.md) | Production configuration |
| [GeckoTerminal Integration](docs/geckoterminal-integration.md) | Initial market data integration |
| [CoinGecko Migration](docs/coingecko-migration.md) | Authenticated API migration |
| [DefiLlama Integration](docs/defillama-integration.md) | Financial metrics and protocol TVL |
| [Token Metadata Integration](docs/token-metadata-integration.md) | Token metadata and research resources |

## Version Control

Development followed an incremental Git workflow with descriptive
commits covering implementation, testing, documentation, and
deployment.

The repository exceeded the capstone requirement of 30 meaningful
commits, with 62 commits recorded during final repository
verification on December 9, 2026.

Sensitive credentials, environment files, and generated
dependency directories are excluded from version control.

## Known Limitations

- External data depends on provider availability.
- Financial metrics may be cached or delayed.
- Manual refresh does not guarantee uncached provider data.
- Protocol associations are unavailable for some digital assets.
- TVL methodologies vary between protocol categories.
- Pool liquidity and volume do not represent aggregate token activity.
- Descriptive metadata is unavailable for some digital assets.
- Research resource availability depends on provider metadata.
- Dedicated end-to-end whitepaper display verification remains outstanding.
- External resources are not independently verified.
- Manual research resource management is not implemented.
- Free-tier hosting may introduce cold-start delays.
- In-memory caches are lost during backend restarts.
- JWT sessions do not include server-side token revocation.
- Two non-blocking frontend lint warnings remain.
- Testing is primarily manual.
- A comprehensive independent security audit has not been performed.

DeFi Sentinel is a research organization and market intelligence
application. It does not execute trades, custody digital assets,
or provide investment recommendations.

## Future Enhancements

- Project-specific research resource management
- Manual research resource creation and overrides
- Additional research resource providers
- Research resource authenticity and reputation verification
- Sign-In with Ethereum wallet authentication
- Historical financial data visualization
- Token and protocol watchlists
- Configurable research templates
- Market intelligence alerts
- Automated regression testing
- Enhanced application security controls
- AI-assisted research workflows
- Smart contract security research tools
- Expanded digital asset and real-world asset research

## References

- [React Documentation](https://react.dev/)
- [Node.js Documentation](https://nodejs.org/docs/latest/api/)
- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://www.mongodb.com/docs/)
- [Mongoose Documentation](https://mongoosejs.com/docs/)
- [Vite Documentation](https://vite.dev/)
- [Axios Documentation](https://axios-http.com/docs/intro)
- [React Router Documentation](https://reactrouter.com/)
- [CoinGecko API Documentation](https://docs.coingecko.com/)
- [GeckoTerminal](https://www.geckoterminal.com/)
- [DefiLlama](https://defillama.com/)
- [DefiLlama API Documentation](https://api-docs.defillama.com/)
- [Render Documentation](https://render.com/docs)
- [Lucide Documentation](https://lucide.dev/)
- [Fontsource](https://fontsource.org/)

## Developer

**Ebony Mitchell**

AI-Native Software Development  
Per Scholas

GitHub: https://github.com/ebonymitchell

## Project Status

**Core application complete and deployed.**

- Core MERN application: Complete
- Expanded market intelligence: Complete
- Token metadata and research resources (SG-01): Complete
- Collapsible research workspace: Complete
- Frontend production build: Passed
- Backend and frontend deployment: Verified
- Production smoke testing: 19/19 passed

Manual research resource management and Web3 wallet authentication
are deferred to future development.