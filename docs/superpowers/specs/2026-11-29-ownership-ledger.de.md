[Polski](2026-11-29-ownership-ledger.md) | [English](2026-11-29-ownership-ledger.en.md) | [Deutsch](2026-11-29-ownership-ledger.de.md)

# Gemeinsamer Fahrzeugkostenverlauf

## Ziel

Gespeicherte Kraftstoff-, Service- und sonstige Ausgaben in einer Monatsansicht mit Kategorien, Bearbeitung und Export zusammenführen.

## Entwurf

Bestehende Monatsauswahl und Statistiken unter Kraftstoff und Kosten bleiben erhalten. Eine neue Komponente ersetzt zwei getrennte Listen und zeigt auch Servicekosten. Das Modell projiziert nur Fahrzeug und Monat, sortiert Datum absteigend mit ID bei Gleichstand, summiert ganze Cent und bietet sieben Kategoriefilter. Die erste Seite hat 30 Einträge; der Export umfasst die gesamte Auswahl.

## Vorgaben

Keine neuen Abhängigkeiten, Schemaänderungen, Demonstrationsfahrten oder automatische Übertragung. Kraftstoffschätzungen aus Fahrten, Angebote und Erinnerungen werden nicht addiert. Zukünftige Daten bleiben mit bestehenden Summen konsistent und erhalten einen ausdrücklichen Hinweis. Bearbeitung/Löschung über RecordActions bleibt erhalten. CSV und PDF/HTML lassen VIN, Kennzeichen, Notizen, Fotos, Rechnungen und GPS weg; Titel und Kilometerstände können privat sein. Keine Einträge belegen keine Nullausgaben.

## Prüffälle

Fahrzeugtrennung; Servicekosten Null; leere Daten gegenüber erfasstem Nullbetrag; gleiche Daten; zukünftige Daten; unvollständige Monatseingabe; CSV-Formeln und HTML in Titeln; Doppeltippen beim Export; Bearbeitung des richtigen Quelltyps; Export nach der ersten Seite.
