# DeFi Sentinel — Design System

## Design Philosophy

DeFi Sentinel follows a tactical minimalist design philosophy
that combines professional fintech styling with a cybersecurity
inspired visual identity.

The interface prioritizes functionality, clarity, consistency,
accessibility, and efficient information presentation.

The visual identity balances institutional financial credibility
with restrained cybersecurity-inspired design elements.

The application emphasizes research and information organization
rather than the visual complexity commonly associated with
cryptocurrency trading platforms.

## Color Palette

### Theme Colors

| Design Token | Dark Mode | Light Mode |
| --- | --- | --- |
| Background | #0B1017 | #F8FAFC |
| Sidebar | #101720 | #F1F5F9 |
| Surface | #151D28 | #FFFFFF |
| Border | #27313D | #DCE2E8 |
| Accent | #A3E635 | #4D7C0F |
| Active Background | #23351D | #E7EFD9 |
| Primary Text | #F1F5F9 | #0F172A |
| Secondary Text | #94A3B8 | #475569 |
| Button Text | #0B1017 | #FFFFFF |
| Input Border | #64748B | #64748B |

### Semantic Colors

| Status | Dark Mode | Light Mode |
| --- | --- | --- |
| Success | #22C55E | #15803D |
| Warning | #F59E0B | #B45309 |
| Error | #F87171 | #B91C1C |
| Neutral | #94A3B8 | #475569 |

Semantic colors communicate application feedback, task status,
and financial metric changes.

Color must not be the sole indicator of status or meaning.

### CSS Color Tokens

The application uses CSS custom properties to maintain
consistent theme-dependent styling.

| CSS Custom Property | Purpose |
| --- | --- |
| --color-background | Application background |
| --color-sidebar | Navigation background |
| --color-surface | Cards, dialogs, and content surfaces |
| --color-border | Component borders |
| --color-accent | Primary actions and emphasis |
| --color-active | Active navigation and selection states |
| --color-text | Primary text |
| --color-text-muted | Secondary text |
| --color-button-text | Primary button text |
| --color-input-border | Form input boundaries |
| --color-success | Successful operations and positive changes |
| --color-warning | Warning and in-progress states |
| --color-error | Errors, destructive actions, and negative changes |

Components should use shared color tokens rather than
introducing unnecessary hardcoded colors.

## Typography

### Font Families

- Primary: Inter
- Monospace: IBM Plex Mono
- Fallback: System fonts

Inter is used for navigation, headings, labels, descriptions,
forms, and general interface content.

IBM Plex Mono is used for numerical metrics, token symbols,
contract addresses, and technical identifiers.

Fonts are included through Fontsource packages.

### Type Scale

| Element | Font Size | Font Weight |
| --- | --- | --- |
| Page Heading | 28px | 600 |
| Section Heading | 20px | 600 |
| Card Heading | 16px | 600 |
| Body Text | 14px | 400 |
| Form Label | 14px | 500 |
| Secondary Text | 12px | 400 |
| Dashboard Metric | 32px | 600 |

The type scale establishes the original design baseline.

Individual component typography may adapt to available
screen space and information density.

Financial metrics must remain readable without introducing
unnecessary horizontal page overflow.

### Typography Tokens

Shared typography is maintained through CSS custom properties
for font families, font sizes, and font weights.

The application uses normal, medium, and semibold font weights
to establish visual hierarchy without excessive decoration.

## Spacing

The application uses a consistent spacing scale based on
increments of four pixels.

| Token | CSS Custom Property | Value |
| --- | --- | --- |
| XS | --space-1 | 4px |
| SM | --space-2 | 8px |
| MD | --space-3 | 16px |
| LG | --space-4 | 24px |
| XL | --space-5 | 32px |
| 2XL | --space-6 | 48px |

Shared spacing tokens support consistent component padding,
margins, form spacing, and layout gaps.

## Border Radius

| Component | Radius |
| --- | --- |
| Buttons | 6px |
| Form Inputs | 6px |
| Cards | 8px |
| Modals | 8px |
| Progress Bars | 9999px |

Rounded corners remain restrained to support the application's
tactical minimalist visual identity.

## Iconography

The application uses Lucide React icons for consistent,
minimalist interface iconography.

Icons support navigation, actions, and status indicators
without introducing unnecessary visual complexity.

Icon-only controls must include accessible labels.

Icons should supplement rather than replace meaningful
text when additional context is necessary.

## Layout

The application uses a responsive workspace layout with
shared navigation and reusable content components.

### Desktop

- Persistent sidebar navigation
- Header with workspace context
- Responsive main content area
- Grid-based dashboard metrics
- Card-based project listings
- Project summary and progress indicators
- Grid-based financial market intelligence
- Three-column Kanban task board on wider screens

### Tablet

- Adaptive navigation
- Responsive dashboard grids
- Flexible project card layouts
- Adaptive financial metric grids
- Vertically arranged task status sections
- Responsive forms and dialogs

### Mobile

- Collapsible navigation
- Responsive dashboard metrics
- Card-based project listings
- Responsive financial metric grids
- Vertically stacked task status columns
- Responsive forms and dialogs
- Touch-friendly interface controls
- Readable token addresses and financial information

### Responsive Breakpoints

The original design establishes the following general
screen size categories.

| Screen Size | Width |
| --- | --- |
| Mobile | Below 768px |
| Tablet | 768px to 1023px |
| Desktop | 1024px and above |

Individual components use additional breakpoints where
necessary to maintain readability and usability.

### Component-Specific Responsive Behavior

| Component | Responsive Behavior |
| --- | --- |
| Workspace | Adaptive navigation and content spacing |
| Project Cards | Responsive card grid |
| Task Board | Three status columns at widths of 1280px and above |
| Market Intelligence | Four metric columns at widths of 1280px and above |
| Market Intelligence | Two metric columns below 1280px |
| Market Intelligence | Single metric column at widths of 360px and below |
| Market Data Controls | Compact layouts at widths of 480px and below |
| Token Search | Wrapping search controls at widths of 480px and below |

Responsive behavior is determined by available screen space
and component usability rather than device names alone.

## Interface Components

### Buttons

- Primary buttons use the theme accent color
- Secondary buttons use neutral surfaces and borders
- Destructive actions use semantic error colors
- Disabled buttons clearly communicate unavailable actions
- Interactive buttons provide hover and focus states
- Icon-only buttons include accessible labels

### Forms

- Visible labels for form fields
- Consistent input styling
- Clear validation messages
- Required field indicators
- Accessible keyboard navigation
- Responsive form layouts
- Disabled controls during active submission
- Password visibility controls where appropriate

### Cards

- Consistent surface colors
- Subtle borders
- Minimal shadows
- Consistent internal spacing
- Clear content hierarchy
- Responsive content arrangements

Cards are used throughout the application to organize
research projects, tasks, summary information, and
financial metrics.

### Modals

- Reusable project and task forms
- Clear titles and action buttons
- Accessible keyboard interaction
- Delete confirmation dialogs
- Responsive dimensions
- Protection against accidental dismissal during submission

The application uses reusable dialog components to
maintain consistent modal behavior.

### Task Status

| Status | Semantic Color |
| --- | --- |
| To Do | Neutral |
| In Progress | Warning |
| Done | Success |

Task status is communicated through text as well as color.

The task board groups tasks according to their current status.

Each status section displays the corresponding task count
and an appropriate empty state when no tasks exist.

### Progress Indicators

Project completion is calculated by dividing the number of
completed tasks by the total number of tasks and multiplying
the result by 100.

Projects without tasks display zero percent completion.

Progress indicators include both a visual bar and a
numerical percentage.

Progress information is derived from actual task statuses
rather than maintained as a separate manually updated value.

## Token Discovery Interface

Token discovery extends the existing project creation
and editing forms.

The interface supports:

- Explicit token search
- Search by token name, symbol, or contract address
- Clear search controls
- Readable token search results
- Token name and symbol identification
- Blockchain network identification
- Token contract address identification
- Token selection
- Manual token information entry
- Loading, error, and empty states

Search results are displayed within a bounded, scrollable
interface to prevent large result collections from
overwhelming the project form.

Selecting a token populates the corresponding token fields
without replacing the project name or description.

The interface remains consistent with existing form styling
and supports both application themes.

## Market Intelligence Interface

The market intelligence panel provides supplementary
financial information within the research workspace.

The panel is positioned between the project summary
information and the research task management interface.

### Financial Metrics

| Metric | Presentation |
| --- | --- |
| Token Price | USD currency with appropriate precision |
| 24-Hour Price Change | Signed percentage |
| Market Capitalization | USD currency with compact formatting |
| Fully Diluted Valuation | USD currency with compact formatting |
| Protocol TVL | USD currency with compact formatting |
| Pool Liquidity | USD currency with compact formatting |
| 24-Hour Pool Volume | USD currency with compact formatting |
| Market Cap / TVL | Numeric ratio with an x suffix |

Financial metrics use monospace typography where appropriate.

Large financial values use compact currency formatting
to improve readability.

Small token prices retain meaningful numeric precision.

Positive and negative price changes use semantic colors
and signed percentage values.

Unavailable financial information is identified explicitly
rather than incorrectly displayed as zero.

### Financial Information Hierarchy

The market intelligence panel includes:

- Section heading
- Refresh control
- Responsive financial metric grid
- Available protocol identification
- Available liquidity pool identification
- External data source attribution
- Data retrieval timestamp
- Financial data limitations

Protocol-level TVL is distinguished from pool-specific
liquidity and trading volume.

CoinGecko and DefiLlama are identified as external
financial data sources where applicable.

### Market Intelligence States

The market intelligence interface supports:

- Missing token information
- Loading financial information
- Available financial information
- Partially unavailable financial information
- External API errors
- Manual refresh

External market data failures must not prevent users
from managing research projects or tasks.

Market intelligence remains supplementary to the
application's core research management functionality.

## Theme Management

The application supports light and dark themes.

- Respect system theme preferences on initial visit
- Allow users to manually switch themes
- Persist selected themes using localStorage
- Maintain consistent functionality across both themes
- Use CSS custom properties for theme-dependent styling
- Use React Context API for global theme management

Theme preferences are managed through the shared theme
provider and applied to the document.

Components inherit theme-dependent colors through
CSS custom properties.

Both themes support authentication, research management,
token discovery, and financial market intelligence.

## Accessibility

The application targets WCAG 2.2 Level AA accessibility.

Design and implementation considerations include:

- Minimum 4.5:1 contrast ratio for normal text
- Minimum 3:1 contrast ratio for large text
- Visible keyboard focus indicators
- Semantic HTML elements
- Accessible form labels
- Descriptive validation and error messages
- Keyboard-accessible interactive controls
- Reduced motion preference support
- Status indicators that do not rely exclusively on color
- Readable financial information
- Accessible dialog interaction
- Responsive layouts without unintended horizontal overflow

Accessibility considerations are evaluated through manual
testing and Lighthouse assessments.

Previously recorded Lighthouse results are documented in
the frontend testing documentation.

Lighthouse accessibility scores do not independently
establish complete WCAG 2.2 Level AA compliance.

## Application States

Reusable interface components accommodate:

- Loading states
- Empty states
- Error states
- Success states
- Disabled states
- Unavailable external data states

Application feedback should clearly communicate the
current state without exposing sensitive implementation
details.

Loading and error states should remain visually consistent
with the application's established design system.

## Design Constraints

- Functionality before decoration
- No unnecessary gradients or glow effects
- Minimal animation
- Consistent component styling
- Responsive layouts
- Clear information hierarchy
- Restrained use of accent colors
- No dependency on external market data for core functionality
- No unnecessary visual complexity
- Consistent functionality across light and dark themes

## Implementation

The design system is implemented using CSS custom
properties, reusable React components, and global theme
management through the Context API.

### Stylesheet Organization

| File | Responsibility |
| --- | --- |
| frontend/src/index.css | Global styles and shared design tokens |
| frontend/src/styles/auth.css | Authentication interface |
| frontend/src/styles/workspace.css | Workspace layout and navigation |
| frontend/src/styles/projects.css | Project management interface |
| frontend/src/styles/tasks.css | Task management interface |
| frontend/src/styles/tokens.css | Token discovery and market intelligence |

Shared design tokens establish the visual foundation
for individual application stylesheets.

Feature-specific stylesheets maintain separation of
concerns while reusing the established design system.

### Theme Management Files

- frontend/src/context/ThemeContext.js
- frontend/src/context/ThemeProvider.jsx
- frontend/src/hooks/useTheme.js

### Reusable Interface Components

- Modal
- ConfirmDialog
- PasswordInput
- AuthLayout
- WorkspaceLayout
- Sidebar
- ProjectCard
- ProjectForm
- TaskBoard
- TaskCard
- TaskForm
- TokenSearch
- TokenMarketData

Reusable components maintain consistent application
behavior and visual presentation.

## Design Evolution

The original wireframes and mockups established the
application's visual direction before implementation.

The final application retains the original tactical
minimalist design philosophy while incorporating
refinements made during development.

Implemented refinements include:

- Card-based research project listings
- Adaptive task board layouts
- Reusable form and confirmation dialogs
- Persistent theme preferences
- Token discovery within project forms
- Responsive financial market intelligence
- External financial data source attribution
- Graceful handling of unavailable financial information

The original wireframes and mockups remain in the
repository as historical planning and design artifacts.

They are not intended to represent every feature of
the final implemented application.

## Proposed Design Extensions

### SG-01: Token Information and Research Resources

A future research resources section may provide
access to available token information and external links.

Potential resource categories include:

- Official project websites
- Whitepapers
- Protocol documentation
- Blockchain explorers
- Source code repositories
- Community and social links

The proposed interface should:

- Reuse existing design tokens
- Maintain consistent surface and border styling
- Clearly categorize research and community resources
- Use appropriate text labels and icons
- Identify external links
- Display metadata source attribution
- Handle loading, error, and unavailable states
- Support light and dark themes
- Support desktop, tablet, and mobile layouts
- Preserve access to existing market intelligence and tasks

Optional manual resource management should reuse
existing form and validation patterns.

The final component layout will be determined if
the stretch goal is implemented.

### SG-02: Web3 Wallet Authentication

Future wallet authentication should complement
the existing authentication interface.

Potential interface considerations include:

- Wallet connection controls
- Wallet connection status
- Authentication message signing feedback
- Loading and error states
- Clear authentication instructions
- Consistency with existing authentication styling

Wallet authentication should not replace the existing
email and password authentication interface.

Both design extensions remain proposed and have not
been implemented.

## Design Verification

The application design has been evaluated through
manual frontend testing, responsive layout testing,
theme verification, and Lighthouse assessments.

Responsive testing has included the following
viewport widths:

- 320px
- 390px
- 768px
- 1024px
- 1440px

Testing documentation records the application state
and observed results at the time of each assessment.

New interface functionality must be tested before
being marked complete.

## Related Documentation

- [Design References](design-references/README.md)
- [Wireframes](wireframes/README.md)
- [UI Mockups](mockups/README.md)
- [Application Architecture](architecture.md)
- [Application Requirements](requirements.md)
- [Frontend Testing](frontend-testing.md)
- [Integration Testing](integration-testing.md)
- [Expanded Market Intelligence](defillama-integration.md)
- [Project README](../README.md)
