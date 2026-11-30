[Polski](NOTIFICATIONS-WIDGETS.md) | [English](NOTIFICATIONS-WIDGETS.en.md) | [Deutsch](NOTIFICATIONS-WIDGETS.de.md)

# Notifications and widgets

## Notification center

The header bell opens a center covering every vehicle. It shows unfinished reached or nearby deadlines: within 7 days or 500 km using manually stored mileage. Each latest nonfuture diagnostic record with codes provides a separate notice; imports, read-status coverage and date remain explicit. A newer clean scan removes the previous code notice. No notices does not establish vehicle health.

Reading is a local acknowledgement and does not complete maintenance. Rescheduling creates a new notice identity. The list pages 30 items, while Mark all covers the entire set. Opening a source may switch vehicles; a GPS draft blocks switching until the trip is saved or discarded.

## System notifications

Enable each date reminder explicitly. The app requests permission only after that action. Delivery time is 09:00 local; today’s deadline can be enabled before 09:00, and an existing alert can be disabled afterward. If the cutoff passes during the permission dialog, enabling is rejected. Rescheduling, completion, deletion or disabling reconciles the schedule. Denying permission does not remove the in-app deadline. Its title may appear on the lock screen. Mileage is not read in the background.

## Phone widgets

Explicitly enable stored-data sharing in the center, then add Last vehicle reading and Service deadline from the system widget gallery. iOS supports small and medium sizes; Android allows resizing. Tapping the iOS widget opens the relevant app screen. Use the Android widget to read saved information; open the app through its icon.

Diagnostics shows the saved reading, ISO timestamp, import/OBD source, ECU and DTC-status coverage. Zero codes differs from no reading and is not a health rating. Service prioritizes reached, then nearby and finally distant reminders; within a group, dates precede mileage thresholds. The service footer date is the calculation date, not evidence of a fresh mileage measurement.

Updates happen after garage changes and foreground return; while closed, the widget retains its last snapshot. It never connects to OBD in the background. Disabling sharing or deleting the selected vehicle publishes empty views. Clearing is attempted independently for both widgets; system failures produce a visible message. If clearing fails, remove the widget from the system screen until synchronization is repaired.

## Privacy and release

Widgets omit dedicated VIN, plate, note, photograph, invoice, adapter-identifier and GPS fields. Vehicle and reminder names can still reveal private information. Consent defaults off. Read acknowledgements and consent are device settings outside the garage backup. Corrupt storage is preserved until an explicit settings reset.

Widgets require a new native binary; Expo Go and web do not support them, and existing 0.6.1/build 9 packages omit them. iOS uses App Group group.com.vehiclesensex.app and extension com.vehiclesensex.app.widgets. Store releases require an Apple Developer account; without one, a simulator build can be prepared. Actual notification delivery and widget rendering still require phone testing.
