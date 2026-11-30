[Polski](2026-11-30-notifications-widgets.md) | [English](2026-11-30-notifications-widgets.en.md) | [Deutsch](2026-11-30-notifications-widgets.de.md)

# Notifications and widgets verification

## Tests

Clean main base 32235ba plus only this change: 518 tests, 518 passed, 0 failures, 0 skipped. Latest full parallel working-directory run: 767 tests, 767 passed, 0 failures, 0 skipped. The repaired photo tests also pass. Typecheck and lint passed.

## Platforms

Prebuild generated two Android widget receivers, a WidgetKit extension with two kinds and matching app/extension App Group entitlements. Web export and Android/iOS Hermes bundles passed. Widget runtimes and actual initial-layout registries were built separately with the SDK for both platforms. Each of the four layouts rendered every saved-data field in the isolated SDK runtime in light and dark modes. scripts/check-widget-runtime.mjs was added to CI. This is not yet proof of system widget rendering on a phone.

## Review

Independent review approved six reproduced and corrected issues: both widgets clear independently despite one failing; nearby mileage precedes distant dates; honest calculation timestamp; today-before-09:00 eligibility with a post-permission-dialog check; clocks after new/clean scans and rollback; linear acknowledgement sets instead of repeated array scans. The reviewer ran 43 focused tests. The garage observation timestamp exists only in memory and changes no backup schema.

## Limits

Android/iOS notification delivery and widget appearance require physical-phone testing. Existing 0.6.1/build 9 packages omit this module. A new native binary is required; the iOS store version requires an active Apple Developer account. No background OBD/GPS reading or automatic data transmission was added.

[Guide](../../mobile/NOTIFICATIONS-WIDGETS.en.md) · [Plan](../superpowers/plans/2026-11-29-notifications-widgets.en.md) · [Expo SDK 58](https://docs.expo.dev/versions/v58.0.0/sdk/widgets/)
