[Polski](2026-11-30-widgets-native-builds.md) | [English](2026-11-30-widgets-native-builds.en.md) | [Deutsch](2026-11-30-widgets-native-builds.de.md)

# Native Version 0.7.0/Build 10

## Ziel

Neue APK-, AAB- und iOS-Simulatorpakete mit Benachrichtigungen und Widgets aus eingechecktem main erstellen.

## Vorgaben

Keine Änderung der App-Kennung oder des Android-Signaturschlüssels. Andere nicht eingecheckte Arbeiten erhalten. EAS bekommt ausschließlich reproduzierbare eingecheckte Quelldaten gemäß .easignore. Das Apple-Developer-Konto bleibt inaktiv; daher keine signierte App-Store-Distribution.

## Task 1

- [x] Version 0.7.0, Android10 und iOS10; drei Versionsdateien, Dokumentation und Commitumfang prüfen. Commit und Push main; sauberer Snapshot und EAS-Archivprüfung.

## Task 2

- [x] APK preview, AAB production und iOS native-check simulator; vorhandener Android-Schlüssel und eingefrorene Signaturdaten. Aufgaben bis zum Abschluss verfolgen, ohne Storeveröffentlichung.

## Task 3

- [x] Artefakte herunterladen, Versionen, Kennungen, Android-Signatur, native Bibliotheken, Widget-Empfänger und WidgetKit-Erweiterung mit App Group prüfen. SHA-256, Ergebnisse und Grenzen in PL/EN/DE dokumentieren; Commit und Push main.
