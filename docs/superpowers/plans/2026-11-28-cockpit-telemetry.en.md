[Polski](2026-11-28-cockpit-telemetry.md) | [English](2026-11-28-cockpit-telemetry.en.md) | [Deutsch](2026-11-28-cockpit-telemetry.de.md)

# Cockpit telemetry

A selectable enlarged parameter, additional ECU measurements, chart and statistics from actual session samples.

Reuse the PID catalogue, Live report validation and the limit of 8 selected PIDs. Selecting a new PID stops Live before changing configuration.

Keep vehicles, adapters, ECUs, full reports and Live separate. Preserve missing values, zero, breaks, chronology and a 60-sample / 5-minute window.

Data tests first, then the component and existing controller integration. TypeScript, lint, full tests, PL/EN/DE documentation, fresh export and mobile UI review.

OBD hardware and a physical phone require separate verification.

`mobile/src/cockpit-telemetry.ts`, `mobile/src/CockpitTelemetry.tsx`, `mobile/src/DiagnosticCockpit.tsx`, `mobile/src/cockpit.ts`, `mobile/src/obd/DiagnosticsScreen.tsx`, `mobile/tests/cockpit-telemetry.test.mjs`.

Result: the prepared commit passed 399 tests, TypeScript, lint and documentation checks. JavaScript web/iOS/Android exports used a cleared bundler cache. Speed, oil temperature and ECU voltage selection and missing readings were checked at 320/390 px and the default desktop viewport. Parallel uncommitted controller and test changes are excluded from this commit.
