[Polski](2026-11-30-ecu-explorer.md) | [English](2026-11-30-ecu-explorer.en.md) | [Deutsch](2026-11-30-ecu-explorer.de.md)

# ECU explorer verification

## Scope

Base e62736c plus isolated ECU interface changes. The separate model and sequential scanning were committed in e62736c. Parallel uncommitted module and localization changes are outside this result.

## Results

545 tests in the complete clean suite passed, with zero failures or skips. This includes 40 ECU and existing OBD screen tests. Types, lint, web export and Android/iOS Hermes export passed. Protocol tests exercise the actual driver and parser with a controlled transport; they do not replace vehicle testing.

RED/GREEN tests cover missing card and scanning implementation, cancellation, wrong response addressing and screen integration. Independent review found result loss after failed reconnection: a test reproduced the loss of two reports, and the fix preserves both and allows saving them. All 40 tests passed after the fix; review approved the scope without further blocking findings. Animation lifecycle tests cover system reduced motion, a late accessibility preference result, backgrounding, focus, pause and resume.

## Limitations

No actual vehicle measurements or phone visual checks were performed. Manufacturer diagnostics for every module were not added. Animations are educational and do not control the vehicle. Previously built 0.7.0/build 10 packages use source 59b916f and do not include this later interface; the new interface requires another application build.
