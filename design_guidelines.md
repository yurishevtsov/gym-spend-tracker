# Design Guidelines: Membership Cost Tracker

## Design Approach
**System-Based Approach** - Utility-focused productivity tool inspired by Linear's minimalism and Notion's clarity. This is a data-centric application prioritizing information hierarchy and efficient interaction over visual flair.

## Typography
- **Primary Font**: Inter or System Font Stack (native feel)
- **Hierarchy**: 
  - Large metrics: text-4xl to text-5xl, font-semibold
  - Section headers: text-xl, font-semibold
  - Body/labels: text-base, font-medium
  - Secondary info: text-sm, text-gray-600

## Layout System
**Spacing Primitives**: Use Tailwind units of 3, 4, 6, 8, 12, 16
- Consistent padding: p-6 for cards, p-8 for main containers
- Gap spacing: gap-4 for tight groups, gap-8 for section separation
- Max-width: max-w-2xl for main content (focused, scannable)

## Component Structure

### Initial Setup Wizard
- **Multi-step form** with progress indicator (3 steps)
- Step 1: Membership start date picker
- Step 2: Monthly billing amount input
- Step 3: Optional annual fee (toggle + conditional date/amount fields)
- Large, friendly input fields with clear labels above
- Single prominent "Continue" button, ghost "Back" button
- Centered layout, max-w-md container

### Main Dashboard
- **Top Metrics Panel**: 3-column grid (grid-cols-3) with key stats
  - Total Spent (prominent, large number)
  - Days Elapsed (medium emphasis)
  - Cost Per Day (calculated, highlighted)
- Each metric in bordered card with subtle shadow
- **Timeline Section**: Below metrics, full-width
  - Chronological list of billing events
  - Each entry: date (left), event type (center), amount (right, bold)
  - Alternating subtle backgrounds for readability
  - Monthly charges and annual fees visually distinguished
- **Settings Button**: Top-right, ghost style, opens edit modal

### Edit Configuration Modal
- Overlay with backdrop blur
- Centered card, max-w-lg
- Same fields as setup wizard, pre-filled
- "Save Changes" primary button, "Cancel" ghost button
- Real-time recalculation preview

## Interaction Patterns
- **Form Focus**: Bold border on active inputs (ring-2)
- **Disabled States**: Reduced opacity (opacity-50) for inactive options
- **Validation**: Inline error messages below fields (text-red-600, text-sm)
- **Data Changes**: Instant calculation updates (no loading states needed)

## Visual Treatment
- **Cards**: Subtle borders (border-gray-200), minimal shadow (shadow-sm)
- **Contrast**: Use weight and size hierarchy over color variety
- **Whitespace**: Generous spacing between sections (space-y-8)
- **Responsive**: Single column on mobile, maintain metric grid on tablet+

## No Images Required
This is a data utility app - no hero images or decorative graphics needed. Focus on typography and data clarity.

## Key Design Principles
1. **Clarity First**: Numbers should be instantly scannable
2. **Minimal Friction**: Setup in under 60 seconds
3. **Trust Through Precision**: Show exact calculations, dates, and breakdowns
4. **Persistent Context**: Always visible metrics, easy access to edit
5. **No Animations**: Static, instant updates for data changes