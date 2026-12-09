# DeFi Sentinel — Database Design

## Overview

DeFi Sentinel uses MongoDB Atlas for persistent data storage and Mongoose for schema definition, validation, and database interaction.

The application maintains three primary collections:

- users
- projects
- tasks

These collections correspond to the three originally approved application schemas:

- User
- Project
- Task

The database stores user accounts, research projects, associated token identifiers, and research tasks.

External financial data is retrieved through backend services rather than persisted in separate database collections.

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

The diagram represents the logical application relationships.

MongoDB does not enforce relational foreign key constraints.

Mongoose ObjectId references identify related documents, while application logic validates ownership and related resource existence.

The diagram omits Mongoose internal metadata fields that are not part of the application's primary domain model.

## User Schema

Model file:

`backend/models/User.js`

Collection:

`users`

The User schema stores account information and authentication credentials.

### Schema Definition

| Field | Type | Required | Constraints |
| --- | --- | --- | --- |
| _id | ObjectId | Yes | Automatically generated |
| name | String | Yes | Trimmed |
| email | String | Yes | Unique, lowercase, trimmed, validated |
| password | String | Yes | Minimum eight characters before hashing, excluded from default queries |
| createdAt | Date | Automatic | Automatically generated |
| updatedAt | Date | Automatic | Automatically maintained |

### Validation and Security

- User names must be provided
- Email addresses must be valid and unique
- Email addresses are normalized to lowercase
- Leading and trailing whitespace is removed from names and email addresses
- Passwords must contain at least eight characters before hashing
- Registration validates the bcrypt password input length limit
- Passwords are hashed before being stored
- Password hashes are excluded from default model queries
- Password hashes must not be included in public API responses
- Password verification uses bcrypt

### Password Hashing

The User model uses Mongoose pre-save middleware to hash passwords.

Passwords are hashed using bcrypt with a cost factor of 12.

The model checks whether the password has been modified before hashing.

This prevents an existing password hash from being unnecessarily hashed again during unrelated document updates.

The model provides a password comparison method for authentication.

During login, the authentication controller explicitly retrieves the password hash for credential verification.

The password hash is not returned to the frontend.

### User Indexes

| Field | Index Type | Purpose |
| --- | --- | --- |
| _id | Unique primary index | Document identification |
| email | Unique index | Email uniqueness and authentication lookup |

The unique email index provides database-level uniqueness enforcement.

Mongoose unique configuration defines an index rather than a standalone validation rule.

The authentication controller also checks for existing email addresses during registration.

### Example User Document

```json
{
    "_id": "6756a1000000000000000001",
    "name": "Example Researcher",
    "email": "researcher@example.com",
    "password": "<bcrypt-password-hash>",
    "createdAt": "2026-12-09T12:00:00.000Z",
    "updatedAt": "2026-12-09T12:00:00.000Z"
}
```

This example is illustrative and does not represent an actual stored user account.

The password field represents a stored bcrypt hash rather than a plaintext password.

## Project Schema

Model file:

`backend/models/Project.js`

Collection:

`projects`

The Project schema stores research project information, ownership, and optional token identifiers.

### Schema Definition

| Field | Type | Required | Default | Constraints |
| --- | --- | --- | --- | --- |
| _id | ObjectId | Yes | Automatic | Automatically generated |
| owner | ObjectId | Yes | None | References User, indexed |
| name | String | Yes | None | Trimmed |
| description | String | No | Empty string | Trimmed |
| tokenSymbol | String | No | Empty string | Trimmed, uppercase |
| tokenAddress | String | No | Empty string | Trimmed |
| network | String | No | Empty string | Trimmed |
| createdAt | Date | Automatic | Automatic | Automatically generated |
| updatedAt | Date | Automatic | Automatic | Automatically maintained |

### Token Information

The Project schema maintains three optional token information fields.

| Field | Purpose |
| --- | --- |
| tokenSymbol | Identifies the token by its ticker symbol |
| tokenAddress | Identifies the token on its associated blockchain network |
| network | Identifies the associated blockchain network |

Token information can be entered manually or populated through token discovery.

The token discovery interface retrieves available token information from CoinGecko and populates the corresponding project form fields when a user selects a token.

The user must save the project to persist the selected token information.

Token selection does not automatically replace the project name or description.

The existing Project schema supports token discovery without requiring additional collections.

### Token Identification Strategy

A token symbol alone is not sufficient to uniquely identify a digital asset.

Different tokens may share the same ticker symbol.

The associated network and token contract address provide the primary identifiers used for external market data retrieval.

Token symbols provide a readable identifier within the research interface.

The application stores the token contract address as a string rather than imposing a single blockchain-specific address format.

This supports multiple blockchain networks without requiring a separate schema for each network.

The backend token endpoints validate network and token address request parameters before communicating with external providers.

The Project schema does not independently verify that a manually entered token exists on the specified network.

### Validation and Authorization

- Every project must belong to an existing authenticated user
- Every project must have a name
- Project ownership is assigned by the backend
- Users may only access and modify their own projects
- Project updates are restricted to supported fields
- Ownership cannot be reassigned through ordinary project updates
- Deleting a project must also remove its associated tasks
- Optional token fields may remain empty

The project controller enforces ownership-based authorization using the authenticated user's identifier.

### Supported Project Updates

The following fields may be updated through the project API:

- name
- description
- tokenSymbol
- tokenAddress
- network

The owner field is not included in the supported update fields.

Project updates do not allow clients to arbitrarily modify document ownership or internal database metadata.

### Project Indexes

| Field | Index Type | Purpose |
| --- | --- | --- |
| _id | Unique primary index | Document identification |
| owner | Standard index | Ownership-based project queries |

The owner index supports retrieval of projects belonging to the authenticated user.

### Example Project Document

```json
{
    "_id": "6756a2000000000000000001",
    "owner": "6756a1000000000000000001",
    "name": "Aave Market Intelligence",
    "description": "Research decentralized lending markets",
    "tokenSymbol": "AAVE",
    "tokenAddress": "0x7fc66500c84a76ad7e9c93437bfc5ac33e2ddae9",
    "network": "eth",
    "createdAt": "2026-12-09T12:05:00.000Z",
    "updatedAt": "2026-12-09T12:05:00.000Z"
}
```

This example illustrates the stored project structure using a supported token.

The document identifiers and timestamps are illustrative.

Financial metrics are not stored within the Project document.

## Task Schema

Model file:

`backend/models/Task.js`

Collection:

`tasks`

The Task schema stores individual research activities associated with a project.

### Schema Definition

| Field | Type | Required | Default | Constraints |
| --- | --- | --- | --- | --- |
| _id | ObjectId | Yes | Automatic | Automatically generated |
| project | ObjectId | Yes | None | References Project, indexed |
| title | String | Yes | None | Trimmed |
| description | String | No | Empty string | Trimmed |
| status | String | Yes | To Do | Supported status enum |
| createdAt | Date | Automatic | Automatic | Automatically generated |
| updatedAt | Date | Automatic | Automatic | Automatically maintained |

### Allowed Task Statuses

| Status | Description |
| --- | --- |
| To Do | Research activity has not been completed or started |
| In Progress | Research activity is currently underway |
| Done | Research activity has been completed |

New tasks default to To Do when no status is supplied.

Task statuses are restricted to the supported enum values.

### Validation and Authorization

- Every task must belong to an existing project
- Every task must have a title
- Task status must match an allowed value
- Task access is determined by parent project ownership
- Users must not access tasks belonging to another user's project
- Tasks must remain associated with their original parent projects
- Task updates are restricted to supported fields

The task controller verifies the authenticated user owns the parent project.

Individual task operations also verify the requested task belongs to the specified project.

### Supported Task Updates

The following fields may be updated through the task API:

- title
- description
- status

The project reference is not included in the supported update fields.

Tasks cannot be reassigned to another project through ordinary task updates.

### Task Indexes

| Field | Index Type | Purpose |
| --- | --- | --- |
| _id | Unique primary index | Document identification |
| project | Standard index | Project-based task queries |

The project index supports retrieval and deletion of tasks associated with a particular research project.

### Example Task Document

```json
{
    "_id": "6756a3000000000000000001",
    "project": "6756a2000000000000000001",
    "title": "Review protocol lending architecture",
    "description": "Evaluate the protocol's lending and borrowing mechanisms",
    "status": "In Progress",
    "createdAt": "2026-12-09T12:10:00.000Z",
    "updatedAt": "2026-12-09T12:10:00.000Z"
}
```

This example is illustrative and does not represent an actual stored task.

## Schema Relationships

### User to Project

Relationship: One-to-many

A user may own zero or more projects.

Each project belongs to exactly one user.

The Project schema references the User schema using a Mongoose ObjectId.

Relationship field:

`Project.owner`

The owner reference is assigned by the backend using the authenticated user's identifier.

### Project to Task

Relationship: One-to-many

A project may contain zero or more tasks.

Each task belongs to exactly one project.

The Task schema references the Project schema using a Mongoose ObjectId.

Relationship field:

`Task.project`

The project reference is assigned using the validated parent project identifier.

### User to Task

A user's access to tasks is determined indirectly through project ownership.

The Task schema does not maintain a separate user ownership field.

This avoids duplicating ownership information between Project and Task documents.

```mermaid
flowchart TD
    U[Authenticated User]
    P1[Owned Project A]
    P2[Owned Project B]
    T1[Research Task 1]
    T2[Research Task 2]
    T3[Research Task 3]

    U --> P1
    U --> P2
    P1 --> T1
    P1 --> T2
    P2 --> T3
```

The backend validates the relationship between the authenticated user, parent project, and requested task before allowing task access.

## Data Modeling Strategy

The application uses document references rather than embedding projects within users or tasks within projects.

This approach allows users, projects, and tasks to be managed as independent resources while maintaining their relationships.

### Benefits of Document References

- Supports independent project and task CRUD operations
- Simplifies ownership-based project queries
- Supports project-specific task retrieval
- Avoids storing growing project arrays within User documents
- Avoids storing growing task arrays within Project documents
- Reduces duplicated application information
- Supports the nested project and task REST API architecture

### Trade-offs

- Related documents require separate database operations
- Mongoose references do not automatically enforce referential integrity
- The backend must validate related resources
- The backend must manage dependent document deletion
- Additional database queries may be required to calculate research progress

The reference-based design is appropriate for the current application scope and research management workflow.

## Indexing Strategy

The application defines the following application-specific indexes:

| Collection | Field | Index Type | Purpose |
| --- | --- | --- | --- |
| users | email | Unique | Email uniqueness and authentication lookup |
| projects | owner | Standard | Ownership-based project retrieval |
| tasks | project | Standard | Project-based task retrieval |

MongoDB also maintains a unique _id index for each collection.

The indexes support the application's primary query patterns.

### User Queries

Typical user lookup:

```javascript
User.findOne({ email })
```

The unique email index supports authentication lookup and duplicate email prevention.

### Project Queries

Typical ownership-based project lookup:

```javascript
Project.findOne({
    _id: projectId,
    owner: userId
})
```

Project collection queries also filter by the authenticated user's identifier.

### Task Queries

Typical project-based task lookup:

```javascript
Task.find({
    project: projectId
})
```

Individual task operations include both the task identifier and parent project identifier.

These examples illustrate the application's query patterns.

The current documentation describes indexes configured through the Mongoose schemas. It does not represent a separate production index performance audit.

Additional compound indexes may be evaluated if application usage and query performance justify them.

## Data Integrity

Data integrity is maintained through schema validation, controller validation, database indexes, and ownership-based authorization.

### Schema Validation

Mongoose schemas define:

- Required fields
- Supported field types
- Default values
- String normalization
- Email validation
- Supported task status values
- Document references

### Controller Validation

Controllers validate application requests before performing database operations.

Validation includes:

- Required request fields
- Supported request field types
- Valid document identifiers
- Supported update fields
- Supported task statuses
- Parent project existence
- Resource ownership

Schema validation supplements controller validation.

### Referential Integrity

Mongoose ObjectId references identify related documents but do not automatically enforce foreign key constraints.

The application maintains relationships through backend validation.

Projects are created using the authenticated user's identifier.

Tasks are created only after validating access to the associated project.

Project and task relationship fields cannot be arbitrarily reassigned through ordinary update operations.

## Project Deletion and Dependent Tasks

Deleting a project requires removing its associated tasks.

The backend performs dependent task deletion before deleting the parent project.

```mermaid
flowchart TD
    R[Project Deletion Request]
    A{Authenticated User}
    O{Project Exists and Is Owned}
    T[Delete Associated Tasks]
    P[Delete Project]
    S[204 No Content]
    E[Return Appropriate Error]

    R --> A
    A -->|No| E
    A -->|Yes| O
    O -->|No| E
    O -->|Yes| T
    T --> P
    P --> S
```

The current implementation performs these operations sequentially.

Conceptual deletion sequence:

```javascript
await Task.deleteMany({
    project: projectId
})

await project.deleteOne()
```

This example illustrates the deletion strategy rather than reproducing the complete controller implementation.

### Deletion Limitations

The current deletion process does not use a MongoDB transaction.

If associated tasks are deleted successfully but parent project deletion fails, the project may remain without its previous tasks.

Concurrent operations may also require stronger coordination in a larger production system.

The application successfully removes dependent tasks during normal verified project deletion operations.

Future improvements may include:

- Transactional project and task deletion
- Stronger concurrency controls
- Automated referential integrity verification
- Database recovery procedures

These enhancements are not required for the current capstone implementation.

## Timestamps

All three schemas use the Mongoose timestamps option.

The timestamps option automatically maintains:

- createdAt
- updatedAt

The createdAt field identifies when a document was created.

The updatedAt field identifies when a document was last updated.

Timestamps support application data ordering and provide basic document lifecycle information.

Database timestamps are distinct from external financial data retrieval timestamps.

## Research Progress Calculation

Research progress is derived from task statuses.

The application does not persist a separate completion percentage within the Project schema.

The frontend calculates research progress using retrieved project task information.

Formula:

    Completion Percentage = Completed Tasks / Total Tasks * 100

The displayed percentage is rounded to a whole number.

Projects without tasks display zero percent completion.

### Example

| Task Status | Number of Tasks |
| --- | --- |
| To Do | 1 |
| In Progress | 1 |
| Done | 2 |
| Total | 4 |

Calculation:

    Completion Percentage = 2 / 4 * 100

Result:

    50%

Deriving progress from task statuses avoids storing duplicated completion information that could become inconsistent with the underlying task records.

## External Market Data

External financial information is not persisted in the core database.

The Project schema stores the identifiers necessary to retrieve associated token information.

The backend retrieves available financial data using the associated token network and contract address.

### CoinGecko Integration

The authenticated CoinGecko On-chain API provides:

- Token discovery information
- Token prices
- Token price changes
- Market capitalization
- Fully diluted valuation
- Liquidity pool information
- Pool trading volume
- Available CoinGecko coin identifiers

The original public GeckoTerminal integration was replaced with authenticated CoinGecko API access.

The migration did not require database schema changes.

### DefiLlama Integration

DefiLlama provides protocol-level total value locked.

The backend uses the available CoinGecko coin identifier to identify an associated protocol.

Protocol information and TVL are retrieved when needed.

Protocol identifiers and TVL values are not persisted in the Project schema.

### Derived Financial Metrics

The backend calculates the Market Cap / TVL ratio when valid financial values are available.

The calculated ratio is returned to the frontend as part of the market intelligence response.

The ratio is not persisted in MongoDB.

### External Data Storage Strategy

| Data | Storage Strategy |
| --- | --- |
| User Account Information | MongoDB |
| Password Hashes | MongoDB |
| Research Project Information | MongoDB |
| Project Token Symbol | MongoDB |
| Project Token Address | MongoDB |
| Project Token Network | MongoDB |
| Research Tasks | MongoDB |
| Task Statuses | MongoDB |
| Research Progress | Derived from task information |
| Token Prices | External API and temporary backend cache |
| Price Changes | External API and temporary backend cache |
| Market Capitalization | External API and temporary backend cache |
| Fully Diluted Valuation | External API and temporary backend cache |
| Protocol TVL | External API and temporary backend cache |
| Pool Liquidity | External API and temporary backend cache |
| Pool Trading Volume | External API and temporary backend cache |
| Market Cap / TVL Ratio | Calculated by backend |
| CoinGecko Coin Identifier | Retrieved from external token information |
| Protocol Identifier | Resolved through backend service |

### Benefits

- Retains the approved three-schema architecture
- Avoids unnecessary financial data duplication
- Avoids maintaining historical financial records outside the project scope
- Reduces database storage requirements
- Separates research management data from external provider data
- Preserves core application functionality during external API failures

### Limitations

- External financial information depends on provider availability
- Financial information may be cached or delayed
- Historical market data is not stored
- Cached provider responses are lost during backend restarts
- The application does not maintain historical snapshots of token valuations or protocol TVL

External provider caching is implemented in backend process memory rather than MongoDB.

Detailed external data architecture is documented in [Application Architecture](architecture.md).

## Client-Side Storage

The application uses browser localStorage for selected client-side application information.

| Information | Storage Location |
| --- | --- |
| Authentication Token | Browser localStorage |
| Theme Preference | Browser localStorage |
| User Account Records | MongoDB |
| Research Projects | MongoDB |
| Research Tasks | MongoDB |

JWTs are generated by the backend and returned following successful authentication.

The current implementation does not maintain a separate database collection for authentication sessions or issued JWTs.

Logout removes the stored client-side authentication token.

Theme preferences are maintained locally rather than persisted within the User schema.

Client-side storage is not a substitute for backend authentication or authorization.

## Database Configuration

The application connects to MongoDB Atlas through Mongoose.

Database configuration is maintained in:

`backend/config/db.js`

The database connection string is supplied through the server-side environment variable:

`MONGODB_URI`

The application uses the following database:

`defi-sentinel`

The database connection string must identify the intended application database.

Database credentials must not be included in frontend source code or committed to version control.

### Production Configuration

The deployed backend connects to MongoDB Atlas using its configured production environment variables.

During production deployment, the database connection string required correction to explicitly identify the defi-sentinel database.

Without the intended database name, the application attempted to access the default test database, where the configured database user did not have the necessary permissions.

Correcting the database connection string resolved the production registration failure.

Database permissions did not need to be expanded to the unintended database.

Deployment details are documented in [Deployment](deployment.md).

## Database Security

Database security measures include:

- Server-side database credentials
- Environment-based configuration
- Password hashing with bcrypt
- Unique email indexing
- Backend-enforced authentication
- Backend-enforced resource ownership
- Restricted project and task update fields
- Validation of related resource identifiers
- Exclusion of password hashes from default queries
- Controlled application error responses

The frontend does not communicate directly with MongoDB Atlas.

All database access is performed through the backend application.

Database security is supported by MongoDB Atlas access controls and application-level authorization.

## Database Design Decisions

### DD-01: Maintain Three Primary Schemas

Decision:

Maintain User, Project, and Task as the primary database schemas.

Rationale:

- Preserves the approved capstone architecture
- Supports the core research management requirements
- Avoids unnecessary database complexity
- Supports additional token research functionality through existing project fields

### DD-02: Use Document References

Decision:

Use ObjectId references between users, projects, and tasks.

Rationale:

- Supports independent CRUD operations
- Supports ownership-based queries
- Avoids unbounded embedded document arrays
- Maintains clear application resource relationships

### DD-03: Store Token Identifiers Rather Than Financial Data

Decision:

Store token symbol, token contract address, and network within Project documents.

Retrieve financial data from external providers when needed.

Rationale:

- Avoids storing frequently changing financial information
- Preserves the three-schema database architecture
- Supports multiple blockchain networks
- Reduces unnecessary database storage

### DD-04: Derive Research Progress

Decision:

Calculate research progress from persisted task statuses.

Rationale:

- Avoids duplicated completion information
- Reduces the risk of inconsistent progress values
- Reflects current task completion state

### DD-05: Enforce Ownership Through Project Relationships

Decision:

Store ownership within Project documents and determine task access through parent project ownership.

Rationale:

- Avoids duplicating user ownership within Task documents
- Supports nested project and task API routes
- Maintains consistent resource authorization

### DD-06: Use Application-Managed Dependent Deletion

Decision:

Delete associated tasks before deleting a parent project.

Rationale:

- Maintains expected project deletion behavior
- Avoids leaving associated tasks during normal successful deletion
- Supports the current reference-based database architecture

Trade-off:

The current implementation does not provide transactional guarantees across the dependent deletion operations.

### DD-07: Index Primary Query Fields

Decision:

Define indexes for user email, project owner, and task project references.

Rationale:

- Supports email uniqueness
- Supports authentication lookup
- Supports ownership-based project retrieval
- Supports project-specific task retrieval

## Future Considerations

The following database enhancements are proposed and have not been implemented.

### SG-01: Token Information and Research Resources

Automatic token metadata retrieval may provide access to:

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

Automatic metadata retrieval would use external provider information associated with the selected token.

Automatically retrieved resource links would not require an additional database schema.

Available metadata could be temporarily cached using backend external API request management.

The existing Project token identifiers would remain the primary persisted information used to initiate token metadata retrieval.

#### Optional Manual Resource Management

If manual resource management is implemented, optional fields may be added to the existing Project schema.

Potential fields include:

| Proposed Field | Type | Purpose |
| --- | --- | --- |
| whitepaperUrl | String | User-supplied whitepaper URL |
| documentationUrl | String | User-supplied protocol documentation URL |
| websiteUrl | String | User-supplied project website URL |

These field names and types are illustrative and are not finalized schema definitions.

Any implementation must:

- Preserve compatibility with existing Project documents
- Validate external resource URLs
- Restrict resource updates to authorized project owners
- Distinguish manually supplied resources from automatically retrieved resources
- Support removal of manually supplied resources
- Preserve existing project and task functionality

No manual research resource fields currently exist in the implemented Project schema.

Automatic resource discovery takes precedence over manual resource persistence.

### SG-02: Web3 Wallet Authentication

Web3 wallet authentication may require additional User schema fields and authentication-related storage.

Potential considerations include:

- Wallet address association
- Wallet address uniqueness
- Authentication nonce storage
- Nonce expiration
- Replay protection
- Integration with existing user accounts

The final data model must be evaluated before implementing wallet authentication.

No wallet authentication fields currently exist in the User schema.

### Additional Database Enhancements

Future development may also consider:

- Transactional dependent document deletion
- Additional query indexes
- Database query performance monitoring
- Persistent user preferences
- Authentication session management
- Stronger concurrency controls
- Historical financial data storage if required by future research functionality

These enhancements are outside the current implemented database scope.

## Database Implementation Status

As of December 9, 2026, the application maintains the three originally approved Mongoose schemas.

| Model | Collection | Status |
| --- | --- | --- |
| User | users | Implemented |
| Project | projects | Implemented |
| Task | tasks | Implemented |

The implemented database supports:

- User registration
- Secure password storage
- User authentication
- Ownership-based project management
- Associated token information
- Research task management
- Task status management
- Research progress calculation
- Dependent task deletion
- Persistent application data
- Production MongoDB Atlas connectivity

Token discovery, authenticated CoinGecko access, and DefiLlama integration were implemented without introducing additional database schemas.

Token Information and Research Resources and Web3 Wallet Authentication remain optional stretch goals.

## Related Documentation

- [Project Scope](project-scope.md)
- [Application Requirements](requirements.md)
- [Application Architecture](architecture.md)
- [REST API Documentation](api-design.md)
- [Development Roadmap](development-roadmap.md)
- [Backend Testing](backend-testing.md)
- [Integration Testing](integration-testing.md)
- [Deployment](deployment.md)
- [CoinGecko API Migration](coingecko-migration.md)
- [Expanded Market Intelligence](defillama-integration.md)
- [Project README](../README.md)
