[Polski](2026-11-30-widgets-native-builds.md) | [English](2026-11-30-widgets-native-builds.en.md) | [Deutsch](2026-11-30-widgets-native-builds.de.md)

# Notification and widget builds · 0.7.0 / 10

## Source and verification

All three EAS builds finished successfully. Source: 59b916fa3ceb78ffc9f246436796c92d357169ee. Each of the 213 input archive files matches its Git object. Parallel changes outside that commit are excluded, including the later ECU explorer. Source tests: 518 passed, zero failures or skips. Types, lint, web export, Android/iOS Hermes and compilation of actual widget layouts passed earlier. [GitHub Actions](https://github.com/sebastiansoja12/vehicle-sense-x/actions/runs/46368007309) completed successfully.

## Android

APK and AAB: com.vehiclesensex.app, version 0.7.0/build 10, minSdk 24, targetSdk 36, debugging and system backup disabled. Signatures use the existing Expo certificate. Verified 58 64-bit libraries aligned to at least 16 KB, APK file alignment and AAB validity with bundletool 1.18.3. Added permission versus 0.6.1: android.permission.FOREGROUND_SERVICE. No camera, microphone, background location or broad photo access permissions were added.

Both packages contain two widget receivers, a compiled layout registry, the SDK rendering runtime and the existing BLE, Classic, TCP, Speech and VehicleRadio modules. The registry contains only VehicleSenseXDiagnostic and VehicleSenseXService, with generic initial gallery data. APK resource names are optimized; their contents were verified. Neither package was submitted to Google Play.

## iOS

The simulator archive contains arm64 and x86_64, version 0.7.0/build 10 and the com.vehiclesensex.app.widgets WidgetKit extension. Ad-hoc signatures, two widget kinds and layout registries in both app and extension were checked. Both configurations name group.com.vehiclesensex.app. Simulator signatures have empty App Group entitlements; data sharing was not verified by running the app. An active Apple Developer account is required to validate signed entitlements and widgets on an iPhone. This is not an App Store IPA. Privacy manifests declare no tracking or tracking domains; CarPlay remains disabled.

## Files and limitations

| Package | Bytes | Results and SHA-256 | EAS |
| --- | ---: | --- | --- |
| Android APK | 114389293 | [Metadata](2026-11-30-android-070-apk-artifact.json) | [Build](https://expo.dev/accounts/rubisco4471/projects/vehiclesensex/builds/c6b21233-440a-4546-b772-6ee0746872c5) |
| Android AAB | 83210442 | [Metadata](2026-11-30-android-070-aab-artifact.json) | [Build](https://expo.dev/accounts/rubisco4471/projects/vehiclesensex/builds/bc82354c-37d8-49e4-84e4-5079dde59fb2) |
| iOS simulator | 37032397 | [Metadata](2026-11-30-ios-070-artifact.json) | [Build](https://expo.dev/accounts/rubisco4471/projects/vehiclesensex/builds/b1503b4e-609c-49fb-adeb-060c299f28c9) |

Local files are stored in ignored artifacts/native. Package verification does not replace phone testing: notification delivery, OS widget addition and updates, and communication with real adapters still require device tests. No store publication was performed.
