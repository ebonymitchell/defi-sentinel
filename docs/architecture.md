# DeFi Sentinel — Application Architecture

## Architecture Overview

DeFi Sentinel follows a three-tier architecture that separates the presentation layer, application layer, and data layer.

The frontend and backend are maintained in separate directories within a single GitHub repository.

The application extends the core Pro-Tasker architecture with external financial data services while retaining the three originally approved database schemas.

The backend acts as the intermediary between the frontend, persistent database, and external financial data providers.

## Architecture Diagram

```mermaid
flowchart TD
    U[User] --> F[React Frontend]
    F <-->|HTTP / REST API / JSON| B[Express Backend]
    B <-->|Mongoose| D[(MongoDB Atlas)]
    B <-->|Authenticated HTTPS| C[CoinGecko On-chain API]
    B <-->|HTTPS| L[DefiLlama API]
    B <-->|Read and Write| M[In-Memory Response Caches]
```

CoinGecko provides token discovery, token valuation, and liquidity pool information.

DefiLlama provides protocol-level total value locked.

External financial data is retrieved through dedicated backend services rather than directly from the frontend.

## Presentation Layer

The presentation layer is responsible for the user interface and client-side application behavior.

### Technologies

- React
- Vite
- React Router
- Axios
- Context API
- CSS
- Lucide React
- Inter
- IBM Plex Mono

### Responsibilities

- Render application pages and components
- Manage user interactions
- Manage client-side authentication state
- Manage application theme preferences
- Handle client-side navigation
- Send HTTP requests to the backend
- Display application data
- Display research progress
- Display token search results
- Display financial market intelligence
- Handle loading, error, and empty states
- Support responsive desktop, tablet, and mobile layouts

The presentation layer does not directly communicate with MongoDB Atlas or authenticated external financial data providers.

## Application Layer

The application layer is responsible for business logic, authentication, authorization, and API operations.

### Technologies

- Node.js
- Express.js
- Mongoose
- bcrypt
- JSON Web Tokens
- dotenv
- CORS
- Native Fetch API

### Responsibilities

- Process incoming HTTP requests
- Validate request data
- Register and authenticate users
- Generate and verify JWTs
- Enforce ownership-based authorization
- Perform project and task CRUD operations
- Communicate with the database
- Retrieve external financial data
- Normalize external provider responses
- Identify associated protocols
- Calculate financial ratios
- Manage external API requests and response caches
- Handle application and external provider errors
- Return appropriate HTTP responses

## Data Layer

The data layer is responsible for persistent application storage.

### Technologies

- MongoDB Atlas
- Mongoose

The application maintains three primary models:

- User
- Project
- Task

Mongoose provides schema definitions, data validation, and database interaction.

Persistent application data includes user accounts, research projects, associated token identifiers, and research tasks.

External financial data is not persisted in separate MongoDB collections.

Financial data is retrieved when requested and temporarily cached within the backend process.

## Backend Architecture

The backend follows a modular architecture that separates routing, application logic, database models, middleware, configuration, and external API communication.

### Application Entry Point

File:

- `backend/index.js`

Responsibilities:

- Load environment variables
- Initialize Express
- Configure CORS
- Configure JSON request parsing
- Establish the database connection
- Register application routes
- Register centralized error handling
- Start the application server

The application establishes its database connection before starting the HTTP server.

### Routes

Routes define REST API endpoints and connect incoming requests to the appropriate middleware and controllers.

Files:

- `backend/routes/authRoutes.js`
- `backend/routes/projectRoutes.js`
- `backend/routes/taskRoutes.js`
- `backend/routes/tokenRoutes.js`

Route groups:

| Route Group | Base Path |
| --- | --- |
| Authentication | `/api/auth` |
| Research Projects | `/api/projects` |
| Research Tasks | `/api/projects/:projectId/tasks` |
| Token Information | `/api/tokens` |

Task routes are nested within project routes.

The task router uses Express mergeParams to access the parent project identifier.

Project, task, and token endpoints require authentication.

Registration and login endpoints are publicly accessible.

The authenticated user profile endpoint requires authentication.

### Controllers

Controllers handle request processing, application logic, and responses.

Files:

- `backend/controllers/authController.js`
- `backend/controllers/projectController.js`
- `backend/controllers/taskController.js`
- `backend/controllers/tokenController.js`

Responsibilities include:

- Validate incoming request data
- Process authentication requests
- Enforce resource ownership
- Perform database operations
- Retrieve external provider information through backend services
- Normalize token discovery results
- Normalize financial market data
- Calculate the Market Cap / TVL ratio
- Return appropriate HTTP status codes and response bodies

Controllers separate application-specific business logic from route definitions and external API transport logic.

### Models

Models define database schemas, validation rules, and relationships.

Files:

- `backend/models/User.js`
- `backend/models/Project.js`
- `backend/models/Task.js`

The models use Mongoose to communicate with MongoDB Atlas.

Detailed schema definitions and relationships are documented in [Database Design](database-design.md).

### Middleware

Middleware handles reusable request-processing functionality.

Files:

- `backend/middleware/authMiddleware.js`
- `backend/middleware/errorMiddleware.js`

Authentication middleware:

- Extracts the Bearer token from the Authorization header
- Verifies the JWT
- Identifies the associated user
- Attaches the authenticated user to the request
- Rejects missing, invalid, or expired authentication tokens

Error middleware:

- Handles unmatched application routes
- Processes application errors
- Returns appropriate HTTP status codes
- Returns consistent JSON error responses
- Prevents internal server error details from being exposed to clients

Backend authorization remains responsible for determining whether an authenticated user can access a particular resource.

### Configuration

File:

- `backend/config/db.js`

Responsibilities:

- Establish the MongoDB Atlas connection
- Report database connection status
- Handle database connection failures

Application configuration is supplied through environment variables.

### Services

Services encapsulate external API communication and request management.

Files:

- `backend/services/geckoTerminalService.js`
- `backend/services/defiLlamaService.js`

#### CoinGecko Service

The existing GeckoTerminal service filename was retained following the migration to authenticated CoinGecko API access.

The service communicates with the CoinGecko On-chain API, powered by GeckoTerminal.

Responsibilities:

- Search liquidity pools for matching tokens
- Retrieve token information
- Retrieve token-associated liquidity pools
- Authenticate external API requests
- Cache external API responses
- Deduplicate concurrent identical requests
- Throttle external API requests
- Apply request timeouts
- Bound pending requests
- Handle external API errors

#### DefiLlama Service

The DefiLlama service retrieves protocol-level financial information.

Responsibilities:

- Resolve protocol associations using CoinGecko identifiers
- Support explicit protocol mappings
- Retrieve DefiLlama protocol metadata
- Resolve parent protocol identifiers where appropriate
- Retrieve protocol TVL
- Cache external API responses
- Deduplicate concurrent identical requests
- Apply request timeouts
- Bound pending requests
- Return unavailable protocol data when retrieval fails

DefiLlama failures are isolated from the primary CoinGecko market data response.

## Frontend Architecture

The frontend uses a component-based architecture.

Application pages, reusable components, shared context, custom hooks, API services, and styles are maintained separately.

### Application Entry Points

Files:

- `frontend/src/main.jsx`
- `frontend/src/App.jsx`

The application entry point initializes React, client-side routing, authentication state, and theme management.

The application component defines the primary route structure.

### Pages

Pages represent individual application views.

Files:

- `frontend/src/pages/Register.jsx`
- `frontend/src/pages/Login.jsx`
- `frontend/src/pages/Dashboard.jsx`
- `frontend/src/pages/Projects.jsx`
- `frontend/src/pages/ProjectDetails.jsx`
- `frontend/src/pages/NotFound.jsx`

Application routes:

| Route | Purpose | Access |
| --- | --- | --- |
| `/register` | User registration | Public |
| `/login` | User authentication | Public |
| `/dashboard` | Research dashboard | Protected |
| `/projects` | Research project management | Protected |
| `/projects/:projectId` | Individual research workspace | Protected |
| Unmatched routes | Not-found page | Application routing |

### Components

Components provide reusable user interface elements.

| Component Directory | Responsibility |
| --- | --- |
| `components/auth/` | Shared authentication layouts |
| `components/layout/` | Workspace layout and navigation |
| `components/projects/` | Project cards and forms |
| `components/routes/` | Public and protected route handling |
| `components/tasks/` | Task boards, cards, and forms |
| `components/tokens/` | Token discovery and market intelligence |
| `components/ui/` | Shared interface controls and dialogs |

Reusable components reduce duplicated application logic and maintain consistent user interface behavior.

### Context

Context manages shared application state.

Files:

- `frontend/src/context/AuthContext.js`
- `frontend/src/context/AuthProvider.jsx`
- `frontend/src/context/ThemeContext.js`
- `frontend/src/context/ThemeProvider.jsx`

#### Authentication Context

Responsibilities:

- Maintain authenticated user state
- Restore authentication state
- Register users
- Authenticate users
- Store authentication tokens
- Clear authentication state during logout
- Expose authentication functionality to application components

#### Theme Context

Responsibilities:

- Maintain the selected application theme
- Initialize the theme using stored preferences or system preferences
- Apply the selected theme to the document
- Persist theme preferences
- Expose theme switching functionality

Authentication and theme preferences are maintained separately because they represent independent application concerns.

### Hooks

Custom hooks provide reusable stateful application logic.

| Hook | Responsibility |
| --- | --- |
| `useAuth.js` | Access authentication context |
| `useTheme.js` | Access theme context |
| `useProjects.js` | Retrieve projects and project progress |
| `useProjectDetails.js` | Retrieve project details and associated tasks |
| `useTokenSearch.js` | Manage token search requests and results |
| `useTokenMarketData.js` | Manage token market data retrieval and refresh |

Custom hooks separate asynchronous data retrieval and state management from presentation components.

Token search and market data hooks use request cancellation to reduce stale frontend updates.

### Services

Frontend services manage HTTP communication with the backend API.

Files:

- `frontend/src/services/api.js`
- `frontend/src/services/projectService.js`
- `frontend/src/services/taskService.js`
- `frontend/src/services/tokenService.js`

The shared Axios client:

- Uses the configured backend API URL
- Configures JSON request headers
- Applies a default request timeout
- Attaches stored authentication tokens to outgoing requests

Project and task services encapsulate CRUD operations.

The token service encapsulates token discovery and market intelligence requests.

Token service requests use an extended timeout to accommodate external API request queueing and provider response times.

### Styling

The frontend uses shared design tokens and modular CSS files.

Files:

- `frontend/src/index.css`
- `frontend/src/styles/auth.css`
- `frontend/src/styles/workspace.css`
- `frontend/src/styles/projects.css`
- `frontend/src/styles/tasks.css`
- `frontend/src/styles/tokens.css`

The design system supports:

- Shared color tokens
- Shared typography
- Shared spacing values
- Light and dark themes
- Responsive layouts
- Consistent form controls
- Consistent application state indicators

Detailed visual standards are documented in the [Design System](design-system.md).

## Repository Directory Structure

The following structure summarizes the implemented application architecture.

```text
defi-sentinel/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── projectController.js
│   │   ├── taskController.js
│   │   └── tokenController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Project.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── projectRoutes.js
│   │   ├── taskRoutes.js
│   │   └── tokenRoutes.js
│   ├── services/
│   │   ├── defiLlamaService.js
│   │   └── geckoTerminalService.js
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
│   ├── index.html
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
│   └── requirements.md
├── .gitignore
└── README.md
```

This diagram summarizes the primary architectural files and directories rather than every tracked repository file.

Local environment files, installed dependencies, and generated frontend build output are not included.

## Request Lifecycle

### Protected Application Request

```mermaid
sequenceDiagram
    participant U as User
    participant F as React Frontend
    participant R as Express Router
    participant M as Authentication Middleware
    participant C as Controller
    participant D as MongoDB Atlas

    U->>F: Perform an action
    F->>R: Send HTTP request with JWT
    R->>M: Validate authentication
    M->>D: Retrieve authenticated user
    D-->>M: Return user information

    alt Valid authentication
        M->>C: Forward authenticated request
        C->>D: Validate ownership and perform operation
        D-->>C: Return result
        C-->>F: HTTP response
        F-->>U: Update user interface
    else Invalid authentication
        M-->>F: 401 Unauthorized
        F-->>U: Display error or redirect
    end
```

Successful deletion requests may return HTTP 204 without a response body.

Project and task controllers enforce ownership restrictions before returning or modifying protected resources.

### External Market Data Request

```mermaid
sequenceDiagram
    participant U as User
    participant F as React Frontend
    participant B as Express Backend
    participant C as Token Controller
    participant G as CoinGecko Service
    participant A as CoinGecko API
    participant L as DefiLlama Service
    participant D as DefiLlama API

    U->>F: Open project or refresh market data
    F->>B: Request market data with JWT
    B->>B: Verify authentication
    B->>C: Forward validated request
    C->>G: Request token and liquidity pool data

    alt Valid cached responses
        G-->>C: Return cached market data
    else Cache miss
        G->>A: Send authenticated API requests
        A-->>G: Return token and pool data
        G-->>C: Return provider responses
    end

    C->>L: Resolve protocol and retrieve TVL

    opt Uncached protocol information
        L->>D: Request protocol metadata or TVL
        D-->>L: Return protocol information
    end

    alt Protocol data available
        L-->>C: Return protocol information and TVL
    else Protocol data unavailable
        L-->>C: Return null
    end

    C->>C: Normalize metrics and calculate ratio
    C-->>F: Return market intelligence response
    F-->>U: Display available financial metrics
```

The backend normalizes external provider responses before returning financial information to the frontend.

If DefiLlama data is unavailable, available CoinGecko financial metrics remain accessible.

If the primary CoinGecko request fails, the frontend displays an appropriate market data error without preventing research project or task management.

## Authentication and Authorization

Authentication verifies the identity of a user.

Authorization determines which resources an authenticated user is permitted to access.

The application uses bcrypt for password hashing and JWTs for authentication.

### Registration

```mermaid
sequenceDiagram
    participant U as User
    participant F as React Frontend
    participant B as Auth Controller
    participant M as User Model
    participant D as MongoDB Atlas

    U->>F: Submit registration form
    F->>B: POST /api/auth/register
    B->>B: Validate registration data
    B->>D: Check email availability

    alt Valid registration
        B->>M: Create user
        M->>M: Hash password with bcrypt
        M->>D: Store user document
        D-->>B: Confirm creation
        B-->>F: 201 Created
        F-->>U: Registration confirmation
    else Invalid registration
        B-->>F: Appropriate validation error
        F-->>U: Display error
    end
```

Passwords are hashed using bcrypt with a cost factor of 12 before being stored.

Registration validates the supplied name, email address, and password.

Duplicate email addresses are rejected.

### Login

```mermaid
sequenceDiagram
    participant U as User
    participant F as React Frontend
    participant B as Auth Controller
    participant D as MongoDB Atlas

    U->>F: Submit login credentials
    F->>B: POST /api/auth/login
    B->>D: Retrieve user and password hash
    D-->>B: Return matching user
    B->>B: Verify password using bcrypt

    alt Valid credentials
        B->>B: Generate signed JWT
        B-->>F: JWT and user information
        F->>F: Store token and update auth state
        F-->>U: Navigate to dashboard
    else Invalid credentials
        B-->>F: 401 Unauthorized
        F-->>U: Display authentication error
    end
```

JWT configuration:

| Property | Configuration |
| --- | --- |
| Signing Algorithm | HS256 |
| Expiration | 24 hours |
| Signing Secret | Server-side JWT_SECRET |
| User Identifier | JWT payload id |

The frontend stores the authentication token in localStorage.

Protected requests include the token in the Authorization header using the Bearer authentication scheme.

### Authentication Restoration

When the frontend initializes with a stored authentication token, the authentication provider requests the current user profile.

Endpoint:

`GET /api/auth/me`

A valid response restores authenticated user state.

An invalid authentication token does not grant access to protected application resources.

### Authorization

The backend verifies resource ownership before allowing access to projects or tasks.

Project authorization uses the authenticated user's identifier and the requested project identifier.

Task authorization verifies the parent project belongs to the authenticated user and that the requested task belongs to the parent project.

Frontend route protection improves the user experience, but backend authorization remains the primary security control.

### Logout

Logout clears the stored authentication token and client-side authentication state.

The current implementation does not maintain a server-side JWT revocation list.

Previously issued JWTs remain valid until expiration unless invalidated through another mechanism, such as changing the signing secret.

### Authentication Limitations

The current authentication architecture is appropriate for the capstone scope but has limitations.

- JWTs are stored in browser localStorage
- Client-side token storage requires protection against cross-site scripting
- Server-side JWT revocation is not implemented
- Multi-factor authentication is not implemented
- Application-level authentication rate limiting is not implemented

These limitations may be addressed through future security enhancements.

## Research Progress Architecture

Research progress is calculated from persisted task information.

The application does not store a separate project completion percentage in MongoDB.

Progress is derived using:

    Completion Percentage = Completed Tasks / Total Tasks * 100

Projects without tasks display zero percent completion.

The frontend retrieves project and task information through reusable service functions and custom hooks.

Following successful project or task mutations, the relevant application data is refreshed.

This approach avoids maintaining a separate progress field that could become inconsistent with task statuses.

## External API Architecture

### Original GeckoTerminal Integration

The original external market data integration used the public GeckoTerminal API.

The backend retrieved token search results, token prices, price changes, liquidity pool reserves, and trading volume.

Production rate-limiting issues prompted a migration to authenticated CoinGecko API access.

The original integration remains documented in [GeckoTerminal Integration](geckoterminal-integration.md).

### Authenticated CoinGecko Integration

The current CoinGecko On-chain API base URL is:

`https://api.coingecko.com/api/v3/onchain`

The backend authenticates external requests using the CoinGecko Demo API key.

The key is supplied through the server-side COINGECKO_DEMO_API_KEY environment variable.

The existing service filename and application API contracts were retained during migration to minimize unnecessary architectural changes.

Migration details are documented in [CoinGecko API Migration](coingecko-migration.md).

### DefiLlama Integration

The DefiLlama API base URL is:

`https://api.llama.fi`

DefiLlama provides protocol-level TVL.

The backend uses the available CoinGecko coin identifier to resolve the associated protocol.

Explicit mappings support Aave, Uniswap, and Chainlink.

Additional protocol associations may be resolved through DefiLlama protocol metadata.

Ambiguous or unavailable protocol associations result in unavailable protocol information.

Integration details are documented in [Expanded Market Intelligence](defillama-integration.md).

### Financial Data Normalization

The token controller normalizes provider responses into a consistent application response.

The application supports eight financial metrics:

- Token price
- 24-hour price change
- Market capitalization
- Fully diluted valuation
- Protocol TVL
- Pool liquidity
- 24-hour pool trading volume
- Market Cap / TVL ratio

The backend selects the matching liquidity pool with the highest reported reserves from the returned pool results.

Protocol TVL and liquidity pool reserves are treated as distinct financial metrics.

Unavailable financial values are represented as null rather than fabricated zero values.

The Market Cap / TVL ratio is calculated only when valid market capitalization and positive protocol TVL values are available.

### External API Request Management

```mermaid
flowchart TD
    R[External Data Request] --> C{Valid Cached Response}
    C -->|Yes| V[Return Cached Response]
    C -->|No| P{Identical Request Pending}
    P -->|Yes| J[Reuse Pending Request]
    P -->|No| L{Pending Request Capacity}
    L -->|Unavailable| E[Controlled Error or Unavailable Data]
    L -->|Available| Q[Apply Provider Request Management]
    Q --> A[Send External API Request]
    A --> S{Successful Response}
    S -->|Yes| M[Store Response in Cache]
    M --> V
    S -->|No| E
```

The two external API services maintain independent in-memory response caches and pending request maps.

| Configuration | CoinGecko | DefiLlama |
| --- | --- | --- |
| Cache Duration | 60 seconds | 5 minutes |
| Request Timeout | 10 seconds | 10 seconds |
| Maximum Cache Entries | 100 | 100 |
| Maximum Pending Requests | 5 | 5 |
| Minimum Request Start Interval | 6.5 seconds | Not explicitly configured |

CoinGecko requests are serialized through a request queue.

The request queue enforces a minimum interval between external request start times.

Concurrent identical requests reuse existing pending requests.

Expired cached responses are not returned.

The caches are bounded to limit memory consumption.

Request timeouts apply to external fetch operations and do not include all application processing or queue waiting time.

### External Data Failure Isolation

External market intelligence is supplementary to the core research management application.

The frontend retrieves market intelligence independently of project and task data.

This separation allows users to continue managing their research projects and tasks when market data is unavailable.

DefiLlama retrieval failures return unavailable protocol information rather than causing the entire CoinGecko market data response to fail.

External provider failures do not modify persisted research project or task data.

### External Data Limitations

- Financial data may be cached or delayed
- External API availability is not guaranteed
- Provider rate limits and usage quotas may affect retrieval
- In-memory caches are not shared across backend instances
- Cached data is lost when the backend restarts
- Protocol associations may be unavailable or inaccurate
- Financial data reporting methodologies may differ between providers
- Market data refresh requests may return valid cached responses
- The application does not provide real-time financial data streaming

## Environment Configuration

Environment variables separate application configuration from source code.

### Backend Environment Variables

| Variable | Purpose |
| --- | --- |
| PORT | Application server port |
| MONGODB_URI | MongoDB Atlas connection string |
| JWT_SECRET | JWT signing and verification secret |
| FRONTEND_URL | Allowed frontend origin |
| COINGECKO_DEMO_API_KEY | CoinGecko Demo API authentication |

### Frontend Environment Variables

| Variable | Purpose |
| --- | --- |
| VITE_API_URL | Backend REST API base URL |

Sensitive credentials remain on the backend.

Frontend environment variables are included in the generated client application and must not contain sensitive credentials.

Actual environment files are excluded from version control.

Environment variable templates are maintained in:

- `backend/.env.example`
- `frontend/.env.example`

## Deployment Architecture

```mermaid
flowchart TD
    U[User Browser]
    F[Render Static Site]
    B[Render Web Service]
    D[(MongoDB Atlas)]
    C[CoinGecko On-chain API]
    L[DefiLlama API]

    U -->|HTTPS| F
    U <-->|HTTPS / REST API / JSON| B
    B <-->|Database Connection| D
    B <-->|Authenticated HTTPS| C
    B <-->|HTTPS| L
```

The frontend and backend are deployed independently using Render.

MongoDB Atlas provides persistent database storage.

### Production Services

| Service | Hosting Platform |
| --- | --- |
| React Frontend | Render Static Site |
| Express Backend | Render Web Service |
| Database | MongoDB Atlas |
| Token Market Data | CoinGecko |
| Protocol TVL | DefiLlama |

### Production URLs

Frontend:

https://defi-sentinel-frontend.onrender.com

Backend:

https://defi-sentinel-backend.onrender.com

REST API base URL:

https://defi-sentinel-backend.onrender.com/api

### Frontend Deployment

The React frontend is built using Vite.

Render serves the generated dist directory.

A client-side routing rewrite directs application routes to index.html.

This configuration supports direct navigation to React Router routes and browser refreshes.

### Backend Deployment

The Express backend runs as a Node.js web service.

Production environment variables are configured through Render.

The backend communicates with MongoDB Atlas and external financial data providers.

The backend CORS configuration permits the configured frontend origin.

CORS supplements browser security but does not replace authentication or authorization.

### Deployment Constraints

- Free-tier backend hosting may introduce cold-start delays
- External API requests may introduce additional latency
- In-memory caches are reset during backend restarts
- Production configuration must be maintained separately from local environment files
- The current application does not implement distributed caching or horizontal scaling infrastructure

Deployment procedures and production verification are documented in [Deployment](deployment.md).

## Technical Decisions

### TD-01: Three-Tier Architecture

Decision:

Separate presentation, application, and persistent data responsibilities.

Rationale:

- Improves maintainability
- Separates frontend and backend concerns
- Supports independent frontend and backend deployment
- Centralizes application security within the backend

### TD-02: Three-Schema Database Architecture

Decision:

Maintain User, Project, and Task as the primary application schemas.

Rationale:

- Preserves the approved Pro-Tasker requirements
- Supports the application's research management workflow
- Avoids unnecessary database complexity
- Allows token research features to extend existing project information

### TD-03: Document References

Decision:

Use Mongoose ObjectId references instead of embedding projects within users or tasks within projects.

Rationale:

- Supports independent CRUD operations
- Simplifies project and task retrieval
- Supports ownership-based queries
- Avoids unbounded embedded document growth

Trade-off:

Related document validation and dependent document deletion must be managed by the application.

### TD-04: JWT Authentication and bcrypt

Decision:

Use bcrypt for password hashing and JWTs for authenticated application requests.

Rationale:

- Satisfies capstone authentication requirements
- Supports separate frontend and backend deployment
- Provides a reusable authentication middleware pattern

Trade-off:

JWT expiration, browser token storage, and token revocation require additional consideration for future production hardening.

### TD-05: Context API and Custom Hooks

Decision:

Use React Context for shared authentication and theme state, with custom hooks for reusable data retrieval logic.

Rationale:

- Avoids unnecessary state management dependencies
- Separates shared application state from page-specific state
- Supports reusable application logic
- Maintains a component-based frontend architecture

### TD-06: Backend External API Integration

Decision:

Retrieve external financial data through backend services rather than direct browser requests.

Rationale:

- Protects external API credentials
- Centralizes request validation
- Supports response normalization
- Enables shared request caching and deduplication
- Simplifies frontend integration

### TD-07: Authenticated CoinGecko Migration

Decision:

Replace public GeckoTerminal API access with authenticated CoinGecko On-chain API access.

Rationale:

- Addresses persistent production rate-limiting issues
- Provides authenticated provider access
- Preserves existing token discovery and market data functionality
- Avoids unnecessary frontend API contract changes

Trade-off:

The application remains dependent on external provider availability, rate limits, and usage quotas.

### TD-08: Independent DefiLlama Integration

Decision:

Use a dedicated DefiLlama service for protocol TVL rather than treating liquidity pool reserves as protocol TVL.

Rationale:

- Maintains accurate financial metric distinctions
- Supports protocol-level research
- Enables the Market Cap / TVL ratio
- Isolates supplementary provider failures

### TD-09: In-Memory Response Caching

Decision:

Use bounded in-memory caches and pending request maps for external API request management.

Rationale:

- Reduces repeated external API requests
- Reduces unnecessary provider usage
- Avoids additional infrastructure dependencies
- Supports the capstone deployment architecture

Trade-off:

Cache contents are not persistent or distributed.

### TD-10: Derived Research Progress

Decision:

Calculate research completion percentages from task statuses rather than storing a separate completion percentage.

Rationale:

- Avoids duplicated application state
- Reduces the risk of inconsistent progress information
- Reflects current persisted task statuses

### TD-11: External Data Failure Isolation

Decision:

Keep external market intelligence separate from core research management operations.

Rationale:

- Preserves access to research projects during provider outages
- Preserves task management functionality
- Reduces the impact of supplementary service failures
- Maintains the original core application requirements

### TD-12: Shared Design System

Decision:

Use shared CSS design tokens, reusable interface components, and persistent theme preferences.

Rationale:

- Maintains consistent visual presentation
- Supports light and dark themes
- Reduces duplicated styling
- Supports responsive application layouts

## Stretch Goals

The following architectural extensions are proposed and have not been implemented.

### SG-01: Token Information and Research Resources

The application may retrieve additional token metadata to provide research resources and community links within the project details page.

Potential resources include:

- Official project websites
- Whitepapers
- Protocol documentation
- Blockchain explorers
- Source code repositories
- X / Twitter
- Discord
- Telegram
- Reddit
- Community forums

#### Proposed Architecture

```mermaid
flowchart TD
    F[Research Workspace]
    B[Authenticated Backend]
    S[Proposed Token Metadata Integration]
    C[CoinGecko Coin Metadata API]

    F -->|Request Token Metadata| B
    B --> S
    S <-->|Authenticated HTTPS| C
    S -->|Normalized Resource Links| B
    B -->|Available Research and Community Links| F
```

The proposed implementation would use the associated CoinGecko coin identifier to retrieve available token metadata.

Research resources and community links should be retrieved through a shared metadata request where supported.

The exact API endpoint, supported fields, and Demo API availability must be verified before implementation.

The proposed metadata integration should:

- Reuse existing backend authentication
- Reuse server-side API credentials
- Apply external API request management
- Normalize and validate external resource URLs
- Remove duplicate links
- Isolate metadata retrieval failures
- Preserve existing market intelligence functionality
- Preserve existing research project and task management

Automatic metadata retrieval would not require additional database schemas.

If manual resource management is implemented, optional resource fields may be added to the existing Project schema.

Manual resource management remains secondary to automatic resource discovery.

### SG-02: Web3 Wallet Authentication

Web3 wallet authentication may be implemented using Sign-In with Ethereum.

The proposed implementation would supplement existing email and password authentication.

Potential architectural considerations include:

- Wallet connection
- Server-generated authentication nonces
- Signed authentication messages
- Backend signature verification
- Domain and expiration validation
- Replay protection
- Wallet identity association
- Integration with existing JWT authentication

The final wallet authentication architecture must be evaluated before implementation.

No wallet authentication components or endpoints are currently implemented.

## Architectural Principles

- Separation of concerns
- Modular application design
- Reusable components
- RESTful communication
- Backend-enforced authorization
- Secure credential management
- Maintainability
- Incremental development
- External provider failure isolation
- Consistent application data contracts
- Responsive application design

## Architecture Constraints

The architecture prioritizes simplicity, maintainability, security, and completion of the core capstone requirements.

Current architectural constraints include:

- Capstone development time
- Free-tier hosting limitations
- External API rate limits
- External API usage quotas
- In-memory caching limitations
- Sequential project and task deletion
- Browser-based JWT storage
- Manual application testing

Additional architectural complexity will only be introduced when justified by application requirements.

## Architecture Implementation Status

As of December 9, 2026, the core three-tier architecture has been implemented and deployed.

The current application includes:

- Modular Express backend
- Component-based React frontend
- MongoDB Atlas persistent storage
- Three Mongoose schemas
- JWT authentication
- Ownership-based authorization
- Responsive application layouts
- Persistent theme preferences
- Authenticated CoinGecko integration
- DefiLlama protocol TVL integration
- External API request management
- Eight financial market intelligence metrics when available
- Independent frontend and backend deployment

Token Information and Research Resources and Web3 Wallet Authentication remain optional stretch goals.

## Related Documentation

- [Project Scope](project-scope.md)
- [Application Requirements](requirements.md)
- [Development Roadmap](development-roadmap.md)
- [Database Design](database-design.md)
- [REST API Documentation](api-design.md)
- [Design System](design-system.md)
- [Backend Testing](backend-testing.md)
- [Frontend Testing](frontend-testing.md)
- [Integration Testing](integration-testing.md)
- [GeckoTerminal Integration](geckoterminal-integration.md)
- [CoinGecko API Migration](coingecko-migration.md)
- [Expanded Market Intelligence](defillama-integration.md)
- [Deployment](deployment.md)
- [Project README](../README.md)
