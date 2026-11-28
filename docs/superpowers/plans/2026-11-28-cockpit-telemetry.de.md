[Polski](2026-11-28-cockpit-telemetry.md) | [English](2026-11-28-cockpit-telemetry.en.md) | [Deutsch](2026-11-28-cockpit-telemetry.de.md)

# Cockpit-Telemetrie

Ein auswählbarer vergrößerter Parameter, zusätzliche ECU-Messwerte, Diagramm und Statistik aus tatsächlichen Sitzungsproben.

PID-Katalog, Live-Berichtsvalidierung und Grenze von 8 ausgewählten PIDs wiederverwenden. Eine neue PID-Auswahl stoppt Live vor der Konfigurationsänderung.

Fahrzeuge, Adapter, ECUs, vollständige Berichte und Live getrennt halten. Fehlwerte, Null, Unterbrechungen, Chronologie und Fenster von 60 Proben / 5 Minuten bewahren.

Zuerst Datentests, danach Komponente und Einbindung in die vorhandene Steuerung. TypeScript, Lint, vollständige Tests, PL/EN/DE-Dokumentation, frischer Export und mobile UI-Prüfung.

OBD-Hardware und physisches Telefon benötigen eine separate Prüfung.

`mobile/src/cockpit-telemetry.ts`, `mobile/src/CockpitTelemetry.tsx`, `mobile/src/DiagnosticCockpit.tsx`, `mobile/src/cockpit.ts`, `mobile/src/obd/DiagnosticsScreen.tsx`, `mobile/tests/cockpit-telemetry.test.mjs`.

Ergebnis: Der vorbereitete Commit bestand 399 Tests, TypeScript, Lint und Dokumentationsprüfung. JavaScript-Exporte web/iOS/Android verwendeten einen geleerten Bundler-Cache. Auswahl von Geschwindigkeit, Öltemperatur und ECU-Spannung sowie fehlende Werte wurden bei 320/390 px und im Standard-Desktopfenster geprüft. Parallele ungespeicherte Änderungen an Steuerung und Tests sind ausgeschlossen.
