[Polski](2026-11-29-model-photo-preview.md) | [English](2026-11-29-model-photo-preview.en.md) | [Deutsch](2026-11-29-model-photo-preview.de.md)

# Model photo preview and animated system selection

Goal: compare photographs of a specific model in a large preview before saving and smoothly move the system highlight.

Implement inline without questions as requested. Keep Commons attribution, stored selection and owner photo priority. Do not infer model-year compatibility from photographs. No new dependencies.

Add behavior tests for the viewer and marker motion; observe failures before implementation. Add a modal with previous/next navigation, caption, license, retry and an explicit selection action. Connect the car card and search results; preserve the saved choice on failure. Animate selection and respect reduced motion. Run tests, TypeScript, lint, documentation checks and exports. Check the small-screen UI, review and push to main.

Verification: 430 tests, TypeScript, lint, documentation and fresh web/iOS/Android JavaScript exports passed. UI checks covered the large preview, four BMW G20 results, navigation, saving and restoring the original choice, system highlighting and starting/stopping the animation preview. Checked at 320 px and desktop. Code review found no blockers. Physical phone and OBD connection testing was not performed.
