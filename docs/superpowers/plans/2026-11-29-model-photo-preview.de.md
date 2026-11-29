[Polski](2026-11-29-model-photo-preview.md) | [English](2026-11-29-model-photo-preview.en.md) | [Deutsch](2026-11-29-model-photo-preview.de.md)

# Modellfoto-Vorschau und animierte Systemauswahl

Ziel: Fotos eines bestimmten Modells vor dem Speichern in einer großen Vorschau vergleichen und die Systemmarkierung flüssig verschieben.

Direkt ohne Rückfragen gemäß Nutzerauftrag umsetzen. Commons-Quellenangabe, gespeicherte Auswahl und Vorrang eigener Fotos erhalten. Keine Modelljahrbestätigung aus Fotos ableiten. Keine neuen Abhängigkeiten.

Verhaltenstests für Vorschau und Markierung vor der Implementierung fehlschlagen sehen. Modal mit Vor/Zurück, Bildunterschrift, Lizenz, Wiederholung und ausdrücklicher Auswahl hinzufügen. Fahrzeugkarte und Suchergebnisse anbinden; bei Fehlern die gespeicherte Auswahl erhalten. Auswahl animieren und Bewegungsreduktion beachten. Tests, TypeScript, Lint, Dokumentationsprüfung und Exporte ausführen. UI auf kleinem Bildschirm prüfen, Review durchführen und auf main pushen.

Prüfung: 430 Tests, TypeScript, Lint, Dokumentation und neue JavaScript-Exporte für web/iOS/Android bestanden. In der UI wurden große Vorschau, vier BMW-G20-Ergebnisse, Navigation, Speichern und Wiederherstellen der ursprünglichen Auswahl, Systemmarkierung sowie Start und Stopp der Animationsvorschau geprüft. Bei 320 px und auf dem Desktop geprüft. Code-Review ohne blockierende Befunde. Physisches Telefon und OBD-Verbindung wurden nicht getestet.
