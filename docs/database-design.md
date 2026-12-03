# DeFi Sentinel — Database Design

## Overview

DeFi Sentinel will use MongoDB Atlas for persistent data storage
and Mongoose for schema definition, validation, and database
interaction.

The application will maintain three primary collections:

- users
- projects
- tasks

## Entity Relationship Diagram

```mermaid
erDiagram
    USER ||--o{ PROJECT : owns
    PROJECT ||--o{ TASK : contains

    USER {
        ObjectId _id PK
        String name
        String email UK
        String password
        Date createdAt
        Date updatedAt
    }

    PROJECT {
        ObjectId _id PK
        ObjectId owner FK
        String name
        String description
        String tokenSymbol
        String tokenAddress
        String network
        Date createdAt
        Date updatedAt
    }

    TASK {
        ObjectId _id PK
        ObjectId project FK
        String title
        String description
        String status
        Date createdAt
        Date updatedAt
    }
```

## User Schema

The User schema stores account information and authentication
credentials.

| Field | Type | Required | Constraints |
| --- | --- | --- | --- |
| _id | ObjectId | Yes | Automatically generated |
| name | String | Yes | Trimmed |
| email | String | Yes | Unique, lowercase, trimmed |
| password | String | Yes | Hashed using bcrypt |
| createdAt | Date | Yes | Automatically generated |
| updatedAt | Date | Yes | Automatically maintained |

### Validation and Security

- Email addresses must be valid and unique
- Passwords must contain at least eight characters before hashing
- Passwords must be hashed before being stored
- Password hashes must not be included in API responses
- Password verification will use bcrypt

## Project Schema

The Project schema stores research project information,
ownership, and optional token identifiers.

| Field | Type | Required | Constraints |
| --- | --- | --- | --- |
| _id | ObjectId | Yes | Automatically generated |
| owner | ObjectId | Yes | References User |
| name | String | Yes | Trimmed |
| description | String | No | Trimmed |
| tokenSymbol | String | No | Trimmed |
| tokenAddress | String | No | Trimmed |
| network | String | No | Trimmed |
| createdAt | Date | Yes | Automatically generated |
| updatedAt | Date | Yes | Automatically maintained |

### Token Information

- tokenSymbol identifies the token by its ticker symbol
- tokenAddress identifies the token on its blockchain network
- network identifies the associated blockchain network

Token information will initially be entered manually.

These fields will support future GeckoTerminal API integration
without requiring changes to the core database architecture.

### Validation and Authorization

- Every project must belong to an existing user
- Every project must have a name
- Project ownership must be assigned by the backend
- Users may only access and modify their own projects
- Deleting a project must also remove its associated tasks

## Task Schema

The Task schema stores individual research activities
associated with a project.

| Field | Type | Required | Constraints |
| --- | --- | --- | --- |
| _id | ObjectId | Yes | Automatically generated |
| project | ObjectId | Yes | References Project |
| title | String | Yes | Trimmed |
| description | String | No | Trimmed |
| status | String | Yes | Enum, defaults to To Do |
| createdAt | Date | Yes | Automatically generated |
| updatedAt | Date | Yes | Automatically maintained |

### Allowed Task Statuses

- To Do
- In Progress
- Done

### Validation and Authorization

- Every task must belong to an existing project
- Every task must have a title
- Task status must match an allowed value
- Task access must be determined by project ownership
- Users must not access tasks belonging to another user's project

## Schema Relationships

### User to Project

Relationship: One-to-many

A user may own zero or more projects.

Each project belongs to exactly one user.

The Project schema will reference the User schema using
a Mongoose ObjectId.

### Project to Task

Relationship: One-to-many

A project may contain zero or more tasks.

Each task belongs to exactly one project.

The Task schema will reference the Project schema using
a Mongoose ObjectId.

## Data Modeling Strategy

The application will use document references rather than
embedding projects within users or tasks within projects.

This approach allows users, projects, and tasks to be managed
as independent resources while maintaining their relationships.

Mongoose references do not automatically enforce referential
integrity. The backend must validate related resources and
manage dependent document deletion.

## Indexing Strategy

The following indexes are planned:

- User.email: unique index
- Project.owner: index for ownership-based queries
- Task.project: index for project-based task queries

## Data Integrity

- Required fields will be validated
- Duplicate email addresses will be rejected
- Related documents must exist before references are assigned
- Invalid task statuses will be rejected
- Associated tasks must be removed when a project is deleted
- Ownership fields must not be arbitrarily modified by clients

## Timestamps

All three schemas will use the Mongoose timestamps option
to automatically maintain createdAt and updatedAt fields.

## External Market Data

Token prices, liquidity, and trading volume will not be
persisted in the core database.

If GeckoTerminal integration is implemented, market data
will be retrieved from the external API when needed.

The core application will remain functional without
external market data.

## Future Considerations

Web3 wallet authentication may require additional User
schema fields and authentication-related storage.

These changes will only be considered after the core
application requirements have been satisfied.