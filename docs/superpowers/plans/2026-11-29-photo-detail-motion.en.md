[Polski](2026-11-29-photo-detail-motion.md) | [English](2026-11-29-photo-detail-motion.en.md) | [Deutsch](2026-11-29-photo-detail-motion.de.md)

# Photo detail and car scene transitions

Add fit and 2× zoom controls with panning on both axes. Return to the complete frame when switching photographs or retrying. Preserve author, license, explicit selection and the previous stored choice on failure.

The body/paint transition should cover the complete scene, preserve geometry and wheel phase, stop when hidden and skip motion when reduced motion is enabled.

Tests before implementation: zoom only after loading, image dimensions, reset on navigation/retry and animation cleanup. Then full tests, TypeScript, lint, documentation, web/iOS/Android exports and 320 px/desktop UI checks. Execute inline and push to main as requested.

Verification: 463 tests passed, together with TypeScript, lint, documentation and web/iOS/Android JavaScript exports. UI checks at 320 px and desktop covered actual BMW G20 proportions, centering, detail panning, frame bounds and restoring the complete photograph. Body/paint changes during preview and stopping animation were also checked. Web looks up image size when load events provide no dimensions. Review findings concerning web centering and gestures were resolved. Parallel trip-journal and GPS statistics changes were preserved; full tests were repeated after integration. Physical phone and OBD testing was not performed.
