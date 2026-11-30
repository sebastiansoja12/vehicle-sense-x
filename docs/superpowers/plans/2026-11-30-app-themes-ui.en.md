[Polski](2026-11-30-app-themes-ui.md) | [English](2026-11-30-app-themes-ui.en.md) | [Deutsch](2026-11-30-app-themes-ui.de.md)

# Application themes and UI alignment

Goal: add Light, Dark and Sport appearances to the existing application and finish aligning buttons and labels. The user requested autonomous implementation and publication on main.

Decision: shared palettes and reactive preferences through useSyncExternalStore. Duplicate screens would increase maintenance; remounting the application could discard form or recording state. Each screen reads current colors and palette-dependent local styles. Dark instrument panels retain their own readable contrast.

Implementation plan:

1. Test persistence, restoration, storage failures, concurrent changes and text contrast.
2. Add three palettes, a shared preference and a Settings picker. Store the preference separately from garage data. Preserve the active theme after a write failure and keep the application usable after a read failure.
3. Migrate shared screens, forms, local styles and navigation to the active palette. Theme changes must not remount business providers.
4. Align OBD transport choices, diagnostic action spacing, accessory filters and actions, back navigation and photo controls.
5. Run tests, TypeScript, lint, documentation checks and web/iOS/Android exports from an isolated change set. Inspect actual small and wide previews, theme persistence and restoration; request a review, then push main.

Scope excludes garage data changes, OBD connection logic and system CarPlay/Android Auto displays. Browser checks do not replace testing on a physical phone.
