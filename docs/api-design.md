# DeFi Sentinel — REST API Design

## Overview

The DeFi Sentinel backend will expose a RESTful API using
Express.js. The frontend will communicate with the API
through HTTP requests using Axios.

The API will use JSON for request and response bodies.

## Base URL

Local development:

http://localhost:3001/api

Production:

To be established during deployment.

## Authentication

Protected endpoints will require a valid JSON Web Token
(JWT) in the Authorization header.

```http
Authorization: Bearer <token>
```

The backend will verify the token before processing
protected requests. Tokens are signed using HS256 and expire
after 24 hours.

Authentication establishes user identity. Authorization
determines whether the authenticated user has permission
to access a requested resource.

## API Endpoints

### Authentication

| Method | Endpoint | Protected | Description |
| --- | --- | --- | --- |
| POST | /api/auth/register | No | Register a user |
| POST | /api/auth/login | No | Authenticate a user |
| GET | /api/auth/me | Yes | Retrieve authenticated user profile |

### Projects

| Method | Endpoint | Protected | Description |
| --- | --- | --- | --- |
| POST | /api/projects | Yes | Create a project |
| GET | /api/projects | Yes | Retrieve user's projects |
| GET | /api/projects/:projectId | Yes | Retrieve a project |
| PATCH | /api/projects/:projectId | Yes | Update a project |
| DELETE | /api/projects/:projectId | Yes | Delete a project |

### Tasks

| Method | Endpoint | Protected | Description |
| --- | --- | --- | --- |
| POST | /api/projects/:projectId/tasks | Yes | Create a task |
| GET | /api/projects/:projectId/tasks | Yes | Retrieve project tasks |
| GET | /api/projects/:projectId/tasks/:taskId | Yes | Retrieve a task |
| PATCH | /api/projects/:projectId/tasks/:taskId | Yes | Update a task |
| DELETE | /api/projects/:projectId/tasks/:taskId | Yes | Delete a task |

## Request and Response Examples

### Register a User

POST /api/auth/register

Request body:

```json
{
    "name": "Demo User",
    "email": "demo@example.com",
    "password": "ExamplePassword123!"
}
```

Successful response: 201 Created

```json
{
    "message": "User registered successfully"
}
```

### Log In

POST /api/auth/login

Request body:

```json
{
    "email": "demo@example.com",
    "password": "ExamplePassword123!"
}
```

Successful response: 200 OK

```json
{
    "message": "Login successful",
    "token": "<jwt>",
    "user": {
        "id": "<userId>",
        "name": "Demo User",
        "email": "demo@example.com"
    }
}
```

Password hashes must never be returned in API responses.

### Retrieve the Authenticated User

GET /api/auth/me

Authentication: Required

Request body: None

Successful response: 200 OK

```json
{
    "user": {
        "id": "<userId>",
        "name": "Demo User",
        "email": "demo@example.com"
    }
}
```

Missing or invalid authentication returns 401 Unauthorized.

### Create a Research Project

POST /api/projects

Request body:

```json
{
    "name": "Chainlink Research",
    "description": "Evaluate Chainlink token fundamentals",
    "tokenSymbol": "LINK",
    "tokenAddress": "0x514910771AF9Ca656af840dff83E8264EcF986CA",
    "network": "eth"
}
```

Successful response: 201 Created

```json
{
    "_id": "<projectId>",
    "owner": "<userId>",
    "name": "Chainlink Research",
    "description": "Evaluate Chainlink token fundamentals",
    "tokenSymbol": "LINK",
    "tokenAddress": "0x514910771AF9Ca656af840dff83E8264EcF986CA",
    "network": "eth"
}
```

Project ownership will be assigned by the backend using
the authenticated user's identity.

### Retrieve Research Projects

GET /api/projects

Successful response: 200 OK

Returns an array of projects belonging to the authenticated
user.

An empty array will be returned when the user has no projects.

### Retrieve a Research Project

GET /api/projects/:projectId

Successful response: 200 OK

Returns the requested project if it belongs to the
authenticated user.

### Update a Research Project

PATCH /api/projects/:projectId

Request body:

```json
{
    "description": "Evaluate token fundamentals and adoption"
}
```

Successful response: 200 OK

Returns the updated project.

Project ownership cannot be modified through this endpoint.

### Delete a Research Project

DELETE /api/projects/:projectId

Successful response: 204 No Content

Deleting a project will also remove its associated tasks.

### Create a Research Task

POST /api/projects/:projectId/tasks

Request body:

```json
{
    "title": "Review tokenomics",
    "description": "Evaluate token supply and distribution",
    "status": "To Do"
}
```

Successful response: 201 Created

```json
{
    "_id": "<taskId>",
    "project": "<projectId>",
    "title": "Review tokenomics",
    "description": "Evaluate token supply and distribution",
    "status": "To Do"
}
```

The project reference will be assigned by the backend
using the project identifier in the request URL.

### Retrieve Research Tasks

GET /api/projects/:projectId/tasks

Successful response: 200 OK

Returns an array of tasks associated with the requested
project.

An empty array will be returned when the project has no tasks.

### Retrieve a Research Task

GET /api/projects/:projectId/tasks/:taskId

Successful response: 200 OK

Returns the requested task if it belongs to the specified
project and the authenticated user owns that project.

### Update a Research Task

PATCH /api/projects/:projectId/tasks/:taskId

Request body:

```json
{
    "status": "In Progress"
}
```

Successful response: 200 OK

Returns the updated task.

Allowed status values:

- To Do
- In Progress
- Done

The associated project cannot be modified through this endpoint.

### Delete a Research Task

DELETE /api/projects/:projectId/tasks/:taskId

Successful response: 204 No Content

## HTTP Status Codes

| Status Code | Meaning | Usage |
| --- | --- | --- |
| 200 | OK | Successful retrieval, login, or update |
| 201 | Created | Successful resource creation |
| 204 | No Content | Successful deletion |
| 400 | Bad Request | Invalid request data or identifiers |
| 401 | Unauthorized | Missing or invalid authentication |
| 404 | Not Found | Resource does not exist or is inaccessible |
| 409 | Conflict | Duplicate email address |
| 500 | Internal Server Error | Unexpected server failure |

## Error Response Format

Error responses will use a consistent JSON structure.

```json
{
    "message": "Resource not found"
}
```

Internal server errors must not expose sensitive application
information, database credentials, or stack traces to clients.

## Request Validation

The backend will validate:

- Required fields
- Email addresses
- Password requirements
- MongoDB ObjectId values
- Task status values
- Permitted update fields
- Resource relationships
- Resource ownership

Client-side validation will improve usability but will not
replace backend validation.

## Authorization Strategy

### Project Authorization

Project queries will be restricted using both the requested
project identifier and the authenticated user's identifier.

Users must not access, update, or delete projects belonging
to other users.

### Task Authorization

Before performing a task operation, the backend must verify:

1. The requested project exists
2. The authenticated user owns the project
3. The requested task belongs to the specified project,
   when applicable

Task ownership will be determined through project ownership.

Resources that do not exist or are not accessible to the
authenticated user will return a 404 response.

## Logout

Logout will be handled by the frontend.

The frontend will remove the stored JWT and clear the
authentication state before redirecting the user to the
login page.

Removing a JWT from the client does not invalidate an
already-issued token. Tokens will have an expiration time.

## Additional Functionality

The following endpoints are proposed for future
GeckoTerminal API integration.

| Method | Endpoint | Protected | Description |
| --- | --- | --- | --- |
| GET | /api/tokens/search | Yes | Search for DeFi tokens |
| GET | /api/tokens/:network/:tokenAddress | Yes | Retrieve token market data |

These endpoints will be finalized after reviewing the
GeckoTerminal API documentation.

## API Design Principles

- Resource-oriented endpoint naming
- Consistent HTTP methods
- Appropriate HTTP status codes
- Consistent JSON responses
- Stateless authentication
- Backend-enforced authorization
- Server-side request validation
- Secure error handling
- Separation of concerns

## Implementation Notes

This document represents the proposed API contract.

Endpoint names, response structures, and validation rules
will be reviewed against the existing TaskMaster API
before implementation.

The documentation will be updated to reflect the final
implemented API.
