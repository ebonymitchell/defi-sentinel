# DeFi Sentinel — Application Requirements

## Functional Requirements

### FR-01: User Registration

- Users must be able to create an account
- Email addresses must be unique
- Passwords must be hashed before being stored
- Invalid registration requests must return appropriate errors

### FR-02: User Authentication

- Users must be able to log in using their credentials
- Valid credentials must result in a JWT
- Invalid credentials must return an appropriate error
- Protected endpoints must require a valid JWT
- Users must be able to log out

### FR-03: Research Project Management

- Users must be able to create research projects
- Users must be able to view their own research projects
- Users must be able to view individual project details
- Users must be able to update their research projects
- Users must be able to delete their research projects
- Projects must support basic token information
- Users must not be able to access another user's projects

### FR-04: Research Task Management

- Users must be able to create tasks within a research project
- Users must be able to view tasks associated with a project
- Users must be able to update task titles and descriptions
- Users must be able to update task status
- Users must be able to delete tasks
- Tasks must belong to an existing project
- Users must not be able to access tasks belonging to another user's project

### FR-05: Task Status Management

Tasks must support the following statuses:

- To Do
- In Progress
- Done

New tasks will default to To Do.

### FR-06: Research Dashboard

- Users must be able to view their research projects
- Users must be able to navigate to individual projects
- Users must be able to create new research projects
- The dashboard must display an appropriate empty state when no projects exist

### FR-07: Application Navigation

- Users must be able to navigate between application pages
- Unauthenticated users must be redirected away from protected pages
- Authenticated users must be able to access their dashboard
- Navigation must support desktop and mobile devices

### FR-08: Theme Management

- Users must be able to switch between light and dark mode
- The selected theme must apply throughout the application
- Theme preferences must persist across browser sessions
- The initial theme must respect the user's system preference
- Both themes must maintain accessible color contrast
- Application functionality must remain consistent across themes

## Non-Functional Requirements

### NFR-01: Security

- Passwords must be hashed using bcrypt
- Authentication must use JWT
- Authorization must be enforced on the backend
- Sensitive environment variables must not be committed to GitHub
- Database credentials and JWT secrets must remain server-side
- API requests must be validated
- Production communication must use HTTPS

### NFR-02: Maintainability

- Backend code must follow a modular architecture
- Frontend code must use reusable React components
- Application responsibilities must be separated
- Variables and functions must use descriptive names
- Code must include meaningful comments where appropriate
- Frontend code must pass Oxlint checks

### NFR-03: Usability

- The application must provide intuitive navigation
- Forms must provide meaningful validation feedback
- Asynchronous operations must display appropriate loading states
- Failed operations must display meaningful error messages
- Empty collections must display appropriate empty states

### NFR-04: Responsiveness

- The application must support desktop, tablet, and mobile devices
- Navigation, forms, and content must adapt to different screen sizes

### NFR-05: Data Integrity

- Required fields must be validated
- User email addresses must be unique
- Projects must reference valid users
- Tasks must reference valid projects
- Deleting a project must not leave orphaned tasks

### NFR-06: Deployment

- The backend must be deployed as a Render Web Service
- The frontend must be deployed as a Render Static Site
- MongoDB Atlas must provide persistent database storage
- Production environment variables must be configured
- The deployed frontend must communicate with the deployed backend

### NFR-07: Version Control and Documentation

- The repository must contain at least 30 meaningful commits
- Commit messages must be concise and descriptive
- Project documentation must be maintained throughout development
- Wireframes, diagrams, and development references must be included
- The README must include setup instructions, API documentation, and deployment URLs

## User Stories and Acceptance Criteria

### US-01: Create an Account

As a new user, I want to create an account so that I can manage my research projects.

Acceptance criteria:

- Valid registration information creates an account
- Duplicate email addresses are rejected
- Invalid input produces an appropriate error
- Passwords are not stored in plaintext

### US-02: Log In

As a registered user, I want to log in so that I can access my research dashboard.

Acceptance criteria:

- Valid credentials grant access
- Invalid credentials are rejected
- Unauthenticated users cannot access protected resources

### US-03: Create a Research Project

As a researcher, I want to create a project so that I can organize my token research.

Acceptance criteria:

- A project can be created with valid information
- The project is associated with the authenticated user
- The project appears on the user's dashboard

### US-04: Manage Research Projects

As a researcher, I want to view, update, and delete my projects so that I can maintain my research.

Acceptance criteria:

- Users can view their own projects
- Project updates persist in the database
- Deleted projects are removed
- Associated tasks are removed when a project is deleted
- Unauthorized project access is rejected

### US-05: Manage Research Tasks

As a researcher, I want to create and manage tasks so that I can organize my research activities.

Acceptance criteria:

- Tasks can be created within an existing project
- Tasks can be viewed, updated, and deleted
- Changes persist in the database
- Unauthorized task access is rejected

### US-06: Track Research Progress

As a researcher, I want to update task statuses so that I can track my research progress.

Acceptance criteria:

- New tasks default to To Do
- Tasks can be moved to In Progress or Done
- Updated statuses persist in the database
- Invalid statuses are rejected

### US-07: Log Out

As an authenticated user, I want to log out so that I can end my session.

Acceptance criteria:

- Client-side authentication state is cleared
- Stored client-side authentication tokens are removed
- The user is redirected to the login page
- Protected pages are no longer accessible through the logged-out client

## Additional Functionality

The following requirements will be addressed after the core application is complete.

### AF-01: Token Search

- Users can search for DeFi tokens using the GeckoTerminal API
- Search results display relevant token information
- Failed searches display appropriate error messages

### AF-02: Token Market Data

- Users can view token prices
- Users can view liquidity data
- Users can view 24-hour trading volume
- Unavailable market data is handled gracefully

## Stretch Goal

### SG-01: Web3 Wallet Authentication

- Users may authenticate using a compatible Web3 wallet
- Wallet ownership must be verified through a signed message
- Authentication must protect against signature replay
- Wallet authentication must not replace the required authentication system

## Requirement Priorities

- Functional requirements: Required
- Non-functional requirements: Required
- User stories and acceptance criteria: Required
- Additional functionality: Optional
- Stretch goal: Optional

Core requirements must be completed and tested before additional functionality or stretch goals are implemented.