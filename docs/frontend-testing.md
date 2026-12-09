# DeFi Sentinel — Frontend Testing

## Testing Overview

Frontend testing was conducted throughout development on
December 8 and December 9, 2026.

Testing focused on functionality, authentication, authorization,
data persistence, responsive design, accessibility, performance,
external data integration, and deployment readiness.

Initial frontend integration testing was completed on
December 8, 2026.

Subsequent testing on December 9, 2026, verified authenticated
CoinGecko integration, expanded financial market intelligence,
DefiLlama protocol data, automatic token metadata retrieval,
research resource discovery, and reusable collapsible
research panels.

Final production smoke testing was successfully completed
on December 9, 2026.

## Testing Environment

### Local Environment

- Browser: Google Chrome
- Frontend: React with Vite
- Backend: Node.js and Express
- Database: MongoDB Atlas
- Frontend URL: http://localhost:5173
- Backend URL: http://localhost:3001
- Testing methods: Manual testing, Chrome DevTools, Lighthouse,
  linting, production builds, and dependency audits

### Production Environment

| Component | Environment |
| --- | --- |
| Frontend | Render Static Site |
| Backend | Render Web Service |
| Database | MongoDB Atlas |
| Frontend URL | https://defi-sentinel-frontend.onrender.com |
| Backend URL | https://defi-sentinel-backend.onrender.com |
| Testing methodology | Manual integration and regression testing |

### External Data Providers

| Provider | Purpose |
| --- | --- |
| CoinGecko On-chain API | Token discovery and market intelligence |
| CoinGecko Coin Metadata API | Descriptive metadata and research resources |
| DefiLlama API | Protocol-level total value locked |

## Functional Testing

The following results document the initial verification
of the application's core frontend functionality.

| Test | Result |
| --- | --- |
| User registration | Passed |
| User login | Passed |
| Authentication session restoration | Passed |
| Protected route enforcement | Passed |
| User logout | Passed |
| Browser back navigation after logout | Passed |
| Research dashboard statistics | Passed |
| Project creation | Passed |
| Project retrieval | Passed |
| Project editing | Passed |
| Project deletion | Passed |
| Project details retrieval | Passed |
| Task creation | Passed |
| Task retrieval | Passed |
| Task editing | Passed |
| Task deletion | Passed |
| Task status management | Passed |
| Research progress calculation | Passed |
| Dashboard statistics synchronization | Passed |
| Data persistence after refresh | Passed |
| Ownership-based authorization | Passed |
| Associated task deletion | Passed |
| Form validation | Passed |
| Loading states | Passed |
| Error handling | Passed |
| Empty states | Passed |
| API retry functionality | Passed |
| Modal confirmation and cancellation | Passed |

## Integration Testing

An end-to-end workflow was completed using a dedicated test
account and a disposable research project.

The workflow included account registration, authentication,
project creation, task management, progress calculation,
data persistence, ownership verification, and project deletion.

The original research project and its associated tasks were
preserved during testing.

Subsequent integration testing expanded the research workflow
to include token discovery, financial market intelligence,
descriptive token metadata, and automatically discovered
research resources.

Detailed integration testing results are maintained in:

[Integration Testing](integration-testing.md)

## Token Discovery Testing

Token discovery was initially implemented using the public
GeckoTerminal API and subsequently migrated to the
authenticated CoinGecko On-chain API.

The provider migration preserved the existing frontend
token discovery interface.

### Functional Verification

| Test | Result |
| --- | --- |
| Search by token symbol | Passed |
| Search by contract address | Passed |
| Display matching token results | Passed |
| Select a discovered token | Passed |
| Populate token identifiers | Passed |
| Preserve project name and description | Passed |
| Support manual token entry | Passed |
| Handle empty search results | Passed |
| Handle failed search requests | Passed |
| Support keyboard search | Passed |
| Persist selected token identifiers | Passed |
| Restore token identifiers after page refresh | Passed |

### Production Verification

Following the authenticated CoinGecko migration,
token discovery was successfully verified using
Aave and Chainlink.

Final production smoke testing additionally verified
Aave token discovery and association with a newly
created research project.

## Market Intelligence Testing

The Market Intelligence component retrieves financial
market information through the application's authenticated
backend token endpoint.

The expanded market intelligence integration combines
CoinGecko token and liquidity pool information with
DefiLlama protocol-level total value locked.

### Financial Metric Verification

| Metric | Source | Result |
| --- | --- | --- |
| Token Price | CoinGecko | Passed |
| 24-Hour Price Change | CoinGecko | Passed |
| Market Capitalization | CoinGecko | Passed |
| Fully Diluted Valuation | CoinGecko | Passed |
| Protocol TVL | DefiLlama | Passed |
| Pool Liquidity | CoinGecko | Passed |
| 24-Hour Pool Volume | CoinGecko | Passed |
| Market Cap / TVL | Application calculation | Passed |

### Component Verification

| Test | Result |
| --- | --- |
| Automatic market data retrieval | Passed |
| Token identifying information | Passed |
| Protocol identification | Passed |
| Selected liquidity pool presentation | Passed |
| CoinGecko source attribution | Passed |
| DefiLlama source attribution | Passed |
| Retrieval timestamp presentation | Passed |
| Manual refresh | Passed |
| Missing token identifier handling | Passed |
| Retrieval after token identifier updates | Passed |
| Failed market data request handling | Passed |
| Recovery following request failure | Passed |
| Research task functionality during market data failure | Passed |
| Responsive financial metric layout | Passed |

### Failure Isolation

Failed market data requests were simulated during
integration testing.

The application displayed an appropriate error state
while preserving access to core project and task
management functionality.

The frontend successfully recovered following the
simulated request failure.

### Production Verification

Expanded financial market intelligence was successfully
verified in production on December 9, 2026.

Final production smoke testing confirmed continued
financial metric presentation and refresh functionality
following the token metadata and collapsible research
panel enhancements.

## Token Metadata Testing

Automatic token metadata retrieval was implemented
as part of stretch goal SG-01:
Token Information and Research Resources.

The frontend retrieves descriptive metadata through
the following authenticated backend endpoint:

```http
GET /api/tokens/:network/:tokenAddress/metadata
```

The metadata integration introduces two dedicated
research workspace components:

- Token Overview
- Research Resources

Both components consume shared metadata state through
the useTokenMetadata hook.

Market Intelligence continues to use independent
market data retrieval functionality.

### Token Overview Verification

| Test | Result |
| --- | --- |
| Automatic descriptive metadata retrieval | Passed |
| Token Overview presentation | Passed |
| Token image presentation | Passed |
| Token name and symbol presentation | Passed |
| CoinGecko identifier presentation | Passed |
| Token description presentation | Passed |
| Token category presentation | Passed |
| Expandable category presentation | Passed |
| Metadata refresh functionality | Passed |
| Unavailable metadata presentation | Passed |
| Responsive presentation | Passed |
| Light and dark theme presentation | Passed |

### Shared Metadata Retrieval

Token Overview and Research Resources consume
the same metadata retrieval state.

This approach avoids independent frontend metadata
requests for each research component.

The metadata refresh control is provided through
Token Overview.

Research Resources reflects the shared metadata
retrieval result.

Backend caching and request deduplication provide
additional external request management.

The frontend refresh control initiates an application
API request but does not necessarily bypass the
backend response cache.

### Metadata Availability

Descriptive metadata availability depends on
CoinGecko coverage and the existence of an
associated CoinGecko coin identifier.

The frontend supports explicit unavailable
metadata presentation.

Unavailable descriptive information does not require
fabricated token descriptions or placeholder
research resources.

Dedicated simulated metadata provider failure
testing remains outstanding.

## Research Resources Testing

The Research Resources component presents normalized
external research links associated with the selected
token.

Resource availability depends on the metadata
returned by CoinGecko.

Resource categories without available normalized
links are omitted from the interface.

### Functional Verification

| Test | Result |
| --- | --- |
| Research Resources presentation | Passed |
| Categorized resource link presentation | Passed |
| Shared metadata retrieval | Passed |
| External resource navigation | Passed |
| Resource count presentation | Passed |
| Responsive resource layouts | Passed |
| Light and dark theme presentation | Passed |

### Whitepaper Availability

The application supports whitepaper resources when
a suitable provider-supplied link is available.

The absence of a displayed whitepaper resource does
not necessarily indicate an application error.

A provider may omit the resource or supply a link
that does not satisfy the application's normalization
requirements.

Dedicated end-to-end verification of whitepaper
retrieval and presentation remains outstanding.

### External Resource Security

External research links are presented using
normalized URLs supplied by the backend.

The frontend uses browser isolation attributes
for external research links.

Token descriptions are presented as plain text.

External resource discovery does not independently
establish the authenticity, safety, or legitimacy
of the destination.

Users should independently verify external websites
and contract addresses before connecting wallets,
signing messages, or initiating transactions.

## Collapsible Research Panel Testing

The research workspace was enhanced with a reusable
CollapsibleSection component on December 9, 2026.

The component provides independently collapsible
sections for:

- Token Overview
- Market Intelligence
- Research Resources

The enhancement reduces workspace information
density while preserving access to the existing
research functionality.

### Component Behavior

Each section maintains independent expansion state.

The research panels are collapsed by default.

Collapsed content remains mounted while hidden,
preserving local component state.

The Research Resources section displays the
available resource count within its header.

The resource count remains visible when the
section is collapsed.

### Layout Verification

The Token Overview section preserves the existing
token identity card and places its refresh control
within a shared toolbar.

The Market Intelligence section presents token
identification and its refresh control within
a shared toolbar.

The toolbars adapt to narrower screen widths.

### Visual Regression Testing

| Test | Result |
| --- | --- |
| Collapsed section presentation | Passed |
| Expanded section presentation | Passed |
| Independent section expansion and collapse | Passed |
| Token Overview identity card | Passed |
| Token identity and refresh alignment | Passed |
| Market Intelligence layout | Passed |
| Financial metric presentation | Passed |
| Research Resources layout | Passed |
| Resource count visibility while collapsed | Passed |
| Resource count visibility while expanded | Passed |
| Responsive toolbar behavior | Passed |
| Light theme presentation | Passed |
| Dark theme presentation | Passed |

### Accessibility Implementation

The reusable collapsible section component includes:

- Semantic section headings
- Native button controls
- Keyboard-operable expansion controls
- Unique content identifiers
- Accessible section identification
- aria-expanded attributes
- aria-controls attributes
- Visible focus indicators
- Hidden collapsed content

These implementation measures support accessible
interaction but do not independently establish
full accessibility compliance.

Comprehensive assistive technology testing remains
a future verification opportunity.

## Responsive Design Testing

The application was tested using Chrome DevTools at the
following viewport widths:

| Viewport | Width | Result |
| --- | --- | --- |
| Small mobile | 320px | Passed |
| Standard mobile | 390px | Passed |
| Tablet | 768px | Passed |
| Small desktop | 1024px | Passed |
| Desktop | 1440px | Passed |

Initial responsive testing covered application navigation,
dashboard metrics, research project cards, project details,
task boards, and modal forms.

Subsequent integration testing additionally evaluated:

- Token search controls
- Token search results
- Contract address wrapping
- Financial metric grids
- Market data refresh controls
- Token identity cards
- Token image presentation
- Token description presentation
- Token category presentation
- Research resource layouts
- Research resource count presentation
- Collapsible research panels
- Responsive identity and action toolbars
- Unintended horizontal overflow

The viewport-specific results above are retained as
historical regression testing records.

Final production smoke testing confirmed mobile
responsiveness following the metadata and collapsible
research panel enhancements.

## Theme Testing

| Test | Result |
| --- | --- |
| Light mode | Passed |
| Dark mode | Passed |
| Theme switching | Passed |
| Theme preference persistence | Passed |
| Theme independence from authentication | Passed |

Subsequent frontend integration testing verified
theme compatibility for:

- Token discovery controls
- Financial market intelligence
- Token Overview
- Research Resources
- Collapsible research panels
- Token identity cards
- Refresh controls
- Research resource counts

Final production smoke testing confirmed successful
light and dark theme presentation.

## Accessibility Testing

Manual accessibility testing included keyboard navigation,
visible focus indicators, accessible form labels, named
icon-only buttons, modal keyboard behavior, and task status
indicators that do not rely exclusively on color.

Lighthouse accessibility audits were also performed on the
Login and Project Details pages.

Subsequent frontend enhancements introduced additional
accessibility considerations for token research components
and collapsible research panels.

These considerations include semantic headings, native
button controls, accessible expansion state attributes,
and hidden collapsed content.

The application targets WCAG 2.2 AA accessibility guidelines.

These tests and implementation measures do not establish
full WCAG compliance.

Additional accessibility auditing is recommended following
the latest frontend enhancements.

## Lighthouse Audits

Lighthouse audits were conducted on December 8, 2026.

The recorded results represent historical measurements
obtained before the subsequent expanded market intelligence,
token metadata, and collapsible research panel enhancements.

### Initial Development Build

The initial audit was conducted against the Vite development
server on the Project Details page.

| Category | Score |
| --- | ---: |
| Performance | 55 |
| Accessibility | 100 |
| Best Practices | 96 |
| SEO | 91 |

The development build contained unminified JavaScript and
larger network payloads than the optimized production build.

### Optimized Production Build

The frontend was compiled using the Vite production build
command and served locally using Vite Preview.

The preview server was configured to use port 5173 to maintain
compatibility with the backend CORS configuration.

| Category | Login | Project Details |
| --- | ---: | ---: |
| Performance | 100 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 63 |

### Audit Improvements

- Generated an optimized production build
- Added a branded SVG favicon
- Added a valid robots.txt file
- Resolved the missing favicon browser error
- Improved Project Details performance from 55 to 100
- Achieved perfect scores across all four categories on Login

### Search Engine Indexing

The Project Details SEO score reflects an intentional crawler
restriction configured in robots.txt.

The Dashboard and Research Projects routes are excluded from
compliant search engine crawling because they are authenticated
workspace routes.

Crawler restrictions are not security controls. Authentication
and backend ownership-based authorization protect private
application data.

### Performance Considerations

Lighthouse identified opportunities to reduce unused JavaScript.

The Login page audit reported approximately 101 KiB in potential
JavaScript savings, including approximately 63.5 KiB from the
application bundle and 37.9 KiB from a browser extension.

Route-based code splitting may be considered in future
development.

This optimization was deferred because the production
build evaluated during the December 8 audit achieved
a performance score of 100.

Lighthouse results represent local production-build
measurements and may differ in the deployed environment.

### Outstanding Performance Verification

The December 8 Lighthouse results have been retained
as historical performance and accessibility measurements.

A subsequent Lighthouse audit following the final
December 9 frontend enhancements has not been conducted.

The historical scores should not be interpreted as
measurements of the final deployed application.

Future audits should evaluate:

- Login page performance
- Research dashboard performance
- Project Details performance
- Expanded token research panels
- External data loading behavior
- Mobile performance
- Accessibility
- JavaScript bundle optimization

## Code Quality Verification

### Historical Verification

- Frontend lint checks completed
- Frontend production build completed successfully
- Frontend dependency audit completed
- Backend dependency audit completed
- Environment file exclusions verified
- Generated file exclusions verified
- Minimum Git commit requirement exceeded

Dependency audit completion does not establish the
absence of all dependency vulnerabilities.

### Final Frontend Verification

Final frontend linting and production build verification
were completed on December 9, 2026.

The following commands were executed from the
frontend directory:

```bash
npm run lint
npm run build
```

### Final Lint Results

| Configuration | Result |
| --- | --- |
| Linting tool | Oxlint |
| Files analyzed | 42 |
| Rules evaluated | 104 |
| Errors | 0 |
| Warnings | 2 |
| Execution time | 29 milliseconds |
| Overall result | Passed with warnings |

Both warnings were associated with the React
set-state-in-effect rule.

### Documented Lint Warnings

| File | Warning |
| --- | --- |
| src/hooks/useTokenMetadata.js | Synchronous state update within an effect |
| src/hooks/useTokenMarketData.js | Synchronous state update within an effect |

The warnings identify synchronous state updates
within React effects.

These updates may introduce additional rendering
cycles and prevent React Compiler optimization
of the affected hooks.

The warnings did not prevent successful
production compilation.

The affected hooks were retained for the verified
release to preserve existing retrieval functionality.

Refactoring the affected state management logic
remains a future code quality improvement.

The warnings have not been suppressed or marked
as resolved.

### Final Production Build Results

| Configuration | Result |
| --- | --- |
| Build tool | Vite |
| Vite version | 8.4.1 |
| Modules transformed | 2,326 |
| Build duration | 844 milliseconds |
| JavaScript bundle | 381.65 kB |
| Gzip JavaScript bundle | 119.19 kB |
| CSS bundle | 39.31 kB |
| Gzip CSS bundle | 6.49 kB |
| Overall result | Passed |

The production build completed without compilation
errors.

The generated frontend assets were successfully
deployed using the existing Render Static Site
configuration.

The recorded JavaScript and CSS sizes represent
the primary generated application bundles rather
than the total size of all production assets.

## Final Production Smoke Testing

### Testing Date

December 9, 2026

### Testing Method

Manual browser-based smoke testing was conducted
against the deployed frontend application.

Both the frontend and backend Render services
were confirmed deployed before testing.

The final smoke test evaluated core application
functionality and the latest token research
enhancements.

### Authentication

| Test | Result |
| --- | --- |
| User login | Passed |
| Authentication persistence after page refresh | Passed |

### Project and Task Management

| Test | Result |
| --- | --- |
| Research project creation | Passed |
| Aave token discovery and association | Passed |
| Project detail editing | Passed |
| Research task creation | Passed |
| Research task status update | Passed |
| Research task deletion | Passed |

### Token Research Functionality

| Test | Result |
| --- | --- |
| Token Overview expansion and metadata presentation | Passed |
| Market Intelligence expansion and financial metrics | Passed |
| Research Resources expansion and link presentation | Passed |
| External research resource navigation | Passed |
| Resource count visibility while collapsed | Passed |
| Refresh control functionality | Passed |
| Independent research panel expansion and collapse | Passed |

### Final Regression Verification

| Test | Result |
| --- | --- |
| Light and dark theme presentation | Passed |
| Mobile responsiveness | Passed |
| Temporary research project deletion | Passed |
| User logout | Passed |

### Final Smoke Test Summary

| Category | Tests | Passed | Failed |
| --- | ---: | ---: | ---: |
| Authentication | 2 | 2 | 0 |
| Project and Task Management | 6 | 6 | 0 |
| Token Research Functionality | 7 | 7 | 0 |
| Final Regression Verification | 4 | 4 | 0 |
| Total | 19 | 19 | 0 |

All 19 final production smoke tests passed.

The completed tests confirmed that the latest
frontend enhancements operate alongside existing
authentication, project management, task management,
and financial market intelligence functionality.

These results represent the executed manual smoke
test scenarios rather than exhaustive automated
frontend test coverage.

## Repository Verification

Repository verification was completed following
successful production deployment and smoke testing.

| Configuration | Result |
| --- | --- |
| Verification date | December 9, 2026 |
| Branch | main |
| Remote tracking branch | origin/main |
| Local and remote synchronization | Confirmed |
| Working tree | Clean |
| Commit count at verification | 62 |
| Verified repository HEAD | fa8a8b7 |

The recorded repository state represents the
verification snapshot before final documentation
closeout.

Subsequent documentation-only commits may increase
the final repository commit count.

## Deployment Verification

The frontend and backend were verified against
the expected local environment configuration.

The application was successfully deployed using
Render and MongoDB Atlas.

Final production verification confirmed successful
communication between the deployed React frontend,
Express backend, MongoDB database, and external
data integrations.

| Deployment Check | Result |
| --- | --- |
| Frontend production build | Passed |
| Frontend Render deployment | Verified |
| Backend Render deployment | Verified |
| Authentication | Verified |
| Project and task management | Verified |
| Token discovery | Verified |
| Financial market intelligence | Verified |
| Token metadata retrieval | Verified |
| Research resource presentation | Verified |
| Collapsible research panels | Verified |
| Responsive presentation | Verified |
| Light and dark themes | Verified |
| Final production smoke testing | 19 of 19 passed |

Detailed deployment configuration, troubleshooting,
and verification records are maintained in:

[Production Deployment](deployment.md)

## Known Limitations

### Testing

- Testing is primarily manual
- Comprehensive automated frontend testing is not implemented
- Full WCAG compliance has not been established
- Lighthouse scores may vary across devices and environments
- Historical Lighthouse scores predate the final frontend enhancements
- Dedicated whitepaper retrieval verification remains outstanding
- Comprehensive metadata normalization edge-case testing remains outstanding
- Dedicated simulated metadata provider failure testing remains outstanding
- Final production smoke testing does not represent exhaustive regression coverage

### Performance and Code Quality

- Project statistics require individual project task requests
- Route-based JavaScript code splitting remains a potential
  future optimization
- Two non-blocking React set-state-in-effect lint warnings remain
- Additional React rendering optimization remains deferred
- External provider request scheduling may introduce loading delays
- Free Render backend hosting may introduce cold-start latency

### External Data

- Financial data availability depends on external providers
- Descriptive metadata availability depends on CoinGecko coverage
- Some tokens may not have associated CoinGecko identifiers
- Research resource availability varies by token
- Whitepaper availability depends on provider-supplied metadata
- Cached responses may be returned during manual refresh
- Automatically discovered external resources are not independently verified

### Deferred Functionality

- Task status management uses dropdown controls rather than
  drag-and-drop interactions
- Dynamic sidebar project shortcuts remain deferred
- Manual research resource management remains deferred
- Web3 wallet authentication remains deferred

## Future Testing Considerations

### Automated Frontend Testing

Potential future testing improvements include:

- React component unit testing
- Custom hook testing
- Authentication state testing
- Protected route regression testing
- Project and task form validation testing
- External API response mocking
- End-to-end browser testing
- Automated responsive layout verification
- Automated accessibility testing
- Continuous integration pipelines

### Hook Rendering Optimization

Future refactoring may address the React
set-state-in-effect warnings within:

    src/hooks/useTokenMetadata.js
    src/hooks/useTokenMarketData.js

Any refactoring should be followed by verification of:

- Initial token data retrieval
- Token identifier changes
- Missing token handling
- Loading state presentation
- Unavailable metadata handling
- Manual refresh behavior
- Request cancellation
- Error recovery
- Shared metadata state
- Collapsible panel state preservation

### Token Research Verification

Additional targeted verification should include:

- Dedicated whitepaper retrieval and presentation
- Missing and incomplete provider metadata
- Malformed external resource URLs
- Duplicate resource presentation
- Metadata provider failure isolation
- Metadata cache expiration
- Rapid token identifier changes
- Concurrent metadata and market data retrieval

### Performance and Accessibility

Future performance and accessibility testing should
include updated Lighthouse audits against the
latest production build.

Additional verification opportunities include:

- Route-based code splitting
- JavaScript bundle analysis
- External data loading performance
- Mobile network performance
- Keyboard-only research workflows
- Screen reader compatibility
- Collapsible section accessibility
- External resource link accessibility
- Comprehensive WCAG 2.2 AA evaluation

## Frontend Testing Summary

| Testing Milestone | Result |
| --- | --- |
| Core frontend functionality | Passed |
| Authentication and authorization | Passed |
| Project and task management | Passed |
| Research progress calculation | Passed |
| Data persistence | Passed |
| Token discovery | Passed |
| Financial market intelligence | Passed |
| Automatic token metadata retrieval | Passed |
| Research resource discovery | Passed |
| Collapsible research panels | Passed |
| Resource count presentation | Passed |
| Responsive design | Passed |
| Light and dark themes | Passed |
| Historical Lighthouse audits | Completed |
| Final frontend lint | Passed with 2 warnings |
| Final frontend production build | Passed |
| Production deployment | Verified |
| Final production smoke testing | 19 of 19 passed |
| Updated Lighthouse audits | Outstanding |
| Dedicated whitepaper verification | Outstanding |
| Comprehensive automated frontend testing | Deferred |

## Conclusion

The core frontend functionality and subsequent token
research enhancements have been implemented and
verified through local and production testing.

DeFi Sentinel provides an authenticated research
workspace supporting project management, task
management, token discovery, financial market
intelligence, descriptive token metadata, and
automatically discovered research resources.

Reusable collapsible research panels improve
workspace organization while preserving responsive
layouts and existing application functionality.

Final frontend lint verification completed with
zero errors and two documented non-blocking warnings.

The frontend production build completed successfully.

Final production smoke testing was completed on
December 9, 2026, with all 19 executed scenarios
passing.

The frontend is deployed and operational in production.

Outstanding targeted testing, updated performance
audits, rendering optimization, and automated
testing remain documented opportunities for
continued development.

## Related Documentation

- [Application Architecture](architecture.md)
- [REST API Design](api-design.md)
- [Backend Testing](backend-testing.md)
- [Integration Testing](integration-testing.md)
- [CoinGecko Migration](coingecko-migration.md)
- [DefiLlama Integration](defillama-integration.md)
- [Token Metadata Integration](token-metadata-integration.md)
- [Production Deployment](deployment.md)
- [Development Roadmap](development-roadmap.md)
- [Project README](../README.md)

## External References

- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vite.dev/guide/)
- [Chrome DevTools Documentation](https://developer.chrome.com/docs/devtools/)
- [Lighthouse Documentation](https://developer.chrome.com/docs/lighthouse/)
- [Oxlint Documentation](https://oxc.rs/docs/guide/usage/linter.html)
- [React set-state-in-effect Lint Rule](https://react.dev/reference/eslint-plugin-react-hooks/lints/set-state-in-effect)
- [WCAG 2.2 Guidelines](https://www.w3.org/TR/WCAG22/)