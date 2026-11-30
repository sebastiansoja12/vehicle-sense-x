[Polski](2026-11-30-theme-controls.md) | [English](2026-11-30-theme-controls.en.md) | [Deutsch](2026-11-30-theme-controls.de.md)

# Theme and chart controls

Goal: make selected states and control alignment consistent in fuel charts, oil checks, cost history, trip journal and Live Data. Reuse existing button styles and palettes without adding components or changing data.

Plan:

1. Test native and browser selected states for chart ranges and trip/cost filters.
2. Apply shared active-button and label colors. Allow labels to wrap and align control widths and heights.
3. Run tests, TypeScript, lint, documentation checks and web/iOS/Android exports from an isolated change set. Inspect a small preview without modifying garage data and publish on main.

Limitation: browser previews do not replace testing on a physical phone. Chart data and filtering behavior remain unchanged.
