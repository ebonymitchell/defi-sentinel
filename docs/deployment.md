# DeFi Sentinel — Production Deployment

## Deployment Overview

DeFi Sentinel was successfully deployed on December 8, 2026,
using Render and MongoDB Atlas.

The application follows a three-tier architecture consisting
of a React frontend, an Express REST API, and a MongoDB database.

## Production URLs

- Frontend: https://defi-sentinel-frontend.onrender.com
- Backend: https://defi-sentinel-backend.onrender.com
- API Base URL: https://defi-sentinel-backend.onrender.com/api
- GitHub: https://github.com/ebonymitchell/defi-sentinel

## Deployment Architecture

| Component | Platform | Technology |
| --- | --- | --- |
| Frontend | Render Static Site | React and Vite |
| Backend | Render Web Service | Node.js and Express |
| Database | MongoDB Atlas | MongoDB and Mongoose |

The frontend communicates with the backend through HTTPS
requests. The backend handles authentication, authorization,
application logic, and database operations.

## Backend Deployment Configuration

| Setting | Value |
| --- | --- |
| Service Name | defi-sentinel-backend |
| Service Type | Web Service |
| Runtime | Node |
| Branch | main |
| Root Directory | backend |
| Build Command | npm ci |
| Start Command | npm start |
| Application Port | 3001 |
| Instance Type | Free |

### Backend Environment Variables

| Variable | Purpose |
| --- | --- |
| MONGODB_URI | MongoDB Atlas connection string |
| JWT_SECRET | Secret used to sign and verify JWTs |
| PORT | Application listening port |
| FRONTEND_URL | Allowed frontend origin for CORS |

The production backend uses port 3001 internally.

Render manages public HTTPS traffic and forwards requests
to the application.

Sensitive environment variables are configured directly
through the Render dashboard and are excluded from version
control.

## Frontend Deployment Configuration

| Setting | Value |
| --- | --- |
| Service Name | defi-sentinel-frontend |
| Service Type | Static Site |
| Branch | main |
| Root Directory | frontend |
| Build Command | npm ci && npm run build |
| Publish Directory | dist |

### Frontend Environment Variables

VITE_API_URL:

https://defi-sentinel-backend.onrender.com/api

The production API URL is included in the frontend build
through Vite environment variable configuration.

### React Router Configuration

The following rewrite rule is configured in Render:

| Source | Destination | Action |
| --- | --- | --- |
| /* | /index.html | Rewrite |

This configuration allows React Router to manage client-side
navigation and supports direct navigation and page refreshes
on application routes.

## Database Configuration

The application uses the existing MongoDB Atlas cluster
with a dedicated database named defi-sentinel.

The database contains three primary collections:

- users
- projects
- tasks

Database access is restricted through database user permissions.

The production and local development environments currently
share the same application database.

## CORS Configuration

The production backend allows requests from the following
frontend origin:

https://defi-sentinel-frontend.onrender.com

Local development uses a separate environment configuration
with the following allowed origin:

http://localhost:5173

## Deployment Troubleshooting

### MongoDB Database Selection

During initial production testing, user registration returned
an HTTP 500 Internal Server Error.

The Render backend logs reported:

    user is not allowed to do action [find] on [test.users]

The backend had successfully connected to MongoDB Atlas,
but the production connection string selected the default
test database rather than the intended defi-sentinel database.

The database user did not have permission to access the
test database.

### Resolution

The MONGODB_URI environment variable was updated to explicitly
select the defi-sentinel database.

The corrected connection string follows this structure:

    mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/defi-sentinel?retryWrites=true&w=majority

The backend was redeployed and user registration was
successfully retested.

No application code changes or additional database permissions
were required.

### Lessons Learned

- A successful database connection does not guarantee access
  to the intended database
- Production environment variables must be verified against
  working local configurations
- Deployment logs provide important diagnostic information
- Database-specific permissions help enforce least privilege
- Configuration issues can be resolved without modifying
  application logic

## Production Testing

Production integration testing was completed on December 8, 2026.

| Test | Result |
| --- | --- |
| Frontend deployment | Passed |
| Backend deployment | Passed |
| MongoDB connectivity | Passed |
| User registration | Passed |
| User login | Passed |
| Project creation | Passed |
| Project editing | Passed |
| Task creation | Passed |
| Task editing | Passed |
| Task deletion | Passed |
| Task status management | Passed |
| Research progress calculation | Passed |
| Dashboard statistics | Passed |
| Data persistence after refresh | Passed |
| React Router page refresh | Passed |
| Light and dark mode persistence | Passed |
| User logout | Passed |
| Protected route enforcement | Passed |
| Ownership-based authorization | Passed |
| Project deletion | Passed |
| Associated task deletion | Passed |
| Existing data preservation | Passed |
| Browser console verification | Passed |

## Production Security Considerations

- HTTPS communication through Render
- JWT-based authentication
- Password hashing using bcrypt
- Backend ownership-based authorization
- Database-specific access permissions
- Environment-based CORS configuration
- Sensitive credentials excluded from version control
- Centralized error handling

These measures establish foundational application security
but do not represent a comprehensive production security audit.

## Known Deployment Limitations

- Free Render web services may experience cold starts
- Initial API requests may experience increased latency
- Local development and production share a database
- Production testing is primarily manual
- Continuous integration and automated testing pipelines
  have not been implemented
- Production monitoring and alerting remain future improvements

## Conclusion

DeFi Sentinel has been successfully deployed and verified
in the production environment.

The frontend, backend, and MongoDB Atlas database communicate
successfully, and the core application functionality has
passed production integration testing.