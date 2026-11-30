[Polski](2026-11-29-notifications-widgets.md) | [English](2026-11-29-notifications-widgets.en.md) | [Deutsch](2026-11-29-notifications-widgets.de.md)

# Notifications and widgets

> superpowers:executing-plans · superpowers:test-driven-development

[Spec](../specs/2026-11-29-notifications-widgets.en.md)

## Task 1

- [x] RED tests → center model, projected widget data, settings validation and storage → GREEN. Missing data differs from zero; no reading is not evidence of health.

## Task 2

- [x] View with read acknowledgements, enabling/disabling system reminders and widget preferences; header entry, no automatic permission prompt. Preserve GPS recording’s vehicle-change lock and existing workshop notifications.

## Task 3

- [x] Four widget layouts using the widget directive; optional native module, serialized publishing and updates on data changes or foreground return. Both-platform configuration, tests, typecheck, lint, prebuild and exports. Independent review; English commits without co-author, push only main.
