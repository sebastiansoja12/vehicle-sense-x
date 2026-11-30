[Polski](2026-11-30-ui-alignment.md) | [English](2026-11-30-ui-alignment.en.md) | [Deutsch](2026-11-30-ui-alignment.de.md)

# Schaltflächen und Texte ausrichten

Kartenwerte trotz unterschiedlich langer Beschriftungen ausrichten, zwei Zeilen für Schnellaktionen reservieren, Bearbeiten/Löschen einheitlich dimensionieren und Kopfaktionen umbrechen, statt Text zu quetschen. Handler, deaktivierte Zustände und Schriftgrößenskalierung erhalten. Gemeinsame Komponenten ohne neue Abhängigkeiten anpassen.

UI bei 320 und 390 px sowie auf dem Desktop prüfen: Start, Garage, Statistiken, Überschriften und Formular. Bestehende Tests, TypeScript, Lint und Exporte ausführen. Parallele Funktionsänderungen erhalten und auf main pushen.

Ergebnis: 482 Tests bestanden, ebenso TypeScript, Lint, Dokumentationsprüfung und JavaScript-Exporte für web/iOS/Android. UI-Prüfung bei 320, 390 und 1280 px: Schnellaktionsbeschriftungen, Statistikwerte, Kopfaktionen, Garage, Formular und Kosten. Bei 320 px stehen Bearbeiten/Löschen in derselben Zeile und messen 133 × 48 px; die ersten beiden Statistikwerte haben identische vertikale Positionen. Code-Review ohne blockierende Befunde. Native Geräte und systemweite Schriftvergrößerung wurden nicht getestet. Parallele Funktionsänderungen wurden aus diesem Umfang ausgeschlossen.
