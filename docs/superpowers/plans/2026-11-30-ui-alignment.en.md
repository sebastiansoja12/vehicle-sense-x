[Polski](2026-11-30-ui-alignment.md) | [English](2026-11-30-ui-alignment.en.md) | [Deutsch](2026-11-30-ui-alignment.de.md)

# Button and text alignment

Align card values across varying label lengths, reserve two lines for shortcut captions, give Edit/Delete actions consistent sizing and wrap header actions rather than squeezing text. Preserve handlers, disabled states and font scaling. Update shared components without new dependencies.

Check the UI at 320 and 390 px and desktop: home, garage, statistics, headings and form. Run existing tests, TypeScript, lint and exports. Preserve parallel feature changes and push to main.

Result: 482 tests passed, together with TypeScript, lint, documentation checks and web/iOS/Android JavaScript exports. UI checks at widths 320, 390 and 1280 px covered shortcut captions, statistic values, heading actions, garage, form and expenses. At 320 px, Edit/Delete share the same row and measure 133 × 48 px; the first two statistic values have identical vertical positions. Code review found no blockers. Native devices and system font scaling were not tested. Parallel feature changes were excluded from this scope.
