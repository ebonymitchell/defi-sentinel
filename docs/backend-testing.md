# DeFi Sentinel — Backend Testing

## Overview

Backend testing was conducted to verify the functionality, security,
authorization, validation, and data integrity of the DeFi Sentinel
REST API before beginning frontend development.

All core API endpoints were tested incrementally throughout development,
followed by final backend integration testing.

## Testing Environment

- Testing completion date: December 7, 2026
- Environment: Local development
- API base URL: http://localhost:3001/api
- Database: MongoDB Atlas
- Database name: defi-sentinel
- Testing tools: cURL, Git Bash, MongoDB Atlas
- Testing methodology: Manual endpoint and integration testing

## Authentication Testing

| Test | Expected Result | Status |
|---|---|---|
| User registration | 201 Created | Passed |
| Duplicate email registration | 409 Conflict | Passed |
| Invalid registration data | 400 Bad Request | Passed |
| Valid user login | 200 OK with JWT | Passed |
| Invalid login credentials | 401 Unauthorized | Passed |
| Retrieve authenticated user | 200 OK | Passed |
| Missing authentication token | 401 Unauthorized | Passed |
| Invalid authentication token | 401 Unauthorized | Passed |
| Password exclusion from responses | No password exposure | Passed |

## Project Endpoint Testing

| Method | Endpoint | Expected Result | Status |
|---|---|---|---|
| POST | /api/projects | 201 Created | Passed |
| GET | /api/projects | 200 OK | Passed |
| GET | /api/projects/:projectId | 200 OK | Passed |
| PATCH | /api/projects/:projectId | 200 OK | Passed |
| DELETE | /api/projects/:projectId | 204 No Content | Passed |

## Project Validation Testing

| Test | Expected Result | Status |
|---|---|---|
| Missing project name | 400 Bad Request | Passed |
| Invalid project identifier | 400 Bad Request | Passed |
| Nonexistent project | 404 Not Found | Passed |
| Invalid field types | 400 Bad Request | Passed |
| Empty update request | 400 Bad Request | Passed |
| Unauthorized ownership modification | 400 Bad Request | Passed |

## Task Endpoint Testing

| Method | Endpoint | Expected Result | Status |
|---|---|---|---|
| POST | /api/projects/:projectId/tasks | 201 Created | Passed |
| GET | /api/projects/:projectId/tasks | 200 OK | Passed |
| GET | /api/projects/:projectId/tasks/:taskId | 200 OK | Passed |
| PATCH | /api/projects/:projectId/tasks/:taskId | 200 OK | Passed |
| DELETE | /api/projects/:projectId/tasks/:taskId | 204 No Content | Passed |

## Task Validation Testing

| Test | Expected Result | Status |
|---|---|---|
| Missing task title | 400 Bad Request | Passed |
| Invalid task status | 400 Bad Request | Passed |
| Invalid description type | 400 Bad Request | Passed |
| Invalid project identifier | 400 Bad Request | Passed |
| Invalid task identifier | 400 Bad Request | Passed |
| Nonexistent task | 404 Not Found | Passed |
| Empty task update | 400 Bad Request | Passed |
| Unauthorized project reassignment | 400 Bad Request | Passed |
| Default task status | To Do | Passed |
| Explicit task status | Valid status accepted | Passed |
| Partial task update | Unmodified fields preserved | Passed |
| Client-supplied project reference | Authorized project assigned | Passed |

## Ownership-Based Authorization

Two independent user accounts were used to verify resource isolation.

Each user was assigned a separate research project to confirm that
authenticated users could access and modify only their own resources.

| Test | Expected Result | Status |
|---|---|---|
| Retrieve owned projects | Only owned projects returned | Passed |
| Retrieve another user's project | 404 Not Found | Passed |
| Update another user's project | 404 Not Found | Passed |
| Delete another user's project | 404 Not Found | Passed |
| Create task in another user's project | 404 Not Found | Passed |
| Retrieve another user's tasks | 404 Not Found | Passed |
| Retrieve another user's individual task | 404 Not Found | Passed |
| Update another user's task | 404 Not Found | Passed |
| Delete another user's task | 404 Not Found | Passed |
| Retrieve task through mismatched project | 404 Not Found | Passed |
| Update task through mismatched project | 404 Not Found | Passed |
| Delete task through mismatched project | 404 Not Found | Passed |

Authorization is enforced by the backend rather than relying on
frontend visibility or client-side restrictions.

## Task Status Management

The following task statuses were verified:

- To Do
- In Progress
- Done

Tasks default to To Do when no status is supplied.

Task status updates were verified through PATCH requests and
confirmed in MongoDB Atlas.

Project completion percentages will be calculated dynamically
from task statuses during frontend development.

## Cascading Deletion Testing

A temporary research project containing two associated tasks was
created to verify application-level cascading deletion.

### Test Procedure

1. Create a temporary research project.
2. Create two tasks associated with the project.
3. Verify the project and tasks exist in MongoDB Atlas.
4. Attempt project deletion using an unauthorized user account.
5. Verify that the unauthorized request is rejected.
6. Verify that both associated tasks remain intact.
7. Delete the project using the authorized owner account.
8. Verify that the deleted project is no longer accessible.
9. Verify that associated task documents are removed from MongoDB Atlas.
10. Verify that unrelated projects and tasks remain intact.

### Results

| Test | Status |
|---|---|
| Temporary project creation | Passed |
| Associated task creation | Passed |
| Unauthorized cascading deletion rejected | Passed |
| Associated tasks preserved after unauthorized request | Passed |
| Authorized project deletion | Passed |
| Associated task deletion | Passed |
| Unrelated project preservation | Passed |
| Unrelated task preservation | Passed |
| Database verification | Passed |

### Database State

| Collection | Before Deletion | After Deletion |
|---|---:|---:|
| Users | 2 | 2 |
| Projects | 3 | 2 |
| Tasks | 6 | 4 |

Cascading deletion successfully removed the temporary project
and its associated tasks without affecting unrelated resources.

## Error Handling Testing

| Test | Expected Result | Status |
|---|---|---|
| Nonexistent API route | 404 Not Found | Passed |
| Malformed JSON request | 400 Bad Request | Passed |
| Server availability after invalid request | 200 OK | Passed |

Centralized error handling provides consistent API error responses
and prevents unexpected internal errors from exposing sensitive
implementation details to clients.

## CORS Testing

Cross-origin resource sharing was tested using the configured
frontend origin and an unauthorized origin.

| Test | Expected Result | Status |
|---|---|---|
| Configured frontend origin | Authorized | Passed |
| Unauthorized frontend origin | Not authorized by CORS | Passed |

CORS configuration supplements application security but does not
replace authentication or resource authorization.

## Dependency and Environment Review

The following checks were completed:

- Backend dependency audit
- Production dependency audit
- Environment file exclusion
- Generated dependency file exclusion
- Git repository tracking review

Environment variables are excluded from version control.

Dependency vulnerabilities should be reviewed again before
production deployment.

## Security Controls

The backend implements the following security controls:

- Password hashing using bcrypt
- Twelve bcrypt salt rounds
- JWT-based authentication
- HS256 JWT signing and verification
- Twenty-four-hour token expiration
- Protected project and task routes
- Ownership-based resource authorization
- Parent project and task relationship verification
- Explicit field selection during resource creation
- Field allowlisting during resource updates
- Request data validation
- Mongoose schema validation
- Duplicate email handling
- Environment-based credential management
- Configured cross-origin resource sharing
- Centralized error handling

## Known Limitations

The following limitations remain outside the current backend
implementation:

- Database operations are not transactional.
- Concurrent project deletion and task creation may introduce
  data consistency issues.
- Authentication endpoints do not currently implement rate limiting.
- JWT logout does not include server-side token revocation.
- Testing was conducted manually rather than through an automated
  integration testing suite.
- Production environment configuration and HTTPS communication
  require additional verification.

These limitations represent potential future improvements.

## Testing Summary

| Category | Status |
|---|---|
| Authentication endpoints | Passed |
| Project CRUD endpoints | Passed |
| Task CRUD endpoints | Passed |
| Input validation | Passed |
| Ownership-based authorization | Passed |
| Task status management | Passed |
| Cascading deletion | Passed |
| Database persistence | Passed |
| Centralized error handling | Passed |
| CORS configuration | Passed |
| Environment and repository review | Passed |

All thirteen core API endpoints have been implemented and
successfully tested in the local development environment.

Backend development is complete for the current capstone scope.

The application is ready to proceed to frontend development.