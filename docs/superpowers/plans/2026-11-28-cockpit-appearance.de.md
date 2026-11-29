[Polski](2026-11-28-cockpit-appearance.md) | [English](2026-11-28-cockpit-appearance.en.md) | [Deutsch](2026-11-28-cockpit-appearance.de.md)

# Cockpit-Darstellung und Modellfotos

Das gewählte Commons-Foto pro Fahrzeug und Marke/Modell/Jahr speichern, ohne VIN oder Kennzeichen. Autor, Lizenz, URL-Prüfung, Schreibfehler und Zurücksetzen erhalten. Eigentümerfotos haben Vorrang.

Die Fahrzeugkarte wechselt zwischen Schema und Foto. Alle Überlagerungen verwenden die SVG-Projektion. Räder drehen sich nur bei frischer ECU-Geschwindigkeit oder gekennzeichneter Vorschau; Bewegungsreduktion, Hintergrund und Fokusverlust stoppen Animationen.

Tests für Fotospeicherung, Fahrzeugzuordnung, beschädigte Daten und Geometrie vor der Implementierung. Danach TypeScript, Lint, vollständige Tests, frische Exporte und mobile UI-Prüfung.

Metadaten und URL speichern, ohne die Bilddatei dauerhaft herunterzuladen. Internetfotos benötigen weiterhin Netzwerk. Physisches Telefon und OBD bleiben zu prüfen.

`mobile/src/CockpitVehicle.tsx`, `mobile/src/CockpitIdentity.tsx`, `mobile/src/DiagnosticCockpit.tsx`, `mobile/src/vehicle-images.ts`, `mobile/src/vehicle-image-choice.ts`, `mobile/src/useVehicleImage.ts`, `mobile/src/car-animation.ts`.

Ergebnis: 423 Tests bestanden, auch nach Einbindung des neuesten main; TypeScript, Lint und Dokumentation bestanden. Frische JavaScript-Exporte web/iOS/Android abgeschlossen. Browserprüfungen erfassten Modell-/Generationssuche, Auswahl eines echten Commons-Fotos mit Quellenangabe, Wiederherstellung nach Neuladen, Schema-/Fotowechsel und Start/Stopp der Animationsvorschau bei 320/390 px und Desktop. Tests verzögerter Operationen bestätigen die Reihenfolge von Lesen/Schreiben/Löschen über erneutes Öffnen hinweg.
