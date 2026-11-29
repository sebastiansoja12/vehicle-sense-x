[Polski](2026-11-29-driving-quality.md) | [English](2026-11-29-driving-quality.en.md) | [Deutsch](2026-11-29-driving-quality.de.md)

# Datenqualität der Fahranalyse

## Ziel

Vor der Interpretation von Ereigniszahlen zeigen, welcher Anteil der GPS-Fahrten tatsächlich gemessen wurde.

## Umfang

GPS-Übersicht des gesamten Verlaufs des ausgewählten Fahrzeugs über den vorhandenen Details. Manuelle Einträge ausschließen. Gespeicherte Gesamtdauer, Dauer gültiger zusammenhängender Abschnitte und Zeit zwischen gemessenen Geschwindigkeitspaaren im Abstand von 1–10 s summieren. Durchschnitt aus Strecke gültiger Abschnitte geteilt durch deren Zeit ohne Pausen; kein Mittelwert von Fahrtdurchschnitten. Fehlende Abschnitte unterscheiden sich von Stillstand. Ereignisse behalten vorhandene Schwellen und erfordern gemessene Geschwindigkeitspaare. Keine Eco-Punkte, neuen Berechtigungen, Übertragung oder Schemaänderungen.

## Fälle

Anderes Fahrzeug, kein GPS, Einzelpunkt, Stillstand, Lücke und verworfener Punkt, fehlende Geschwindigkeiten, Intervalle 0,5 / 1 / 10 / 11 s, gewichteter Durchschnitt und unveränderte Eingaben. Fehlerhafte Datensätze erzeugen eine lokale Meldung.
