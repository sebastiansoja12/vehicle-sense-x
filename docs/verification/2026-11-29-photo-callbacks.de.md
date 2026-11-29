[Polski](2026-11-29-photo-callbacks.md) | [English](2026-11-29-photo-callbacks.en.md) | [Deutsch](2026-11-29-photo-callbacks.de.md)

# Korrektur der Foto-Callbacks

## Ergebnis

Der ursprüngliche Test der Fotoproportionen im Browser besteht bereits auf Basis 42be4be. Drei zusätzliche RED-Fälle wurden nachgestellt: verspätete Maße des vorherigen Fotos, alte Lade-/Fehlerereignisse und ein Callback nach erneutem Laden. Die Korrektur bindet Ereignisse an den aktiven Bildversuch und verwirft Antworten nach Foto-, Zoom- oder Rahmengrößenwechsel, erneutem Laden oder Schließen.

## Prüfung

Alle 12 Vorschaυtests bestehen, einschließlich der erweiterten Regression für alte Fehler nach Rückkehr zum vorherigen Foto. Die unabhängige Prüfung genehmigte die Korrektur. Typecheck und lint bestanden. Getrennte Main-Basis 42be4be nur mit dieser Korrektur: 466 Tests, 466 bestanden, 0 Fehler und 0 übersprungen.

## Andere laufende Arbeiten

Der vollständige Lauf des nicht eingecheckten Verzeichnisses hatte 651 Tests, 636 bestanden, 15 Fehler, 0 übersprungen. Alle Fehler betreffen die parallele Entwicklung von server/engine-knowledge.test.mjs außerhalb dieser Korrektur. Die Testnamen dieses Laufs stehen unten; für diese unfertigen Änderungen wird kein bestandener Zustand behauptet.

```text
renault-k9k-egr matches Renault Megane 2008 K9K with evidence-aware checks
renault-k9k-egr matches Renault Clio 2010 K9K 766 with evidence-aware checks
psa-dv6-turbo matches Peugeot 307 2007 DV6TED4 with evidence-aware checks
psa-dv6-turbo matches Citroën C4 2008 DV6ATED4 with evidence-aware checks
psa-dv6-turbo matches Citroen Berlingo 2009 DV6 with evidence-aware checks
vw-cbea-cjaa-egr matches VW Jetta Wagon 2009 CBEA with evidence-aware checks
vw-cbea-cjaa-egr matches Volkswagen Golf 2010 CJAA with evidence-aware checks
vw-cbea-cjaa-egr matches VW Jetta SportWagen 2014 CJAA with evidence-aware checks
vw-cbea-cjaa-egr matches VW Beetle Convertible 2013 CJAA with evidence-aware checks
bmw-n55-ventilation matches BMW 335i 2013 N55 with evidence-aware checks
bmw-n55-ventilation matches BMW 535i 2015 N55B30M0 with evidence-aware checks
K9K inhibition statuses are control states rather than DTCs or a failed EGR diagnosis
CBEA/CJAA inspection uses the exact EGR-filter connection and a soot-free result exits the bulletin path
DV6 separates oil-feed restriction, oil-return limitations and other boost causes without trial turbo replacement
N55 ventilation requires a tool-correct pressure result and distinguishes overpressure from excessive vacuum
```

## Grenzen

Kein Test auf einem physischen Telefon oder Gerätebrowser. Bestehende Pakete 0.6.1/Build 9 enthalten diese Korrektur nicht. Fotospeicherung, Netzwerk, Signatur und Berechtigungen wurden nicht geändert.
