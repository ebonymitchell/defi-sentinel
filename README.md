# DeFi Sentinel

A full-stack decentralized finance research and market intelligence application built with the MERN stack.

## Project Overview

DeFi Sentinel provides a centralized workspace for organizing digital asset research, managing research tasks, discovering token information, accessing research resources, and monitoring decentralized finance market data.

The application combines project management functionality with external financial data and token metadata integrations, allowing users to conduct structured research without constantly switching between multiple platforms.

DeFi Sentinel was developed as the final capstone project for the Per Scholas AI-Native Software Development program.

The project is an instructor-approved adaptation of the Pro-Tasker capstone assignment, preserving its core technical requirements while introducing decentralized finance research functionality.

## Live Application

| Resource | URL |
| --- | --- |
| Frontend | https://defi-sentinel-frontend.onrender.com |
| Backend | https://defi-sentinel-backend.onrender.com |
| GitHub Repository | https://github.com/ebonymitchell/defi-sentinel |

The application is hosted on Render. Initial requests may experience delays due to free-tier service cold starts.

## Problem Statement

Digital asset research often requires navigating multiple platforms to retrieve financial metrics, investigate protocols, locate documentation, identify community resources, organize findings, and track research progress.

DeFi Sentinel addresses this problem by combining research project management, task organization, token information, research resource discovery, and market intelligence within a single application.

## Features

### Authentication and Authorization

- User registration
- Secure password hashing with bcrypt
- JWT-based authentication
- Protected application routes
- Persistent authenticated sessions
- Ownership-based resource authorization
- User logout

### Research Dashboard

- Research project overview
- Total project and task counts
- Task completion statistics
- Research progress tracking
- Centralized project navigation

### Research Project Management

- Create research projects
- View existing projects
- Edit project information
- Delete projects
- Associate projects with digital assets
- Track project completion progress

### Research Task Management

- Create research tasks
- Edit research tasks
- Delete research tasks
- Organize tasks by status
- Automatically calculate project completion percentages

Supported task statuses:

- To Do
- In Progress
- Done

### Token Discovery

- Search digital assets using CoinGecko
- Discover tokens by name, symbol, or contract address
- Identify token networks and contract addresses
- Automatically populate project token information
- Support manual token information entry

### Token Overview

DeFi Sentinel retrieves descriptive token metadata through the CoinGecko API using the coin identifier associated with the selected digital asset.

Available token information includes:

- Token name
- Token symbol
- Token logo
- CoinGecko identifier
- Project description
- Token categories
- Data source attribution
- Retrieval timestamp

Additional functionality includes:

- Expandable token category lists
- Manual metadata refresh
- Shared metadata retrieval between research components
- Loading, error, and unavailable states
- Graceful handling of unsupported tokens
- Independent metadata response caching

Token metadata availability depends on the information supplied by CoinGecko.

### Market Intelligence

DeFi Sentinel integrates CoinGecko and DefiLlama to provide eight financial metrics.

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

Additional market intelligence functionality includes:

- Protocol identification
- Liquidity pool identification
- Manual data refresh
- Data source attribution
- Retrieval timestamps
- Response caching
- External provider error handling
- Explicit unavailable metric states

Protocol TVL and pool liquidity represent different financial measurements. Protocol TVL is not restricted to the selected token network, while liquidity and trading volume represent the selected pool.

### Research Resources

DeFi Sentinel automatically retrieves available research resources and community links associated with the selected digital asset.

Supported resource categories include:

- Project websites
- Whitepapers
- Protocol documentation
- Blogs and announcements
- Blockchain explorers
- Source code repositories
- Governance resources
- X / Twitter
- Discord
- Telegram
- Reddit
- Community forums
- Additional community platforms

Research resource functionality includes:

- Automatic resource discovery
- Resource categorization
- External URL validation
- Duplicate URL removal
- Normalized resource labels
- Network-aware blockchain explorer prioritization
- Expandable resource categories
- Available resource counts
- External link security attributes
- Data source attribution

Resource categories are displayed conditionally based on available provider metadata.

Whitepapers, documentation, governance resources, and community links may not be available for every token.

External resource links are supplied by third-party metadata providers. Users should independently verify destination websites and contract addresses before connecting wallets or signing transactions.

### Research Workspace

The project details page integrates research management and digital asset intelligence within a unified workspace.

The following research panels can be independently expanded and collapsed:

- Token Overview
- Market Intelligence
- Research Resources

The collapsible interface reduces unnecessary vertical scrolling while preserving access to detailed research information.

Additional workspace functionality includes:

- Reusable collapsible section components
- Accessible expansion controls
- Keyboard navigation support
- Preserved component state during section collapse
- Integrated refresh controls
- Responsive token identity layouts
- Research resource counts visible in collapsed and expanded states

### User Interface

- Responsive desktop, tablet, and mobile layouts
- Light and dark themes
- Persistent theme preferences
- Reusable interface components
- Loading, error, and empty states
- Confirmation dialogs
- Accessible form controls
- Collapsible research panels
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

DeFi Sentinel follows a three-tier architecture consisting of a React presentation layer, an Express application layer, and a MongoDB data layer.

External market intelligence and token metadata providers are accessed through dedicated backend services.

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

The frontend communicates with the application backend rather than directly accessing external financial data and metadata providers.

This architecture centralizes authentication, authorization, data normalization, request management, and external API credentials.

The token metadata service normalizes descriptive information and research resources before returning application-specific responses to the frontend.

Additional details are available in the [Application Architecture](docs/architecture.md) documentation.

## Database Design

The application uses three primary MongoDB collections.

### User

Stores user account information and securely hashed passwords.

### Project

Stores research project information, ownership references, and associated digital asset information.

### Task

Stores research tasks, project references, descriptions, and completion statuses.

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

A user may own multiple research projects, and each research project may contain multiple research tasks.

Ownership-based authorization prevents users from accessing or modifying resources belonging to other users.

External financial data, descriptive token metadata, and automatically discovered research resources are retrieved through backend services and cached in application memory.

The token metadata integration does not introduce additional database collections or modify the existing database relationships.

Additional details are available in the [Database Design](docs/database-design.md) documentation.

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

Create a local environment file using the provided template.

```bash
cp .env.example .env
```

Configure the following environment variables in `backend/.env`.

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

Configure the MongoDB connection string to use the `defi-sentinel` database and ensure the database user has the required permissions.

Generate a secure JWT secret using Node.js.

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Obtain a CoinGecko Demo API key from the CoinGecko developer platform.

The CoinGecko Demo API key supports both market intelligence and descriptive token metadata retrieval.

DefiLlama does not require an API key for the endpoints used by this application.

Never commit actual environment files, database credentials, JWT secrets, or API keys to version control.

### 4. Start the Backend

```bash
npm run dev
```

The backend will be available at:

http://localhost:3001

The root endpoint can be used to verify server connectivity.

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

| Variable | Purpose |
| --- | --- |
| VITE_API_URL | Application backend API base URL |

### 7. Start the Frontend

```bash
npm run dev
```

The frontend will be available at:

http://localhost:5173

Keep both development servers running while using the application.

Register a new account to begin creating research projects.

## Using DeFi Sentinel

1. Register a user account or log in.
2. Create a research project from the dashboard.
3. Search for a digital asset or manually enter token information.
4. Open the research project.
5. Expand Token Overview to review descriptive token information.
6. Expand Market Intelligence to review financial metrics.
7. Expand Research Resources to access available external research materials.
8. Create research tasks to organize research activities.
9. Update task statuses as research progresses.
10. Monitor project completion from the research workspace or dashboard.

Projects without associated digital assets retain core project and task management functionality.

## REST API Endpoints

The local API base URL is:

```text
http://localhost:3001/api
```

The production API base URL is:

```text
https://defi-sentinel-backend.onrender.com/api
```

### Authentication

| Method | Endpoint | Authentication | Description |
| --- | --- | --- | --- |
| POST | /auth/register | No | Register a user |
| POST | /auth/login | No | Authenticate a user |
| GET | /auth/me | Yes | Retrieve the authenticated user |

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
| GET | /tokens/:network/:tokenAddress/metadata | Retrieve token information and research resources |

All token endpoints require authentication.

The metadata endpoint retrieves normalized descriptive token information and available research resources using the selected network and token contract address.

Unavailable descriptive metadata is distinguished from invalid requests and external provider failures.

Protected endpoints require an Authorization header.

```http
Authorization: Bearer <JWT>
```

Additional endpoint details are available in the [REST API Documentation](docs/api-design.md).

## Authentication and Security

DeFi Sentinel implements multiple application-level security controls.

- Password hashing with bcrypt
- JWT-based authentication
- JWT signature and expiration verification
- Authentication middleware
- Ownership-based authorization
- Protected frontend routes
- Input validation
- Token network and contract address validation
- Restricted project and task update fields
- Environment-based credential management
- Configured CORS policies
- Centralized error handling
- Generic internal server error responses
- External research resource URL validation
- Restricted external resource URL protocols
- External resource duplicate removal
- Secure external link attributes
- Backend-managed external API requests

Authentication verifies user identity, while authorization determines whether the authenticated user may access a requested resource.

Frontend route protection improves the user experience, but backend authorization remains responsible for enforcing access restrictions.

External resource URLs are restricted to supported HTTP and HTTPS protocols.

External URL validation does not independently establish the authenticity, reputation, or safety of a destination.

Users should independently verify external research resources before interacting with decentralized applications or connecting cryptocurrency wallets.

The application is a capstone project and has not undergone a comprehensive independent security audit.

## External API Integrations

### CoinGecko On-chain API

CoinGecko provides token discovery, token valuation, and liquidity pool data through its authenticated On-chain API powered by GeckoTerminal.

The integration supports:

- Token search
- Token identification
- Token price retrieval
- Market capitalization
- Fully diluted valuation
- Liquidity pool identification
- Pool liquidity
- Pool trading volume
- Price changes

The dedicated backend service manages API authentication, request throttling, caching, timeouts, and concurrent request deduplication.

### CoinGecko Token Metadata

The CoinGecko coin metadata API provides descriptive token information and available external research resources.

The token metadata integration resolves the CoinGecko coin identifier associated with a selected token before requesting descriptive metadata.

The integration supports:

- Token names and symbols
- Token images
- Project descriptions
- Token categories
- Research resource discovery
- Community link discovery
- Blockchain explorer discovery
- External resource normalization
- External URL validation
- Duplicate resource removal

The backend returns normalized application-specific metadata rather than exposing the complete external provider response.

Token metadata requests use the existing authenticated CoinGecko service and request management infrastructure.

Descriptive metadata uses a longer cache duration than financial market data because descriptive information generally changes less frequently.

The frontend shares metadata retrieval between Token Overview and Research Resources to avoid unnecessary duplicate requests.

Tokens without an associated CoinGecko identifier may not have descriptive metadata available.

Missing descriptive metadata does not prevent users from managing research projects or viewing independently available market intelligence.

### DefiLlama

DefiLlama provides protocol-wide total value locked.

CoinGecko token identifiers are used to associate digital assets with DefiLlama protocols.

Explicit protocol mappings and dynamic protocol identification support TVL retrieval where reliable associations are available.

The DefiLlama service maintains independent response caching, request timeouts, concurrent request deduplication, and error handling.

The Market Cap / TVL ratio is calculated by the application backend.

When DefiLlama data is unavailable, the application is designed to preserve available CoinGecko market data and display unavailable TVL-related metrics.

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

Manual refresh requests retrieve data through the application backend and remain subject to backend caching and external API request management.

Additional details are available in the following documentation:

- [GeckoTerminal Integration](docs/geckoterminal-integration.md)
- [CoinGecko Migration](docs/coingecko-migration.md)
- [Expanded Market Intelligence](docs/defillama-integration.md)
- [Token Metadata Integration](docs/token-metadata-integration.md)

## Technical Challenges and Solutions

### Production Database Connectivity

Initial production registration failed because the MongoDB connection string did not explicitly identify the intended application database.

The connection string was corrected to reference the `defi-sentinel` database, resolving the issue without expanding database user permissions.

### External API Rate Limiting

The original public GeckoTerminal API integration encountered repeated HTTP 429 responses in production.

The application was migrated to authenticated CoinGecko On-chain API access.

Request throttling, response caching, concurrent request deduplication, and bounded pending requests were implemented to reduce unnecessary external API requests.

Production authentication configuration was corrected and the integration was successfully verified.

### Protocol Identification

DefiLlama protocol versions do not consistently include CoinGecko identifiers.

Retrieving TVL for an individual protocol version could therefore underrepresent protocol-wide TVL.

Parent protocol identification and explicit protocol mappings were introduced to improve TVL retrieval without manually aggregating protocol versions.

### External Provider Failure Handling

External market data availability should not prevent users from managing research projects and tasks.

Market intelligence functionality was separated from core project management functionality.

Independent provider error handling allows unavailable financial metrics to be represented without unnecessarily disrupting the research workspace.

### Token Metadata Identification

Token contract addresses identify digital assets within specific blockchain networks, while descriptive CoinGecko metadata is retrieved using CoinGecko coin identifiers.

The application resolves the associated coin identifier before requesting descriptive metadata.

Tokens without an available coin identifier are handled through explicit metadata availability states.

### Research Resource Normalization

External metadata may contain missing values, duplicate links, inconsistent resource structures, and unsupported URL protocols.

A dedicated token metadata service was introduced to normalize descriptive information, categorize research resources, validate URLs, and remove duplicate links.

The frontend displays only resource categories containing available normalized links.

### Shared Metadata Retrieval

Token Overview and Research Resources depend on the same descriptive token metadata.

A shared frontend metadata hook was implemented to centralize retrieval, loading states, error states, and refresh behavior.

This approach avoids independent metadata requests from each research component.

### Research Workspace Information Density

Adding descriptive token information and research resources increased the amount of information displayed within the project workspace.

A reusable collapsible section component was introduced to allow users to independently expand Token Overview, Market Intelligence, and Research Resources.

Component content remains mounted during section collapse to preserve local component state.

Responsive toolbar layouts and compact resource categories reduce unnecessary vertical scrolling while retaining access to detailed information.

## Testing and Verification

Testing was performed throughout development using manual backend endpoint testing, frontend interaction testing, code quality checks, responsive layout testing, and production verification.

Testing covered:

- User registration and authentication
- Invalid authentication requests
- Ownership-based authorization
- Project CRUD operations
- Task CRUD operations
- Task status management
- Project progress calculations
- Project and task persistence
- External API integration
- Missing protocol associations
- Simulated external provider failures
- Market intelligence calculations
- Authenticated token metadata retrieval
- Invalid token address handling
- Nonexistent token handling
- Missing descriptive token metadata
- Research resource retrieval
- Token overview presentation
- Collapsible research panel behavior
- Research resource count presentation
- Metadata and market data refresh controls
- Light and dark themes
- Responsive layouts
- Production deployment of core and market intelligence functionality

### Frontend Code Quality

From the frontend directory:

```bash
npm run lint

npm run build
```

To preview the production build locally:

```bash
npm run preview
```

### Performance and Accessibility

Lighthouse testing was performed against local production builds during core frontend development.

The login page achieved scores of 100 in performance, accessibility, best practices, and SEO during that testing stage.

Authenticated workspace pages were intentionally excluded from search engine crawling.

These results represent the tested development stage and are not a guarantee of current production Lighthouse scores.

Collapsible research panels include semantic headings, accessible button controls, expansion state attributes, and visible keyboard focus indicators.

### Testing Documentation

- [Backend Testing](docs/backend-testing.md)
- [Frontend Testing](docs/frontend-testing.md)
- [API Integration Testing](docs/integration-testing.md)
- [Expanded Market Intelligence Testing](docs/defillama-integration.md)
- [Token Metadata Integration](docs/token-metadata-integration.md)

Testing was primarily manual. A comprehensive automated regression testing suite remains a future enhancement.

## Deployment

The application is deployed using Render and MongoDB Atlas.

### Backend

- Render Web Service
- Root directory: `backend`
- Build command: `npm ci`
- Start command: `npm start`

Backend environment variables are configured through the Render service dashboard.

The CoinGecko Demo API key remains exclusively within the backend environment configuration.

### Frontend

- Render Static Site
- Root directory: `frontend`
- Build command: `npm ci && npm run build`
- Publish directory: `dist`

The frontend uses the production backend API URL through the `VITE_API_URL` environment variable.

A single-page application rewrite directs application routes to `index.html`.

### Database

MongoDB Atlas provides persistent application data storage.

Production deployment and expanded market intelligence functionality were successfully verified on December 9, 2026.

Token metadata and research resource functionality have been implemented and locally tested. Final production verification of these enhancements remains pending.

Additional details are available in the [Deployment Documentation](docs/deployment.md).

## Design Philosophy

DeFi Sentinel combines institutional financial dashboard design with tactical minimalism.

The interface prioritizes information hierarchy, readability, consistent spacing, restrained visual styling, and efficient navigation.

The application uses a neutral color palette with lime-green accents, Inter typography, and IBM Plex Mono for financial values and technical information.

Both light and dark themes follow the same design system.

The research workspace uses progressive disclosure through independently collapsible research panels, allowing users to focus on relevant information without overwhelming the interface.

### Desktop Interface

![Desktop Dark Mode Mockup](docs/mockups/desktop-dark.svg)

![Desktop Light Mode Mockup](docs/mockups/desktop-light.svg)

### Mobile Interface

| Dark Mode | Light Mode |
| --- | --- |
| ![Mobile Dark Mode Mockup](docs/mockups/mobile-dark.svg) | ![Mobile Light Mode Mockup](docs/mockups/mobile-light.svg) |

These mockups represent the application design planning stage. The implemented interface includes subsequent functionality enhancements.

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
| [Development Roadmap](docs/development-roadmap.md) | Development milestones and progress |
| [Application Architecture](docs/architecture.md) | System architecture and application layers |
| [Database Design](docs/database-design.md) | Data models and relationships |
| [REST API Documentation](docs/api-design.md) | Application API endpoints |
| [Design References](docs/design-references/README.md) | Visual research and inspiration |
| [Wireframes](docs/wireframes/README.md) | Initial interface planning |
| [Application Mockups](docs/mockups/README.md) | Desktop and mobile design concepts |
| [Design System](docs/design-system.md) | Interface design standards |
| [Backend Testing](docs/backend-testing.md) | Backend verification |
| [Frontend Testing](docs/frontend-testing.md) | Frontend verification |
| [Deployment](docs/deployment.md) | Production configuration |
| [GeckoTerminal Integration](docs/geckoterminal-integration.md) | Initial market data integration |
| [CoinGecko Migration](docs/coingecko-migration.md) | Authenticated market data API migration |
| [Integration Testing](docs/integration-testing.md) | External API verification |
| [Expanded Market Intelligence](docs/defillama-integration.md) | Financial metrics and protocol TVL |
| [Token Metadata Integration](docs/token-metadata-integration.md) | Token metadata and research resource integration |

## Version Control

Development followed an incremental version control strategy.

Each milestone included implementation, testing, documentation where appropriate, and a descriptive Git commit.

The repository exceeds the capstone requirement of 30 meaningful commits.

The development workflow consisted of:

1. Plan
2. Implement
3. Test
4. Document
5. Update the development roadmap
6. Commit
7. Push

Sensitive credentials and generated dependency directories are excluded from version control.

## Known Limitations

- External financial data depends on provider availability
- Market data may be cached or delayed
- Manual refresh does not guarantee uncached provider data
- Protocol associations are not available for every digital asset
- TVL methodologies vary between protocol categories
- Pool liquidity and volume do not represent aggregate token activity
- Financial metrics may have different provider update times
- Descriptive metadata is not available for every digital asset
- Research resource availability depends on provider metadata
- Whitepaper retrieval depends on available provider data
- External URL validation does not guarantee destination authenticity or safety
- Automatically retrieved research resources are not independently verified
- Manual research resource management is not implemented
- Free-tier hosting may introduce cold-start delays
- Response caches are stored in application memory
- JWT sessions do not include server-side token revocation
- Testing was primarily manual
- The application has not undergone a comprehensive independent security audit

DeFi Sentinel is a research organization and market intelligence application. It does not execute trades, custody digital assets, or provide investment recommendations.

## Future Enhancements

- Project-specific research resource management
- Manual research resource creation and overrides
- Expanded research resource provider integrations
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

- GitHub: https://github.com/ebonymitchell

## Project Status

Core application development, production deployment, and expanded market intelligence integration are complete.

Automatic token metadata retrieval, research resource discovery, and collapsible research workspace enhancements have been implemented and locally tested.

Final documentation and production verification of the latest enhancements remain pending.

Manual research resource management and Web3 wallet authentication are deferred to future development.

Developed as a full-stack MERN capstone project, DeFi Sentinel establishes a foundation for future digital asset research, financial intelligence, and blockchain security functionality.