[Polski](2026-11-29-adapter-native-builds.md) | [English](2026-11-29-adapter-native-builds.en.md) | [Deutsch](2026-11-29-adapter-native-builds.de.md)

# Automatic adapter recognition builds · 0.6.1 / 9

Signed Android APK/AAB and iOS Release simulator packages from committed source 69bfb29 have been verified. They include adapter selection by name, automatic BLE setup, remembered/default Wi-Fi profile discovery, Live Data session reports and the committed cockpit and navigation.

## Source verification

All 414 tests of the exact build source passed without skips. Types, lint, PL/EN/DE documentation and web and iOS/Android Hermes exports pass. Each of the 183 EAS mobile archive files matches its Git object in that commit; parallel uncommitted changes are excluded.

[GitHub Actions](https://github.com/sebastiansoja12/vehicle-sense-x/actions/runs/46179195460) · 69bfb29

## Packages

APK and AAB have identical DEX and use the existing Expo-managed certificate. Signatures, package com.vehiclesensex.app, version 0.6.1/build 9, minSdk 24, targetSdk 36, disabled debugging and disabled system backup were checked. Permissions match 0.4.0. Each package has 54 64-bit libraries aligned to at least 16 KB; APK ZIP entries are also aligned, and bundletool 1.18.3 accepts the AAB with PAGE_ALIGNMENT_16K.

The final packages contain BLE, Android Classic, TCP, Speech and VehicleRadio modules and Hermes code with detectWifiProfile, automaticBleProfile, adapterDisplayName, vehiclesensex:last-transport:v1 and vehiclesensex-live-session. This confirms build contents, not operation with every adapter.

iOS contains arm64 and x86_64, an ad-hoc signature without an Apple team and 15 privacy manifests without tracking domains. CarPlay is disabled: no CarPlay scene or entitlement. This is a simulator package, not an App Store IPA.

| Package | Bytes | Metadata and SHA-256 |
| --- | ---: | --- |
| Android APK | 110267804 | [Result](2026-11-29-android-061-apk-artifact.json) |
| Android AAB | 75946172 | [Result](2026-11-29-android-061-aab-artifact.json) |
| iOS simulator | 29073819 | [Result](2026-11-29-ios-061-artifact.json) |

[Android APK](https://expo.dev/accounts/rubisco4471/projects/vehiclesensex/builds/5f55567e-c862-4f49-8ac9-672c65dd3216) · [Android AAB](https://expo.dev/accounts/rubisco4471/projects/vehiclesensex/builds/43c41037-40be-474e-bb02-41e492783025) · [iOS](https://expo.dev/accounts/rubisco4471/projects/vehiclesensex/builds/833d4318-7d3a-4378-bdd5-0c82f5a22fdb)

## Verification limits

Packages have not been launched on a phone or simulator; full Xcode is unavailable locally. Physical BLE/Classic/Wi-Fi connections, permissions, radio and native PDF sharing require device testing. An active Apple Developer account is still required for a signed App Store IPA. No store submission was performed.

[Connection guide](../../mobile/ADAPTER-CONNECTION.en.md) · [Live Data reports](../../mobile/LIVE-DATA-REPORTS.en.md)
