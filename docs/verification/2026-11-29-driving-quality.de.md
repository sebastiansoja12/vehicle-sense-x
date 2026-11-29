[Polski](2026-11-29-driving-quality.md) | [English](2026-11-29-driving-quality.en.md) | [Deutsch](2026-11-29-driving-quality.de.md)

# Prüfung der Fahrdatenqualität

## Quellcodeumfang

Basis 2d028d9 und ausschließlich die 14 Dateien dieser Änderung: 456 Tests, 456 bestanden, 0 Fehler und 0 übersprungen. Typecheck und lint bestanden. Webexport und Android-/iOS-Hermes-Pakete wurden aus demselben getrennten Quellcodesatz erfolgreich erstellt; dies sind keine neuen signierten Store-Pakete.

## Tests und Prüfung

Die 10 neuen Modell-/Komponententests und 16 Fahrtenbuchtests wurden auch unabhängig beim Prüfer bestanden. Fahrzeugtrennung, Ausschluss manueller Einträge, fehlende Werte/Null, gewichteter Durchschnitt, Lücken, verworfene Punkte, unvollständige Geschwindigkeiten und Intervallgrenzen 1–10 s wurden geprüft. Prüfergebnis: genehmigt.

## Paralleles Arbeitsverzeichnis

Vollständiger Lauf des aktuellen Verzeichnisses: 626 Tests, 625 bestanden, 1 Fehler, 0 übersprungen. Der Fehler betrifft den separat geänderten Test `browser image-load events provide the same photo proportions as native load events` in mobile/tests/vehicle-photo-viewer.test.mjs. Er gehört nicht zu dieser Änderung und fehlt im geprüften Quellcodeumfang. Drei frühere Foto-/Werkstattfortschrittsfehler bestanden die erneute Prüfung. Für das gesamte nicht eingecheckte Verzeichnis wird kein bestandener Zustand behauptet.

## Grenzen

Kein Test auf einem physischen Telefon und keine Kalibrierung der Schwellen auf der Straße. Das Modell zeigt die verfügbare Messabdeckung und keine Sicherheits- oder Fahrzeugzustandsbewertung. Bestehende Pakete 0.6.1/Build 9 enthalten diese Änderung nicht.

[Guide](../../mobile/DRIVING-QUALITY.de.md) · [Plan](../superpowers/plans/2026-11-29-driving-quality.de.md)
