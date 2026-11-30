[Polski](2026-11-30-ecu-explorer.md) | [English](2026-11-30-ecu-explorer.en.md) | [Deutsch](2026-11-30-ecu-explorer.de.md)

# ECU explorer implementation plan

## Goal and design

After scanning, users see a separate card for each discovered responding CAN controller and saved reports. Names come exclusively from Service 09 0A; addresses, fault codes and sensor sets never substitute for identification. An unidentified controller stays unknown. Descriptions and animation explain its role without implying live measurements or actuator tests.

## Architecture and constraints

The existing ELM327 driver and reports remain the data source. Scanning discovered ECUs is sequential and read only. Each completed report retains its scope; an error or cancellation stops further queries while preserving completed results for saving. History and imports have visible labels. Standard OBD2 is not a complete manufacturer module inventory. No new dependencies or garage schema changes. Animation respects reduced motion, focus loss and app backgrounding.

## Task 1 — data and scanning

- [x] RED tests for scopes, identification, imports, cancellation and wrong CAN responses.
- [x] Card model in mobile/src/obd/ecu-explorer.ts and sequential scanning in mobile/src/obd/ecu-scan.ts; GREEN tests through the existing parser and driver.

## Task 2 — screen and animation

- [x] Cards, expandable explanations, scoped report, sequential scanning and saving completed results in DiagnosticsScreen; role diagram with motion controls.
- [x] Interaction and animation lifecycle tests; typecheck, lint and the full test suite.

## Task 3 — delivery

- [x] PL/EN/DE documentation and verification evidence, independent review, commit and push exclusively to main.

## Review focus

Another vehicle's report must never enter a card. Merely viewing a card must not select a controller or grant clearing permission. Incomplete reports are never published. Saving multiple results preserves existing history. Animation sends no vehicle commands. Source changes after release 0.7.0 are not included in the already built binaries.
