[Polski](2026-11-29-trip-journal.md) | [English](2026-11-29-trip-journal.en.md) | [Deutsch](2026-11-29-trip-journal.de.md)

# Fahrtenbuch

## Ziel

Bestehende Fahrten um Filter, Monatsübersicht und Export der sichtbaren Auswahl erweitern.

## Entwurf

Lokale TripRecord-Daten benötigen keine Migration. Ein Modell wählt Fahrzeug, Monat oder gesamten Verlauf, Quelle und Name. Ansicht und Exporte verwenden identische Zeilen ohne Koordinaten.

## Vorgaben

Keine neuen Abhängigkeiten, Demonstrationsfahrten, Datenübertragung oder Eco-Punkte. Kosten sind gespeicherte Kraftstoffschätzungen und keine Buchungsausgaben. GPS ohne gültigen Abschnitt hat eine unbekannte Strecke; gemessene Null bleibt Null. GPS-Dauer umfasst Pausen. Dokumentation PL/EN/DE; Arbeit und Push nur auf main.

## Prüfschwerpunkte

Fahrzeugwechsel trennt Verläufe; Monatsgrenzen verwenden den lokalen Fahrtbeginn; Nullkosten unterscheiden sich von fehlenden Kosten; Export umfasst Ergebnisse nach der ersten Seite; Namen führen weder HTML noch CSV-Formeln aus.
