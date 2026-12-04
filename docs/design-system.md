# DeFi Sentinel — Design System

## Design Philosophy

DeFi Sentinel follows a tactical minimalist design philosophy
that combines professional fintech styling with a cybersecurity
inspired visual identity.

The interface prioritizes functionality, clarity, consistency,
accessibility, and efficient information presentation.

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

### Semantic Colors

| Status | Dark Mode | Light Mode |
| --- | --- | --- |
| Success | #22C55E | #15803D |
| Warning | #F59E0B | #B45309 |
| Error | #F87171 | #B91C1C |
| Neutral | #94A3B8 | #475569 |

Semantic colors communicate application feedback and task status.

Color must not be the sole indicator of status or meaning.

## Typography

### Font Families

- Primary: Inter
- Monospace: IBM Plex Mono
- Fallback: System fonts

Inter is used for navigation, headings, labels, descriptions,
forms, and general interface content.

IBM Plex Mono is used for numerical metrics, token symbols,
contract addresses, and technical identifiers.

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

## Spacing

The application uses a consistent spacing scale based on
increments of four pixels.

| Token | Value |
| --- | --- |
| XS | 4px |
| SM | 8px |
| MD | 16px |
| LG | 24px |
| XL | 32px |
| 2XL | 48px |

## Border Radius

| Component | Radius |
| --- | --- |
| Buttons | 6px |
| Form Inputs | 6px |
| Cards | 8px |
| Modals | 8px |
| Progress Bars | 9999px |

## Iconography

The application will use Lucide icons for consistent,
minimalist interface iconography.

Icons should support navigation, actions, and status
indicators without introducing unnecessary visual complexity.

Icon-only controls must include accessible labels.

## Layout

### Desktop

- Persistent sidebar navigation
- Header with workspace context
- Responsive main content area
- Grid-based dashboard metrics
- Table-based project listings
- Three-column Kanban task board

### Tablet

- Collapsible sidebar navigation
- Responsive dashboard grids
- Flexible project listings
- Adaptive task board layout

### Mobile

- Collapsible navigation drawer
- Stacked dashboard metrics
- Card-based project listings
- Vertically stacked task status columns
- Responsive forms and dialogs

### Responsive Breakpoints

| Screen Size | Width |
| --- | --- |
| Mobile | Below 768px |
| Tablet | 768px to 1023px |
| Desktop | 1024px and above |

## Interface Components

### Buttons

- Primary buttons use the theme accent color
- Secondary buttons use neutral surfaces and borders
- Destructive actions use semantic error colors
- Disabled buttons clearly communicate unavailable actions
- Interactive buttons provide hover and focus states

### Forms

- Visible labels for all form fields
- Consistent input styling
- Clear validation messages
- Required field indicators
- Accessible keyboard navigation
- Responsive form layouts

### Cards

- Consistent surface colors
- Subtle borders
- Minimal shadows
- Consistent internal spacing
- Clear content hierarchy

### Modals

- Reusable project and task forms
- Clear titles and action buttons
- Accessible keyboard interaction
- Delete confirmation dialogs
- Responsive dimensions

### Task Status

| Status | Semantic Color |
| --- | --- |
| To Do | Neutral |
| In Progress | Warning |
| Done | Success |

Task status must be communicated through text as well as color.

### Progress Indicators

Project completion is calculated by dividing the number of
completed tasks by the total number of tasks and multiplying
the result by 100.

Projects without tasks display zero percent completion.

Progress indicators include both a visual bar and a
numerical percentage.

## Theme Management

The application supports light and dark themes.

- Respect system theme preferences on initial visit
- Allow users to manually switch themes
- Persist selected themes using localStorage
- Maintain consistent functionality across both themes
- Use CSS custom properties for theme-dependent styling
- Use React Context API for global theme management

## Accessibility

The application targets WCAG 2.2 Level AA accessibility.

- Minimum 4.5:1 contrast ratio for normal text
- Minimum 3:1 contrast ratio for large text
- Visible keyboard focus indicators
- Semantic HTML elements
- Accessible form labels
- Descriptive validation and error messages
- Keyboard-accessible interactive controls
- Reduced motion preference support
- Status indicators that do not rely exclusively on color

## Application States

Reusable interface components should accommodate:

- Loading states
- Empty states
- Error states
- Success states
- Disabled states

## Design Constraints

- Functionality before decoration
- No unnecessary gradients or glow effects
- Minimal animation
- Consistent component styling
- Responsive layouts
- No dependency on external market data for core functionality

## Implementation

The design system will be implemented using CSS custom
properties, reusable React components, and global theme
management through the Context API.

The design system may be refined during implementation
to improve accessibility, usability, and responsiveness.

## Related Documentation

- [Design References](design-references/README.md)
- [Wireframes](wireframes/README.md)
- [UI Mockups](mockups/README.md)