[Polski](2026-11-30-theme-controls.md) | [English](2026-11-30-theme-controls.en.md) | [Deutsch](2026-11-30-theme-controls.de.md)

# Design- und Diagrammsteuerung

Ziel: Auswahlzustände und die Ausrichtung in Kraftstoffdiagrammen, Ölkontrolle, Kostenverlauf, Fahrtenbuch und Live Data vereinheitlichen. Vorhandene Schaltflächenstile und Paletten verwenden, ohne neue Komponenten oder Datenänderungen.

Plan:

1. Native und browserseitige Auswahlzustände für Diagrammbereiche sowie Fahrten- und Kostenfilter testen.
2. Gemeinsame Farben für aktive Schaltflächen und Texte verwenden. Zeilenumbrüche ermöglichen und Breiten sowie Höhen ausrichten.
3. Tests, TypeScript, Lint, Dokumentationsprüfung und Web-/iOS-/Android-Exporte mit einem isolierten Änderungssatz ausführen. Eine kleine Vorschau ohne Änderungen an Garagendaten prüfen und auf main veröffentlichen.

Einschränkung: Die Browservorschau ersetzt keinen Test auf einem echten Telefon. Diagrammdaten und Filterverhalten bleiben unverändert.
