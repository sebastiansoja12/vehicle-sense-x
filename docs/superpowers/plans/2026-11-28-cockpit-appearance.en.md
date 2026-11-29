[Polski](2026-11-28-cockpit-appearance.md) | [English](2026-11-28-cockpit-appearance.en.md) | [Deutsch](2026-11-28-cockpit-appearance.de.md)

# Cockpit appearance and model photographs

Remember the selected Commons photograph per vehicle and its make/model/year, without VIN or registration. Preserve author, license, URL validation, write failures and clearing the selection. Owner photographs take precedence.

The vehicle card switches between diagram and photograph. Every overlay uses the SVG projection. Wheels rotate only with fresh ECU speed or a labelled preview; reduced motion, background and focus loss stop animations.

Test photo storage, vehicle scope, corrupt data and geometry before implementation. Then TypeScript, lint, full tests, fresh exports and mobile UI checks.

Store metadata and URL without persistently downloading the image file. Internet photographs still require a network. Physical phone and OBD checks remain outstanding.

`mobile/src/CockpitVehicle.tsx`, `mobile/src/CockpitIdentity.tsx`, `mobile/src/DiagnosticCockpit.tsx`, `mobile/src/vehicle-images.ts`, `mobile/src/vehicle-image-choice.ts`, `mobile/src/useVehicleImage.ts`, `mobile/src/car-animation.ts`.

Result: 423 tests passed, including after integrating the latest main; TypeScript, lint and documentation passed. Fresh JavaScript web/iOS/Android exports completed. Browser checks covered model/generation search, selecting a real attributed Commons photograph, restoring selection after reload, diagram/photo switching and starting/stopping animation preview at 320/390 px and desktop. Deferred-operation tests confirm read/write/remove ordering across view remounts.
