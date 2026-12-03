# DeFi Sentinel — Project Scope

## Project Overview

DeFi Sentinel is a full-stack MERN application designed to help users organize and manage decentralized finance (DeFi) token research projects and tasks.

The application builds upon the core functionality of Pro-Tasker while introducing DeFi-specific functionality through additional token information and planned market data integration.

## Project Objective

Build a secure, responsive research management application that satisfies the core requirements of the Pro-Tasker capstone while aligning with blockchain and decentralized finance research.

Development will prioritize core application functionality before introducing additional features.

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

The application will maintain three primary Mongoose schemas.

### User

Stores user account information and authentication credentials.

Responsibilities:

- User identification
- Account information
- Password storage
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

## Additional Functionality

### GeckoTerminal API Integration

After completing the core application requirements, the application may integrate the GeckoTerminal API to provide additional DeFi market data.

Planned functionality:

- Search for DeFi tokens
- Retrieve token prices
- Retrieve liquidity data
- Retrieve 24-hour trading volume
- Display market data within the application
- Handle external API errors and unavailable data

Market data will be retrieved from the external API rather than maintained as a separate database schema.

## Stretch Goal

### Web3 Wallet Authentication

If time permits, the application may incorporate Web3 wallet authentication using Sign-In with Ethereum (SIWE).

This functionality will supplement, rather than replace, the required authentication system.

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

### Backend

- Node.js
- Express.js
- Mongoose
- MongoDB Atlas
- JWT
- bcrypt
- dotenv
- CORS
- Nodemon

### External API

- GeckoTerminal API (additional functionality)

### Deployment

- Render
- MongoDB Atlas

### Development and Version Control

- Visual Studio Code
- Git
- GitHub

## Development Priorities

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

- Integrate GeckoTerminal API
- Implement token search
- Display token market data
- Test external API integration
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

The repository will contain documentation supporting the planning, development, and presentation of the application.

Documentation will include:

- Project scope
- Functional and non-functional requirements
- User stories and acceptance criteria
- Development roadmap
- Application architecture
- Database relationship diagrams
- UI wireframes
- REST API documentation
- Technical decisions
- Development references
- Presentation notes

All wireframes, diagrams, and references used during development will be included in the repository.

## Version Control

The project will maintain a minimum of 30 meaningful Git commits.

Commits will represent incremental development progress, including:

- Project initialization
- Planning and documentation
- Application configuration
- Feature implementation
- Testing and debugging
- Deployment
- Final documentation

Commit messages will be concise and descriptive.

Environment variables, sensitive credentials, installed dependencies, and generated build files will be excluded from version control.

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
- Hosting platform limitations
- Completion of core requirements before additional functionality

## Scope Management

Development will prioritize the approved core requirements. Additional features will only be implemented after the core application is functional and tested.

Any significant changes to the project scope will be documented and evaluated against the capstone requirements and available development time.