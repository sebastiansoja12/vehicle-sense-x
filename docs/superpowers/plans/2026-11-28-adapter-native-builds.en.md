[Polski](2026-11-28-adapter-native-builds.md) | [English](2026-11-28-adapter-native-builds.en.md) | [Deutsch](2026-11-28-adapter-native-builds.de.md)

# New builds with automatic adapter recognition

[Spec](../specs/2026-11-28-automatic-adapter.en.md)

Version 0.6.1/build 9 includes adapter selection by name, automatic BLE setup and discovery of the default or remembered Wi-Fi profile. It also includes Live Data session reports, the current cockpit and navigation committed on main.

Build signed APK and AAB with the existing Expo key and an iOS Release simulator package without an Apple team. No store submission. Build source must match committed main; parallel uncommitted changes are excluded.

Check source tests, types, lint, PL/EN/DE documentation, exports, signatures, versions, permissions, drivers, recognition paths in Hermes and 16 KB library alignment. Physical adapter tests and a signed App Store IPA remain outside available verification.

## Steps

- [ ] 0.6.1/build 9; main; source tests; typecheck; lint; PL/EN/DE.
- [ ] EAS preview APK; production AAB; native-check iOS simulator.
- [ ] SHA-256; signatures; native modules; Hermes; 16 KB; privacy.
- [ ] PL/EN/DE verification; commit; push main.
