[Polski](2026-11-30-ecu-explorer.md) | [English](2026-11-30-ecu-explorer.en.md) | [Deutsch](2026-11-30-ecu-explorer.de.md)

# Prüfung des ECU-Explorers

## Umfang

Basis e62736c mit isolierten Änderungen der ECU-Oberfläche. Das separate Modell und sequenzielle Auslesen wurden in e62736c committed. Parallele, nicht bestätigte Modul- und Lokalisierungsänderungen sind nicht Teil dieses Ergebnisses.

## Ergebnisse

545 Tests der vollständigen sauberen Testsuite bestanden, ohne Fehler oder übersprungene Tests. Darunter 40 Tests für ECU und den bestehenden OBD-Bildschirm. Typprüfung, Lint, Web-Export und Android/iOS-Hermes-Export bestanden. Protokolltests verwenden den tatsächlichen Treiber und Parser mit kontrolliertem Transport; sie ersetzen keine Fahrzeugtests.

RED/GREEN-Tests prüfen fehlende Karten- und Scan-Implementierung, Abbruch, falsche Antwortadressen und Bildschirmintegration. Die unabhängige Prüfung fand Ergebnisverlust nach fehlgeschlagener Neuverbindung: Ein Test reproduzierte den Verlust zweier Berichte; die Korrektur erhält beide und ermöglicht deren Speicherung. Alle 40 Tests bestanden danach; die Prüfung akzeptierte den Umfang ohne weitere blockierende Befunde. Animationslebenszyklustests prüfen reduzierte Bewegung, verspätete Rückgabe der Barrierefreiheitseinstellung, Hintergrundbetrieb, Fokus, Pause und Fortsetzung.

## Grenzen

Keine Messungen an einem realen Fahrzeug oder Sichtprüfungen auf einem Telefon. Herstellerdiagnose für sämtliche Module wurde nicht hinzugefügt. Animationen dienen der Erklärung und steuern das Fahrzeug nicht. Die zuvor erstellten Pakete 0.7.0/Build 10 verwenden Quelltext 59b916f und enthalten diese spätere Oberfläche nicht; dafür ist ein weiterer App-Build erforderlich.
