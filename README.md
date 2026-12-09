# DeFi Sentinel

A full-stack decentralized finance research workspace combining
digital asset discovery, market intelligence, and structured
research project management.

## Live Application

- [Launch DeFi Sentinel](https://defi-sentinel-frontend.onrender.com)
- [Backend API](https://defi-sentinel-backend.onrender.com)
- [GitHub Repository](https://github.com/ebonymitchell/defi-sentinel)

The application is hosted on Render. Initial requests may
experience delays due to free-tier service cold starts.

## Project Overview

DeFi Sentinel is a full-stack MERN application designed to help
users organize decentralized finance (DeFi) research, discover
digital assets, retrieve market intelligence, and manage
research-related tasks within a centralized workspace.

Developed as a capstone project for the Per Scholas AI-Native
Software Development program, DeFi Sentinel builds upon the
core requirements of the Pro-Tasker application while extending
its functionality through digital asset research and external
market data integration.

The application was approved as an alternative capstone project
on December 3, 2026.

## Problem Statement

Digital asset research often requires users to navigate multiple
platforms to retrieve token information, evaluate market activity,
and organize research findings.

DeFi Sentinel brings token discovery, market intelligence,
research projects, and task management into a unified workspace,
reducing the need to switch between separate applications.

## Features

### Authentication and Authorization

- User registration and login
- Password hashing with bcrypt
- JSON Web Token (JWT) authentication
- Protected application routes
- Persistent authentication across browser refreshes
- Ownership-based project and task authorization
- User logout

### Research Dashboard

- Personalized research overview
- Research project statistics
- Active and completed task statistics
- Research progress tracking
- Quick access to research projects

### Research Project Management

- Create, view, update, and delete research projects
- Associate digital assets with research projects
- Store token symbols, contract addresses, and network identifiers
- Calculate research progress from task completion
- Delete associated tasks when a research project is deleted

### Research Task Management

- Create, view, update, and delete research tasks
- Organize tasks by status
- Track research activities through a Kanban-style task board
- Automatically update research progress

Supported task statuses:

- To Do
- In Progress
- Done

### Token Discovery

- Search digital assets by name, symbol, or contract address
- Display matching tokens across supported blockchain networks
- Automatically populate token identifiers through selection
- Support manual token entry
- Handle empty results and external API failures

### Market Intelligence

Retrieve on-chain market data through the authenticated
CoinGecko API, powered by GeckoTerminal.

Available market information includes:

- Token price in USD
- 24-hour price change
- Selected liquidity pool liquidity
- Selected liquidity pool trading volume
- Liquidity pool information
- Market data source
- Data retrieval timestamp

Market data is retrieved when a research workspace is opened
and can be refreshed manually.

External market data failures are isolated from core research
project and task management functionality.

### User Interface

- Responsive desktop, tablet, and mobile layouts
- Light and dark themes
- Persistent theme preferences
- Reusable interface components
- Accessible form controls
- Loading, error, and empty states
- Confirmation dialogs for destructive actions
- Consistent application design system

## Technology Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, Vite, JavaScript, CSS |
| Routing | React Router |
| HTTP Client | Axios |
| State Management | React Context API, React Hooks |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JSON Web Tokens, bcrypt |
| Market Data | CoinGecko On-chain API, GeckoTerminal |
| Interface Icons | Lucide React |
| Typography | Inter, IBM Plex Mono |
| Code Quality | Oxlint, npm audit |
| API Testing | Postman |
| Deployment | Render |
| Version Control | Git, GitHub |

## Application Architecture

DeFi Sentinel follows a three-tier architecture that separates
presentation, application logic, and persistent data storage.

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B -->|HTTPS / REST API| C[Express Backend]
    C --> D[Authentication Middleware]
    D --> E[Controllers]
    E --> F[Mongoose Models]
    F --> G[(MongoDB Atlas)]
    E --> H[Market Data Service]
    H -->|Authenticated API Requests| I[CoinGecko On-chain API]
    I --> J[GeckoTerminal Market Data]
```

### Frontend

The React frontend is responsible for application presentation,
navigation, user interaction, authentication state, theme
management, and communication with the backend API.

Reusable components and custom hooks separate interface rendering
from data retrieval and state management.

### Backend

The Express backend manages authentication, authorization,
request validation, business logic, database operations, and
external API communication.

Routes, controllers, middleware, models, and services are
organized into separate modules.

### Database

MongoDB Atlas provides persistent storage for user accounts,
research projects, and research tasks.

Mongoose provides schema definitions, validation, and database
interaction.

### External Market Data

A dedicated backend service manages authenticated requests to
the CoinGecko On-chain API.

External API credentials remain exclusively on the backend.

The frontend communicates with the DeFi Sentinel API rather
than requesting market data directly from CoinGecko.

## Database Design

The application uses three primary data models.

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

### User

Stores account information and securely hashed passwords.

### Project

Stores research project information, ownership references,
and optional digital asset identifiers.

### Task

Stores individual research activities and their completion
status within a research project.

## Project Structure

```text
defi-sentinel/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── index.js
│   ├── package.json
│   └── package-lock.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── package-lock.json
├── docs/
├── .gitignore
└── README.md
```

## Local Development Setup

### Prerequisites

- Node.js 22 or newer
- npm
- Git
- MongoDB Atlas account and database
- CoinGecko Demo API key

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

Create a `.env` file inside the `backend` directory.

```dotenv
PORT=3001
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
FRONTEND_URL=http://localhost:5173
COINGECKO_DEMO_API_KEY=your_coingecko_demo_api_key
```

| Variable | Description |
| --- | --- |
| PORT | Express server port |
| MONGODB_URI | MongoDB Atlas connection URI |
| JWT_SECRET | Secret used to sign and verify JWTs |
| FRONTEND_URL | Allowed frontend origin for CORS |
| COINGECKO_DEMO_API_KEY | CoinGecko Demo API credentials |

Ensure that the MongoDB connection URI specifies the intended
application database.

Example URI structure:

```text
mongodb+srv://USERNAME:PASSWORD@CLUSTER/defi-sentinel?retryWrites=true&w=majority
```

Configure the MongoDB Atlas database user and network access
settings to permit the application connection.

Generate a secure JWT secret using Node.js:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Obtain a CoinGecko Demo API key from:

https://www.coingecko.com/en/api/pricing

The CoinGecko API key is required for token discovery and market
intelligence. Core research project and task management remain
available when external market data cannot be retrieved.

Never commit environment files or credentials to version control.

### 4. Start the Backend

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:3001
```

Verify the backend by opening the root endpoint in a browser.

Expected response:

```json
{
    "message": "DeFi Sentinel API is running"
}
```

### 5. Install Frontend Dependencies

Open a second terminal from the project root.

```bash
cd frontend
npm ci
```

### 6. Configure Frontend Environment Variables

Create a `.env` file inside the `frontend` directory.

```dotenv
VITE_API_URL=http://localhost:3001/api
```

The frontend environment file contains the backend API URL.

Sensitive credentials must never be stored in frontend
environment variables.

### 7. Start the Frontend

```bash
npm run dev
```

Open the application at:

```text
http://localhost:5173
```

Register a new account to begin using DeFi Sentinel.

## REST API

### Base URLs

Local development:

```text
http://localhost:3001/api
```

Production:

```text
https://defi-sentinel-backend.onrender.com/api
```

Protected endpoints require a valid JWT in the Authorization
request header.

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

### Authentication Endpoints

| Method | Endpoint | Description | Protected |
| --- | --- | --- | --- |
| POST | /auth/register | Register a user | No |
| POST | /auth/login | Authenticate a user | No |
| GET | /auth/me | Retrieve authenticated user | Yes |

### Research Project Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /projects | Retrieve user projects |
| POST | /projects | Create a project |
| GET | /projects/:projectId | Retrieve a project |
| PATCH | /projects/:projectId | Update a project |
| DELETE | /projects/:projectId | Delete a project |

All research project endpoints require authentication and
enforce ownership-based authorization.

### Research Task Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /projects/:projectId/tasks | Retrieve project tasks |
| POST | /projects/:projectId/tasks | Create a task |
| GET | /projects/:projectId/tasks/:taskId | Retrieve a task |
| PATCH | /projects/:projectId/tasks/:taskId | Update a task |
| DELETE | /projects/:projectId/tasks/:taskId | Delete a task |

All research task endpoints require authentication and access
to the associated research project.

### Token Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /tokens/search?query=LINK | Search digital assets |
| GET | /tokens/:network/:tokenAddress | Retrieve token market data |

All token endpoints require authentication.

For detailed request and response examples, see
[API Documentation](docs/api-design.md).

## Market Data Integration

DeFi Sentinel uses the authenticated CoinGecko On-chain API,
powered by GeckoTerminal.

External API base URL:

```text
https://api.coingecko.com/api/v3/onchain
```

The backend retrieves token information through three
external endpoints.

| Endpoint | Purpose |
| --- | --- |
| /search/pools | Token discovery |
| /networks/:network/tokens/:address | Token information |
| /networks/:network/tokens/:address/pools | Liquidity pool information |

### Request Management

The external API service implements:

- Response caching
- Request deduplication
- Request throttling
- Request timeouts
- Bounded cache storage
- Bounded pending request capacity
- Controlled error handling

| Configuration | Value |
| --- | --- |
| Cache duration | 60 seconds |
| Maximum cache entries | 100 |
| Minimum request interval | 6.5 seconds |
| External request timeout | 10 seconds |
| Maximum pending unique requests | 5 |

### Market Data Interpretation

Liquidity and trading volume represent the selected liquidity
pool rather than aggregate token activity.

The application selects the matching pool with the highest
reported liquidity from the returned pool results.

Price change is displayed when it can be attributed to the
selected token.

Unavailable market metrics are explicitly identified rather
than replaced with misleading values.

Market data may be cached or delayed and should not be
interpreted as a continuously updated price feed.

## Security Considerations

DeFi Sentinel incorporates foundational application security
practices, including:

- Password hashing with bcrypt
- JWT-based authentication
- Protected backend endpoints
- Ownership-based authorization
- Server-side request validation
- Database schema validation
- Configured CORS restrictions
- Centralized error handling
- Environment-based credential management
- Server-side external API authentication
- Exclusion of sensitive environment files from Git

Frontend route protection improves navigation and user
experience, while backend middleware and controllers enforce
actual authentication and authorization requirements.

The application is an educational research platform and has
not undergone a comprehensive independent security audit.

## Testing and Verification

The application was verified through manual backend testing,
frontend testing, integration testing, and production testing.

### Backend Testing

- User registration and authentication
- JWT validation
- Research project CRUD operations
- Research task CRUD operations
- Ownership-based authorization
- Request validation
- External API integration
- Controlled error responses

### Frontend Testing

- Registration and login workflows
- Protected routes
- Research project management
- Research task management
- Research progress calculation
- Token discovery
- Market intelligence
- Light and dark themes
- Responsive layouts
- Loading, error, and empty states

### Integration Testing

- Frontend and backend communication
- MongoDB data persistence
- External market data retrieval
- API failure isolation
- Recovery following external API failures
- Complete research workflows

### Code Quality

Run frontend lint checks:

```bash
cd frontend
npm run lint
```

Create a frontend production build:

```bash
npm run build
```

Review dependency vulnerabilities from the respective
frontend and backend directories:

```bash
npm audit
```

### Performance and Accessibility

Chrome Lighthouse was used to evaluate performance,
accessibility, best practices, and search engine optimization
during frontend development.

Testing included desktop and mobile layouts, keyboard
navigation, color contrast, and production build behavior.

Detailed testing results are available in the project
documentation.

## Deployment

The frontend and backend are deployed independently using
Render.

### Frontend

- Service type: Static Site
- Root directory: frontend
- Build command: npm ci && npm run build
- Publish directory: dist
- Environment variable: VITE_API_URL
- Client-side routing rewrite: /* to /index.html

### Backend

- Service type: Web Service
- Root directory: backend
- Build command: npm ci
- Start command: npm start
- Database: MongoDB Atlas

Production environment variables are configured through
the Render backend service.

The frontend communicates with the deployed backend API
using HTTPS.

See [Deployment Documentation](docs/deployment.md) for
additional configuration details.

## Technical Challenges and Solutions

### Production Database Authorization

The initial production deployment encountered a MongoDB
authorization error because the connection URI did not
explicitly identify the intended application database.

The issue was resolved by correcting the database name in
the production connection URI without expanding database
permissions.

### External API Rate Limiting

The original public GeckoTerminal integration worked locally
but encountered repeated rate-limit errors in production.

The application migrated to the authenticated CoinGecko Demo
API while preserving its existing service interfaces,
controllers, frontend components, and database schemas.

### Production API Authentication

Following the API migration, the production environment
initially encountered an external API authentication error.

Backend logs were used to identify the failure, correct the
production API credentials, and verify successful retrieval.

### External Service Reliability

External market data is additional functionality rather
than a dependency of core research management.

Dedicated loading and error states allow users to continue
managing research projects and tasks when market data is
unavailable.

### Responsive Application Design

A shared design system and reusable components provide
consistent styling across desktop, tablet, and mobile
layouts.

Light and dark themes use centralized design tokens rather
than separate component implementations.

## Design Philosophy

DeFi Sentinel combines institutional financial dashboard
design with a restrained, technology-focused visual identity.

The interface emphasizes:

- Information hierarchy
- Readability
- Consistent spacing
- Minimal visual distraction
- High-contrast financial metrics
- Responsive layouts
- Reusable interface patterns

Wireframes, mockups, visual references, and design system
documentation were developed before application
implementation.

## Project Documentation

### Planning and Architecture

- [Project Scope](docs/project-scope.md)
- [Application Requirements](docs/requirements.md)
- [Development Roadmap](docs/development-roadmap.md)
- [Application Architecture](docs/architecture.md)
- [Database Design](docs/database-design.md)
- [REST API Design](docs/api-design.md)

### Interface Design

- [Visual Design References](docs/design-references/README.md)
- [Wireframes](docs/wireframes/README.md)
- [UI Mockups](docs/mockups/README.md)
- [Design System](docs/design-system.md)

### Testing and Deployment

- [Backend Testing](docs/backend-testing.md)
- [Frontend Testing](docs/frontend-testing.md)
- [Deployment](docs/deployment.md)
- [Integration Testing](docs/integration-testing.md)

### Market Data Integration

- [Original GeckoTerminal Integration Design](docs/geckoterminal-integration.md)
- [CoinGecko API Migration](docs/coingecko-migration.md)

The original integration design documents the initial public
GeckoTerminal implementation. The CoinGecko migration document
describes the final authenticated production implementation.

## Known Limitations

- Market data depends on external provider availability
- External API requests are subject to provider quotas
- Market data is retrieved on demand rather than continuously
- Cached responses may be returned during manual refresh
- Liquidity and volume represent individual liquidity pools
- Token discovery does not establish token legitimacy
- Render free-tier services may experience cold starts
- Testing is primarily manual rather than automated
- Authentication tokens are stored in browser local storage
- Project and associated task deletion is not transactional

DeFi Sentinel does not execute trades, manage user funds,
perform smart contract security audits, or provide automated
investment recommendations.

## Future Development

Potential future enhancements include:

- Web3 wallet authentication using Sign-In with Ethereum
- Wallet association with existing user accounts
- Historical market data visualization
- Research watchlists
- Automated market monitoring
- Research notifications
- Smart contract security analysis
- AI-assisted digital asset research
- Automated testing and continuous integration
- Additional digital asset and blockchain integrations
- Support for tokenized real-world assets

These enhancements are outside the current implementation
unless otherwise documented.

## Project Status

Core MERN application development is complete.

Token discovery and market intelligence integration have
been implemented and verified in local and production
environments.

The application is deployed and available for use.

## References and Acknowledgments

- [Per Scholas](https://perscholas.org/)
- [MongoDB Documentation](https://www.mongodb.com/docs/)
- [Mongoose Documentation](https://mongoosejs.com/docs/)
- [Express Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [Node.js Documentation](https://nodejs.org/docs/)
- [Vite Documentation](https://vite.dev/)
- [React Router Documentation](https://reactrouter.com/)
- [Axios Documentation](https://axios-http.com/)
- [CoinGecko API Documentation](https://docs.coingecko.com/)
- [GeckoTerminal](https://www.geckoterminal.com/)
- [Lucide Icons](https://lucide.dev/)
- [Fontsource](https://fontsource.org/)
- [Render Documentation](https://render.com/docs)

Market data is provided by CoinGecko, powered by GeckoTerminal.

## Author

**Ebony Mitchell**

AI-Native Software Development Capstone

Per Scholas — 2026

[GitHub](https://github.com/ebonymitchell)

---

DeFi Sentinel is an educational software engineering project
intended for research and organizational purposes.