# DeFi Sentinel — Project Scope

## Project Overview

DeFi Sentinel is a full-stack MERN application designed to help users organize and manage DeFi token research projects and tasks while accessing relevant token market data.

## Project Objective

Build a secure, responsive research management application that maintains the core functionality of Pro-Tasker while incorporating decentralized finance market data through the GeckoTerminal API.

## Target Users

- DeFi researchers
- Cryptocurrency investors
- Individuals conducting token due diligence

## In Scope

### User Management

- User registration and login
- Password hashing with bcrypt
- JWT authentication
- Protected routes
- User logout

### Research Project Management

- Create research projects
- View research projects
- Update research projects
- Delete research projects
- Ownership-based authorization

### Research Task Management

- Create tasks within research projects
- View project tasks
- Update task details and status
- Delete tasks
- Track research progress

### Market Data Integration

- Search for DeFi tokens
- Retrieve token prices
- Retrieve liquidity data
- Retrieve 24-hour trading volume
- Handle external API errors

### User Interface

- Responsive design
- Registration and login pages
- Research dashboard
- Project details page
- Token search
- Loading, error, and empty states

## Stretch Goal

- Web3 wallet authentication

## Out of Scope

- Cryptocurrency trading
- Token swaps
- Portfolio management
- Smart contract auditing
- Automated risk assessments
- Real-time market monitoring

## Technology Stack

### Frontend

- React
- Vite
- React Router
- Axios
- Oxlint
- CSS

### Backend

- Node.js
- Express.js
- Mongoose
- MongoDB Atlas
- JWT
- bcrypt

### External API

- GeckoTerminal

### Deployment and Version Control

- Render
- Git
- GitHub

## Definition of Done

- All core application features are functional
- Authentication and authorization are implemented
- Frontend and backend communicate successfully
- GeckoTerminal market data integration is functional
- Application is responsive
- Frontend and backend are deployed
- Repository contains a minimum of 30 meaningful commits
- Project documentation, wireframes, and references are included
- Application is ready for presentation and live demonstration

## Project Constraints

- Capstone submission deadline
- Instructor approval of alternative project
- External API availability and rate limits
- Hosting platform limitations

Stretch goals will only be pursued after all core requirements are satisfied.