[Polski](2026-11-29-photo-detail-motion.md) | [English](2026-11-29-photo-detail-motion.en.md) | [Deutsch](2026-11-29-photo-detail-motion.de.md)

# Fotodetails und Übergänge der Autoszene

Anpassen und 2×-Vergrößerung mit Verschieben auf beiden Achsen hinzufügen. Nach Foto-Wechsel und erneutem Laden zur Gesamtansicht zurückkehren. Autor, Lizenz, ausdrückliche Auswahl und vorherige gespeicherte Auswahl bei Fehlern erhalten.

Der Übergang nach Karosserie-/Farbwechsel umfasst die gesamte Szene, erhält Geometrie und Radphase, stoppt bei ausgeblendeter Szene und entfällt bei Bewegungsreduktion.

Tests vor Implementierung: Vergrößerung erst nach Laden, Bildabmessungen, Zurücksetzen bei Navigation/Wiederholung und Animations-Cleanup. Danach vollständige Tests, TypeScript, Lint, Dokumentation, web/iOS/Android-Exporte und UI-Prüfung bei 320 px/Desktop. Direkt umsetzen und wie beauftragt auf main pushen.

Prüfung: 463 Tests bestanden, ebenso TypeScript, Lint, Dokumentation und JavaScript-Exporte für web/iOS/Android. UI-Prüfungen bei 320 px und auf dem Desktop umfassten reale BMW-G20-Proportionen, Zentrierung, Verschieben von Details, Bildgrenzen und Rückkehr zum gesamten Foto. Karosserie-/Farbwechsel während der Vorschau und Animationsstopp wurden ebenfalls geprüft. Bei fehlenden Abmessungen im Ladeereignis fragt web die Bildgröße ab. Review-Befunde zu Web-Zentrierung und Gesten wurden behoben. Parallele Änderungen am Fahrtenjournal und an GPS-Statistiken blieben erhalten; vollständige Tests wurden nach der Integration wiederholt. Physisches Telefon und OBD wurden nicht getestet.
