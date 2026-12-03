# DeFi Sentinel — Application Architecture

## Architecture Overview

DeFi Sentinel follows a three-tier architecture that separates the
presentation layer, application layer, and data layer.

The frontend and backend are maintained in separate directories
within a single GitHub repository.

## Architecture Diagram

```mermaid
flowchart TD
    U[User] --> F[React Frontend]
    F <-->|HTTP / REST API / JSON| B[Express Backend]
    B <-->|Mongoose| D[(MongoDB Atlas)]
    B <-.->|Future Integration| G[GeckoTerminal API]
```

## Presentation Layer

The presentation layer is responsible for the user interface
and client-side application behavior.

Technologies:

- React
- Vite
- React Router
- Axios
- Context API
- CSS

Responsibilities:

- Render application pages and components
- Manage user interactions
- Manage client-side authentication state
- Handle client-side navigation
- Send HTTP requests to the backend
- Display application data
- Handle loading, error, and empty states

## Application Layer

The application layer is responsible for business logic,
authentication, authorization, and API operations.

Technologies:

- Node.js
- Express.js
- Mongoose
- bcrypt
- JSON Web Tokens
- dotenv
- CORS

Responsibilities:

- Process incoming HTTP requests
- Validate request data
- Register and authenticate users
- Generate and verify JWTs
- Enforce ownership-based authorization
- Perform project and task CRUD operations
- Communicate with the database
- Return appropriate HTTP responses

## Data Layer

The data layer is responsible for persistent application storage.

Technologies:

- MongoDB Atlas
- Mongoose

The application will maintain three primary models:

- User
- Project
- Task

Mongoose will provide schema definitions, data validation,
and database interaction.

## Backend Architecture

The backend will follow a modular architecture.

### Routes

Define REST API endpoints and connect incoming requests
to the appropriate middleware and controllers.

### Controllers

Handle request processing, application logic, and responses.

### Models

Define database schemas, validation rules, and relationships.

### Middleware

Handle reusable request-processing functionality, including
authentication and error handling.

### Configuration

Manage database connections and application configuration.

### Services

Handle external API communication when additional
functionality is implemented.

## Frontend Architecture

The frontend will use a component-based architecture.

### Pages

Represent individual application views.

### Components

Provide reusable user interface elements.

### Context

Manage shared application state, including authentication.

### Hooks

Provide reusable stateful logic where appropriate.

### Services

Manage HTTP communication with the backend API.

## Proposed Directory Structure

```text
defi-sentinel/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── .env
│   ├── index.js
│   ├── package.json
│   └── package-lock.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env
│   ├── package.json
│   └── vite.config.js
├── docs/
├── .gitignore
└── README.md
```

## Request Lifecycle

```mermaid
sequenceDiagram
    participant U as User
    participant F as React Frontend
    participant R as Express Router
    participant M as Middleware
    participant C as Controller
    participant D as MongoDB

    U->>F: Perform an action
    F->>R: Send HTTP request with JWT
    R->>M: Validate authentication

    alt Valid authentication
        M->>C: Forward request
        C->>D: Authorized database operation
        D-->>C: Return result
        C-->>F: HTTP response with JSON
        F-->>U: Update user interface
    else Invalid authentication
        M-->>F: 401 Unauthorized
        F-->>U: Display error or redirect
    end
```

## Authentication and Authorization

Authentication verifies the identity of a user.

Authorization determines which resources an authenticated
user is permitted to access.

The application will use bcrypt for password hashing
and JWTs for authentication.

Protected requests will include a JWT in the Authorization
header using the Bearer authentication scheme.

The backend will verify the token and enforce resource
ownership before allowing access to projects or tasks.

Frontend route protection will improve the user experience,
but backend authorization will remain the primary security
control.

## Environment Configuration

Environment variables will separate application configuration
from source code.

Backend environment variables will include:

- PORT
- MONGODB_URI
- JWT_SECRET
- FRONTEND_URL

Frontend environment variables will include:

- VITE_API_URL

Sensitive credentials will remain on the backend.

Environment files will be excluded from version control.

## Deployment Architecture

```mermaid
flowchart TD
    U[User Browser]
    F[Render Static Site]
    B[Render Web Service]
    D[(MongoDB Atlas)]

    U -->|HTTPS| F
    U <-->|HTTPS / REST API| B
    B <-->|Database Connection| D
```

The frontend and backend will be deployed independently
using Render.

MongoDB Atlas will provide persistent database storage.

## Additional Functionality

After completing the core application, GeckoTerminal may
be integrated through a dedicated backend service.

The backend will retrieve external market data and return
the relevant information to the frontend.

Web3 wallet authentication remains an optional stretch goal.

Neither integration will be required for core application
functionality.

## Architectural Principles

- Separation of concerns
- Modular application design
- Reusable components
- RESTful communication
- Backend-enforced authorization
- Secure credential management
- Maintainability
- Incremental development

## Architecture Constraints

The architecture prioritizes simplicity, maintainability,
security, and completion of the core capstone requirements.

Additional architectural complexity will only be introduced
when justified by application requirements.
