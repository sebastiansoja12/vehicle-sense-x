[Polski](2026-11-30-ecu-explorer.md) | [English](2026-11-30-ecu-explorer.en.md) | [Deutsch](2026-11-30-ecu-explorer.de.md)

# Implementierungsplan für den ECU-Explorer

## Ziel und Entwurf

Nach dem Scan sehen Benutzer eine Karte für jedes erkannte antwortende CAN-Steuergerät sowie gespeicherte Berichte. Namen stammen ausschließlich aus Dienst 09 0A; Adressen, Fehlercodes und Sensoren ersetzen keine Identifikation. Nicht identifizierte Steuergeräte bleiben unbekannt. Beschreibungen und Animationen erklären ihre Rolle ohne Live-Messungen oder Stellgliedtests vorzutäuschen.

## Architektur und Grenzen

Der bestehende ELM327-Treiber und seine Berichte bleiben die Datenquelle. Erkannte Steuergeräte werden nacheinander ausschließlich ausgelesen. Jeder abgeschlossene Bericht behält seinen Bereich; Fehler oder Abbruch stoppen weitere Abfragen und erhalten abgeschlossene Ergebnisse zum Speichern. Historie und Importe sind gekennzeichnet. Standard-OBD2 ist keine vollständige Hersteller-Steuergeräteliste. Keine neuen Abhängigkeiten oder Änderungen des Garagenschemas. Animationen beachten reduzierte Bewegung, Fokusverlust und den App-Hintergrund.

## Aufgabe 1 — Daten und Auslesen

- [x] RED-Tests für Bereiche, Identifikation, Importe, Abbruch und falsche CAN-Antworten.
- [x] Kartenmodell in mobile/src/obd/ecu-explorer.ts und sequenzielles Auslesen in mobile/src/obd/ecu-scan.ts; GREEN-Tests mit vorhandenem Parser und Treiber.

## Aufgabe 2 — Bildschirm und Animation

- [x] Karten, aufklappbare Erklärungen, zugeordneter Bericht, sequenzieller Scan und Speichern abgeschlossener Ergebnisse in DiagnosticsScreen; Rollendiagramm mit Bewegungssteuerung.
- [x] Interaktions- und Animationslebenszyklustests; Typprüfung, Lint und vollständige Testsuite.

## Aufgabe 3 — Bereitstellung

- [x] Dokumentation und Prüfnachweise auf PL/EN/DE, unabhängige Prüfung, Commit und Push ausschließlich auf main.

## Prüfschwerpunkte

Berichte anderer Fahrzeuge dürfen nie in einer Karte erscheinen. Das Betrachten einer Karte darf kein Steuergerät auswählen oder eine Löschfreigabe erteilen. Unvollständige Berichte werden nicht veröffentlicht. Das Speichern mehrerer Ergebnisse erhält die Historie. Animationen senden keine Fahrzeugbefehle. Quelltextänderungen nach Version 0.7.0 sind nicht in den bereits erstellten Binärdateien enthalten.
