[Polski](2026-11-29-notifications-widgets.md) | [English](2026-11-29-notifications-widgets.en.md) | [Deutsch](2026-11-29-notifications-widgets.de.md)

# Notifications and widgets

## Goal

Add a user notification center and real Android/iOS home-screen widgets.

## Design

Reuse existing local expo-notifications reminders. The center combines unfinished reached or upcoming reminders (7 days or 500 km) and each vehicle’s latest nonfuture diagnostic record with codes. Reading does not complete maintenance. Acknowledgements and widget data consent are local settings outside the garage backup.

## Widgets

Expo SDK 58: expo-widgets and @expo/ui ~58.0.30, one last-diagnostic-record widget and one next-maintenance widget. SwiftUI on iOS, Compose on Android. Small/medium iOS and resizable Android. Stored data and explicit dates only, with no background OBD connection. Widgets do not pretend live readings or health ratings. Data sharing defaults off and requires an explicit user toggle.

## Privacy and limits

Payload projection omits VIN, plate, photographs, invoices, notes, adapter identifiers and GPS. Vehicle and reminder names remain visible after enabling. Vehicle change/deletion and disabling refresh or clear widgets. Corrupt preferences are not silently overwritten. Expo Go/web explain their limits; widgets need a new binary, an iOS App Group and an Apple account for store release. PL/EN/DE documentation.
