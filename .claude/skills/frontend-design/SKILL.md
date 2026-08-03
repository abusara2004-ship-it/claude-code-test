# Frontend Design Skill — Design to Code

Use this Skill to implement frontend components and pages from design intent or Figma designs. It ensures deliberate visual direction, accessible UX, and responsive layouts before writing code.

## Pre-Implementation: Design Direction

Before writing any component code, establish the design context:

1. **Audience & Goal**
   - Who uses this feature?
   - What problem does it solve?

2. **User Journey**
   - Happy path (primary user flow)
   - Content hierarchy (what matters first?)
   - Interaction model (click, drag, type, etc.)

3. **Visual Direction**
   - Brand colors, typography, spacing system
   - Light/dark mode support
   - Mood (professional, playful, minimal, etc.)
   - Reference designs or style guide

4. **Responsive Design**
   - Mobile-first breakpoints (320px, 768px, 1024px, 1440px)
   - Touch targets (min 44px × 44px)
   - Readability constraints (line length, font size)

5. **Accessibility & States**
   - Focus states (keyboard nav)
   - Loading states (skeleton, spinner)
   - Error states (validation, network failure)
   - Empty states

## Figma Integration (when applicable)

If you have a Figma design:

1. **Extract design context**
   ```
   Tell Claude: "Get the design context from [Figma URL]"
   Claude will extract colors, typography, components, layout system
   ```

2. **Identify components**
   - Reusable buttons, inputs, cards, etc.
   - Variants (primary, secondary, disabled, loading)
   - Spacing tokens

3. **Map to code structure**
   - Component hierarchy (which components nest where)
   - Props (size, variant, disabled, loading, etc.)
   - Event handlers (onClick, onChange, etc.)

## Implementation Workflow

### Step 1: Create a Component Spec
Document the component before coding:

```typescript
// Button.spec.md
## Button Component

**Variants:** primary, secondary, outline
**Sizes:** small (32px), medium (40px), large (48px)
**States:** normal, hover, active, disabled, loading
**Props:** variant, size, disabled, loading, onClick, children, aria-label
**Accessibility:** Keyboard focusable, screen reader label required
**Responsive:** No special breakpoint handling (inherits parent width)
```

### Step 2: Implement Component
- Use TypeScript for type safety
- Export component and types for other modules
- Include prop documentation (JSDoc)
- Support both light and dark themes (CSS variables)

### Step 3: Acceptance Checks
- [ ] Component renders at all specified sizes
- [ ] All variants visually distinct
- [ ] Hover/active/disabled states clear
- [ ] Keyboard navigation works (Tab, Enter, Escape)
- [ ] Screen reader announces component purpose
- [ ] Dark mode works (no hardcoded colors)
- [ ] Responsive: looks good at 320px, 768px, 1440px
- [ ] Loading state shows progress indication
- [ ] Error state communicates issue clearly

### Step 4: Visual Regression Test
- Screenshot at breakpoints
- Compare against design (if from Figma)
- Check for pixel drift or misalignment

## Common Patterns

### Button
- Size prop (small, medium, large)
- Variant prop (primary, secondary, outline, danger)
- Loading state with spinner + disabled
- Icon support (left/right)
- Full-width option

### Input / Textarea
- Label (required for a11y)
- Placeholder (no placeholder-as-label)
- Error message and error state styling
- Helper text below input
- Disabled state
- Focus outline (min 2px)

### Modal / Dialog
- Backdrop click closes (or not, configurable)
- Escape key closes
- Focus trap (Tab cycles within modal)
- Close button visible and accessible
- Announce title to screen readers

### List / Table
- Sorted columns (visual indicator)
- Pagination or infinite scroll
- Empty state message
- Loading skeleton
- Selection (checkbox) if needed

## Non-Goals

Do NOT use this Skill for:
- Backend state management / data fetching (separate concern)
- Performance optimization (measure first, optimize later)
- Design system library creation (use separate design-system Skill)
- Animation library setup (CSS-first, add libraries only if needed)

## Trade-offs

- **Design-first**: Slower upfront, fewer rework cycles, clearer UX
- **Accessibility first**: More HTML, clearer semantics, broader audience
- **Type safety**: More TypeScript, fewer runtime bugs, better IDE support
- **Light/dark mode**: More CSS variables, more testing, more user choice

## Rollback

If a design direction isn't working:
1. Revert commits: `git revert <commit-hash>`
2. Start fresh with a different design approach
3. Do not force a design if it feels wrong

## After Implementation

Report:
- Component(s) implemented and variants covered
- Accessibility checklist result (all passed)
- Responsive breakpoints verified
- Dark mode support confirmed
- Known limitations or trade-offs
- Any deviations from the original design and why
