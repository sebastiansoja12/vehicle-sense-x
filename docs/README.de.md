[Polski](README.md) | [English](README.en.md) | [Deutsch](README.de.md)

# VehicleSenseX-Dokumentation

Geprüfte Pakete 0.6.1/Build 9 aus Quelle 69bfb29 enthalten automatische Adaptererkennung: signierte Android-APK/AAB und iOS Release für den Simulator. [Buildbericht](verification/2026-11-29-adapter-native-builds.de.md)

Die vollständigen polnischen, englischen und deutschen Fassungen decken dieselben Inhalte und Befehle ab. Die Datei ohne Sprachsuffix ist polnisch; benachbarte Dateien mit `.en.md` und `.de.md` enthalten die Übersetzungen. Datierte Pläne und Protokolle beschreiben den jeweiligen Entwicklungsstand; den aktuellen Freigabestand enthalten die Release-Anleitung und der Build-Bericht.

Bei Dokumentationsänderungen alle drei Fassungen und Sprachlinks aktualisieren. Befehle, API-Bezeichner, Dateinamen, Adressen und Datensyntax nicht übersetzen. Anweisungen in `AGENTS.md`, Originallizenzen und JSON-Berichte behalten ihre ursprüngliche Syntax; die Ergebnisbeschreibungen sind in allen drei Sprachen verfügbar.

[ECU-Identifikation](../mobile/ECU-IDENTIFICATION.de.md)

## Einrichtung und Betrieb

- [Projektübersicht](../README.de.md)
- [Mobile Anwendung](../mobile/README.de.md)
- [Fahrzeugdaten aus der VIN](../mobile/VIN.de.md)
- [Builds, Signierung und Veröffentlichung](../mobile/RELEASE.de.md)
- [Backend des KI-Assistenten](../server/README.de.md)
- [Grenzen und Protokolle des OBD-Clients](../mobile/src/obd/README.de.md)
- [Offline-Katalog und Lizenzen](../mobile/assets/catalog/README.de.md)
- [Herkunft der Ressourcen](../assets/README.de.md)

## Quellen und Überprüfung

- [Recherche zu öffentlichen Fahrzeugkatalogen](research/2026-11-25-vehicle-catalogs.de.md)
- [Native Builds](verification/2026-11-26-native-builds.de.md)
- [Überprüfung der VIN- und GPX 0.2.1-Implementierung](verification/2026-11-26-vin-gpx-builds.de.md)
- [Benachrichtigungsbuilds 0.2.2 und automatische Prüfungen](verification/2026-11-26-reminder-builds.de.md)
- [Überprüfung der Besitzkosten 0.3.0](verification/2026-11-26-ownership-expenses.de.md)
- [Metadaten des iOS-Artefakts (JSON)](verification/2026-11-26-ios-artifact.json)
- [Metadaten des Android-APK-Artefakts (JSON)](verification/2026-11-26-android-artifact.json)
- [Metadaten des Android-Produktions-AAB (JSON)](verification/2026-11-26-android-production-artifact.json)
- [Generierte native Konfiguration (JSON)](verification/2026-11-25-native-config.json)

## Implementierungspläne

- [Grundlagen der mobilen Anwendung](superpowers/plans/2026-11-25-mobile-foundation.de.md)
- [An Daten angebundene Module](superpowers/plans/2026-11-25-connected-modules.de.md)
- [CAN und ECU-Auswahl](superpowers/plans/2026-11-25-can-ecu.de.md)
- [VIN-Auslesen über OBD](superpowers/plans/2026-11-25-obd-vin.de.md)
- [Offline-Fahrzeugkatalog](superpowers/plans/2026-11-25-offline-catalog.de.md)
- [Native Builds](superpowers/plans/2026-11-26-native-builds.de.md)
- [GPX-Fahrtenexport](superpowers/plans/2026-11-26-trip-gpx.de.md)
- [Fahrzeugdaten aus der VIN](superpowers/plans/2026-11-26-vin-enrichment.de.md)
- [Automatische Projektprüfungen](superpowers/plans/2026-11-26-continuous-checks.de.md)
- [Kosten des Fahrzeugbesitzes](superpowers/plans/2026-11-26-ownership-expenses.de.md)

## Entwurfsspezifikationen

- [Grundlagen der mobilen Anwendung](superpowers/specs/2026-11-25-mobile-foundation-design.de.md)
- [An Daten angebundene Module](superpowers/specs/2026-11-25-connected-modules-design.de.md)
- [CAN und ECU-Auswahl](superpowers/specs/2026-11-25-can-ecu-design.de.md)
- [Offline-Fahrzeugkatalog](superpowers/specs/2026-11-25-offline-catalog-design.de.md)
- [GPX-Fahrtenexport](superpowers/specs/2026-11-26-trip-gpx-design.de.md)
- [Fahrzeugdaten aus der VIN](superpowers/specs/2026-11-26-vin-enrichment.de.md)
- [Kosten des Fahrzeugbesitzes](superpowers/specs/2026-11-26-ownership-expenses.de.md)

## Fortschrittsprotokolle

- [Grundlagen der mobilen Anwendung](superpowers/progress/2026-11-25-mobile-foundation.de.md)
- [An Daten angebundene Module](superpowers/progress/2026-11-25-connected-modules.de.md)
- [CAN und ECU-Auswahl](superpowers/progress/2026-11-25-can-ecu.de.md)
- [VIN-Auslesen über OBD](superpowers/progress/2026-11-25-obd-vin.de.md)
- [Offline-Fahrzeugkatalog](superpowers/progress/2026-11-25-offline-catalog.de.md)
- [Release-Vorprüfung](superpowers/progress/2026-11-25-release-preflight.de.md)
- [GPX-Fahrtenexport](superpowers/progress/2026-11-26-trip-gpx.de.md)

## Erweiterte Diagnose

- [Umfang und Prüfung](verification/2026-11-27-advanced-diagnostics.de.md)
- [Plan](superpowers/plans/2026-11-27-advanced-diagnostics.de.md)
- [Spezifikation](superpowers/specs/2026-11-27-advanced-diagnostics.de.md)

[VehicleSenseX Services](../mobile/SERVICES.de.md)

[VehicleSenseX Services — verification](verification/2026-11-26-automotive-services.de.md)

[Diagnosevergleich und Werkstattbericht](../mobile/DIAGNOSTIC-COMPARISON.de.md)

[Diagnosevergleich — Prüfung](verification/2026-11-27-diagnostic-comparison.de.md)

[Markt und Machbarkeit für VehicleSenseX](research/2026-11-27-market-and-feasibility.de.md)

[Datenprüfung und OBD-Bereitschaft](../mobile/VEHICLE-EVIDENCE.de.md)

[Verbrauchsdiagramme, Bauteilpläne und Öl](../mobile/CONSUMPTION-MAINTENANCE.de.md)
