# DeFi Sentinel — Production Deployment

## Deployment Overview

DeFi Sentinel was successfully deployed on December 8, 2026,
using Render and MongoDB Atlas.

Subsequent production deployments on December 9, 2026,
introduced authenticated CoinGecko market data integration
and expanded DefiLlama protocol intelligence.

The application follows a three-tier architecture consisting
of a React frontend, an Express REST API, and a MongoDB database.

External financial data providers supplement the application
through dedicated backend services.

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
| Market Data | CoinGecko | Authenticated Onchain API |
| Protocol Data | DefiLlama | Public API |

```mermaid
flowchart TD
    U[User Browser]
    F[Render Static Site - React Frontend]
    B[Render Web Service - Express API]
    D[(MongoDB Atlas)]
    C[CoinGecko Onchain API]
    L[DefiLlama API]

    U -->|HTTPS| F
    F -->|HTTPS REST API and JWT| B
    B -->|Mongoose| D
    B -->|Authenticated HTTPS Requests| C
    B -->|HTTPS Requests| L
```

The frontend communicates with the backend through HTTPS
requests.

The backend handles authentication, authorization,
application logic, database operations, and external
financial data retrieval.

External provider credentials are not exposed to the
frontend application.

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
| COINGECKO_DEMO_API_KEY | CoinGecko Demo API authentication credential |

The production backend uses port 3001 internally.

Render manages public HTTPS traffic and forwards requests
to the application.

Sensitive environment variables are configured directly
through the Render dashboard and are excluded from version
control.

### Example Production Environment Configuration

The following example contains placeholders rather than
actual production credentials.

```env
PORT=3001
MONGODB_URI=your_mongodb_connection_string_here
JWT_SECRET=your_secure_jwt_secret_here
FRONTEND_URL=https://defi-sentinel-frontend.onrender.com
COINGECKO_DEMO_API_KEY=your_coingecko_demo_api_key_here
```

The backend environment template is maintained in:

    backend/.env.example

Actual environment files must not be committed to Git.

### Backend Health Verification

The backend exposes a public root endpoint that can
be used to verify basic application availability.

```bash
curl https://defi-sentinel-backend.onrender.com/
```

Expected response:

```json
{
    "message": "DeFi Sentinel API is running"
}
```

A successful health response confirms that the application
is responding to HTTP requests.

It does not independently verify every database operation,
protected endpoint, or external financial data provider.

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

```env
VITE_API_URL=https://defi-sentinel-backend.onrender.com/api
```

The production API URL is included in the frontend build
through Vite environment variable configuration.

The frontend environment template is maintained in:

    frontend/.env.example

Vite environment variables included in the client bundle
must not contain sensitive credentials.

The MongoDB connection string, JWT signing secret,
and CoinGecko API credential are configured exclusively
within the backend environment.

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

Separate development, testing, and production databases
remain a recommended future improvement.

External financial market data is not stored in additional
MongoDB collections.

The external API services use temporary in-memory caches
to manage provider requests.

## CORS Configuration

The production backend allows requests from the following
frontend origin:

    https://defi-sentinel-frontend.onrender.com

Local development uses a separate environment configuration
with the following allowed origin:

    http://localhost:5173

The configured frontend origin must match the application
origin used by the browser.

CORS configuration supplements application security but
does not replace authentication or resource authorization.

## External Financial Data Configuration

### CoinGecko Onchain API

The application uses the authenticated CoinGecko
Onchain API for token discovery and market intelligence.

Base URL:

    https://api.coingecko.com/api/v3/onchain

The backend includes the configured CoinGecko Demo API
credential using the following request header:

    x-cg-demo-api-key

The API credential is retrieved from the backend
COINGECKO_DEMO_API_KEY environment variable.

The existing market data service is maintained in:

    backend/services/geckoTerminalService.js

The service filename reflects the original GeckoTerminal
integration and was retained during the provider migration.

### DefiLlama API

The application uses DefiLlama to retrieve protocol-level
total value locked.

Base URL:

    https://api.llama.fi

The implemented public DefiLlama endpoints do not require
an additional API credential.

The protocol data service is maintained in:

    backend/services/defiLlamaService.js

The service supports explicit protocol mappings,
identifier-based protocol resolution, response caching,
request deduplication, and graceful failure handling.

### External Request Management

| Configuration | CoinGecko | DefiLlama |
| --- | --- | --- |
| Cache Duration | 60 seconds | 5 minutes |
| Request Timeout | 10 seconds | 10 seconds |
| Maximum Cache Entries | 100 | 100 |
| Maximum Pending Requests | 5 | 5 |
| Request Throttling | 6.5-second request interval | Not implemented |
| Request Deduplication | Implemented | Implemented |

Caches and pending request collections are maintained
within the backend application process.

Cached information may be lost when the backend restarts
or redeploys.

The current implementation does not use a distributed
cache or centralized request queue.

## Deployment History

| Date | Milestone |
| --- | --- |
| December 8, 2026 | Initial MERN production deployment |
| December 8, 2026 | MongoDB database selection correction |
| December 9, 2026 | Authenticated CoinGecko migration |
| December 9, 2026 | CoinGecko production credential correction |
| December 9, 2026 | Expanded DefiLlama market intelligence deployment |

## Deployment Troubleshooting

### Issue 1 — MongoDB Database Selection

During initial production testing, user registration returned
an HTTP 500 Internal Server Error.

The Render backend logs reported:

    user is not allowed to do action [find] on [test.users]

The backend had successfully connected to MongoDB Atlas,
but the production connection string selected the default
test database rather than the intended defi-sentinel database.

The database user did not have permission to access the
test database.

#### Resolution

The MONGODB_URI environment variable was updated to explicitly
select the defi-sentinel database.

The corrected connection string follows this structure:

    mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/defi-sentinel?retryWrites=true&w=majority

The backend was redeployed and user registration was
successfully retested.

No application code changes or additional database permissions
were required.

#### Lessons Learned

- A successful database connection does not guarantee access
  to the intended database
- Production environment variables must be verified against
  working local configurations
- Deployment logs provide important diagnostic information
- Database-specific permissions help enforce least privilege
- Configuration issues can be resolved without modifying
  application logic

### Issue 2 — Public Market Data Rate Limiting

The original market intelligence implementation used the
public GeckoTerminal API.

Token discovery and market data retrieval were successful
in the local development environment.

Production requests encountered persistent HTTP 429
rate limit responses.

The existing service already implemented request caching,
deduplication, throttling, and controlled error handling.

However, these measures did not resolve the persistent
production rate limiting.

Shared hosting infrastructure was considered a possible
contributing factor, but the exact provider-side cause
was not independently established.

#### Resolution

The application was migrated to the authenticated
CoinGecko Onchain API.

The migration included:

- Updating the external API base URL
- Adding backend API credential configuration
- Adding the required authentication header
- Preserving request caching and deduplication
- Preserving request throttling
- Preserving the existing application token endpoints
- Updating frontend data source attribution
- Updating external API error handling

The migration did not require changes to the application's
MongoDB schemas or core research management functionality.

### Issue 3 — CoinGecko Production Authentication

Following the migration, production backend logs
reported an external market data authentication failure.

The backend successfully deployed, but external market
data requests were rejected by the provider.

#### Resolution

The CoinGecko Demo API credential configured within
the Render backend environment was corrected.

The backend was redeployed using the updated
environment configuration.

Token discovery and market data retrieval were
successfully verified in production.

The actual API credential is not included in this
documentation or committed to version control.

#### Lessons Learned

- Successful application deployment does not guarantee
  successful external API authentication
- External provider credentials must be verified
  independently in each environment
- Backend logs help distinguish provider authentication
  errors from application authentication errors
- Provider credentials must remain separate from
  application JWT signing credentials
- External data integration should not prevent
  access to core application functionality

## Initial Production Testing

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

## CoinGecko Production Verification

Production integration testing following the authenticated
CoinGecko migration was completed on December 9, 2026.

| Test | Result |
| --- | --- |
| Backend redeployment | Passed |
| Frontend redeployment | Passed |
| User authentication | Passed |
| Chainlink token discovery | Passed |
| Aave token discovery | Passed |
| Token selection | Passed |
| Token identifier persistence | Passed |
| Market data retrieval | Passed |
| Financial metric presentation | Passed |
| CoinGecko source attribution | Passed |
| Manual refresh | Passed |
| Research task management | Passed |
| Research progress calculation | Passed |
| Data persistence after refresh | Passed |
| Simulated market data request failure | Passed |
| Core functionality during market data failure | Passed |
| Recovery after request failure | Passed |
| Light and dark themes | Passed |
| Mobile responsiveness | Passed |
| Temporary test project cleanup | Passed |
| User logout | Passed |
| Browser console verification | Passed |

## Expanded Market Intelligence Deployment

The expanded market intelligence feature was deployed
on December 9, 2026.

The deployment introduced additional token valuation
metrics and protocol-level TVL.

The application calculates the market capitalization
to TVL ratio when the required data is available.

### Production Financial Metrics

| Metric | Source |
| --- | --- |
| Token Price | CoinGecko |
| 24-Hour Price Change | CoinGecko |
| Market Capitalization | CoinGecko |
| Fully Diluted Valuation | CoinGecko |
| Protocol TVL | DefiLlama |
| Pool Liquidity | CoinGecko |
| 24-Hour Pool Volume | CoinGecko |
| Market Cap / TVL | Application calculation |

### Production Verification

| Test | Result |
| --- | --- |
| Backend deployment | Passed |
| Frontend deployment | Passed |
| User authentication | Passed |
| Aave financial metrics | Passed |
| Chainlink market intelligence | Passed |
| Protocol identification and TVL | Passed |
| Market capitalization to TVL ratio | Passed |
| CoinGecko source attribution | Passed |
| DefiLlama source attribution | Passed |
| Manual refresh | Passed |
| Token discovery | Passed |
| Project and task management | Passed |
| Light and dark themes | Passed |
| Mobile responsiveness | Passed |
| Browser console verification | Passed |

The expanded integration did not require additional
database collections or additional frontend environment
variables.

The implemented DefiLlama endpoints did not require
additional production API credentials.

## Production Security Considerations

### Application Security

- HTTPS communication through Render
- JWT-based authentication
- HS256 JWT signing and verification
- Twenty-four-hour JWT expiration
- Password hashing using bcrypt
- Backend ownership-based authorization
- Parent project and task relationship verification
- Request validation
- Field allowlisting
- Centralized error handling

### Infrastructure Security

- Database-specific access permissions
- Environment-based CORS configuration
- Sensitive credentials excluded from version control
- Backend-only database connection configuration
- Backend-only JWT signing secret
- Backend-only CoinGecko API credential

### External API Security

- Application authentication required for token endpoints
- Configured external provider base URLs
- Controlled external request timeouts
- Bounded cache storage
- Bounded pending requests
- Generic unexpected server error responses
- No external API credentials exposed to the frontend

These measures establish foundational application security
but do not represent a comprehensive production security audit.

## Deployment Workflow

The application source code is maintained in a GitHub
repository using the main branch.

Frontend and backend deployments use their respective
application root directories.

### Predeployment Verification

Before pushing application changes:

1. Verify the affected functionality locally.
2. Run frontend lint checks where applicable.
3. Generate a frontend production build where applicable.
4. Review backend changes and environment requirements.
5. Update relevant development documentation.
6. Review Git status and pending changes.
7. Confirm that sensitive environment files are excluded.
8. Commit the verified changes.
9. Push the changes to the main branch.

### Production Verification

Following deployment:

1. Verify backend deployment status in Render.
2. Review backend deployment and runtime logs.
3. Verify frontend deployment status.
4. Confirm backend availability.
5. Open the deployed frontend application.
6. Verify authentication.
7. Verify affected application functionality.
8. Verify core project and task management.
9. Check for unexpected browser console errors.
10. Document significant deployment issues and resolutions.

### Frontend Build Commands

```bash
cd frontend
npm ci
npm run lint
npm run build
```

### Backend Installation and Startup Commands

```bash
cd backend
npm ci
npm start
```

The backend requires valid environment configuration
before application startup.

## Production Demonstration Considerations

The deployed application uses a free Render backend service.

The backend may experience a cold start following
a period of inactivity.

Before the capstone demonstration:

- Open the deployed backend URL
- Allow the backend to become available
- Open the deployed frontend
- Verify authentication
- Verify an existing research project
- Verify token discovery
- Verify financial market intelligence
- Confirm the availability of demonstration data
- Avoid exposing credentials or sensitive environment values

External financial data retrieval may experience
provider-related delays.

The application's core research management functionality
remains independent of external market data availability.

## Known Deployment Limitations

### Hosting

- Free Render web services may experience cold starts
- Initial API requests may experience increased latency
- In-memory caches are cleared during application restarts
- Horizontal scaling would require additional coordination
  of external API request management

### Database

- Local development and production share a database
- Cascading deletion is implemented at the application level
- Database operations are not transactional
- Dedicated testing and staging environments remain deferred

### External Providers

- Market data availability depends on external providers
- Provider rate limits may introduce retrieval delays
- Provider credentials may require future rotation
- External data may be incomplete or unavailable
- Cached responses may be returned during manual refresh
- Provider usage limits are not centrally monitored
- Protocol TVL availability varies by token

### Security and Operations

- Authentication endpoints do not implement rate limiting
- JWT logout does not include server-side token revocation
- Production testing is primarily manual
- Continuous integration and automated testing pipelines
  have not been implemented
- Production monitoring and alerting remain future improvements
- A comprehensive production security audit has not been conducted

## Future Deployment Considerations

Potential future infrastructure improvements include:

- Separate development and production databases
- Dedicated staging environment
- Automated integration testing
- Continuous integration pipelines
- Automated deployment verification
- Centralized application logging
- Production monitoring and alerting
- External API usage monitoring
- Distributed response caching
- Distributed request throttling
- Authentication endpoint rate limiting
- Improved secret rotation procedures
- Database transaction support
- Expanded security testing

Additional deployment configuration may be required
if proposed token information, research resource,
or Web3 wallet authentication features are implemented.

These stretch goals are not part of the currently
verified production deployment.

## Deployment Status

| Component | Status |
| --- | --- |
| React frontend | Deployed and verified |
| Express backend | Deployed and verified |
| MongoDB Atlas | Connected and verified |
| Authentication | Verified |
| Project management | Verified |
| Task management | Verified |
| Research progress tracking | Verified |
| Token discovery | Verified |
| CoinGecko market intelligence | Verified |
| DefiLlama protocol intelligence | Verified |
| Expanded financial metrics | Verified |
| Responsive layouts | Verified |
| Light and dark themes | Verified |
| Token information and research resources | Not implemented |
| Web3 wallet authentication | Not implemented |

## Conclusion

DeFi Sentinel has been successfully deployed and verified
in the production environment.

The frontend, backend, and MongoDB Atlas database communicate
successfully, and the core application functionality has
passed production integration testing.

The authenticated CoinGecko migration resolved the observed
production market data integration issues.

The subsequent DefiLlama integration expanded the application
to eight financial metrics while preserving the existing
research management workflow.

The implemented application is ready for the capstone
presentation and live demonstration.

## Related Documentation

- [Application Architecture](architecture.md)
- [Database Design](database-design.md)
- [REST API Design](api-design.md)
- [Backend Testing](backend-testing.md)
- [Frontend Testing](frontend-testing.md)
- [Integration Testing](integration-testing.md)
- [Original GeckoTerminal Integration](geckoterminal-integration.md)
- [CoinGecko Migration](coingecko-migration.md)
- [DefiLlama Integration](defillama-integration.md)
- [Development Roadmap](development-roadmap.md)
- [Project README](../README.md)

## External References

- [Render Documentation](https://render.com/docs)
- [MongoDB Atlas Documentation](https://www.mongodb.com/docs/atlas/)
- [Vite Documentation](https://vite.dev/guide/)
- [React Router Documentation](https://reactrouter.com/)
- [CoinGecko API Documentation](https://docs.coingecko.com/)
- [DefiLlama API Documentation](https://defillama.com/docs/api)
