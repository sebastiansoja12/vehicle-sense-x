[Polski](2026-11-30-widgets-native-builds.md) | [English](2026-11-30-widgets-native-builds.en.md) | [Deutsch](2026-11-30-widgets-native-builds.de.md)

# Builds mit Benachrichtigungen und Widgets · 0.7.0 / 10

## Quelltext und Prüfung

Alle drei EAS-Builds wurden erfolgreich abgeschlossen. Quelltext: 59b916fa3ceb78ffc9f246436796c92d357169ee. Jede der 213 Dateien des Eingabearchivs entspricht ihrem Git-Objekt. Parallele Änderungen außerhalb dieses Commits sind ausgeschlossen, einschließlich des späteren ECU-Explorers. Quelltexttests: 518 bestanden, keine Fehler oder übersprungenen Tests. Typprüfung, Lint, Web-Export, Android/iOS-Hermes und die Kompilierung tatsächlicher Widget-Layouts waren bereits erfolgreich. [GitHub Actions](https://github.com/sebastiansoja12/vehicle-sense-x/actions/runs/46368007309) wurde erfolgreich abgeschlossen.

## Android

APK und AAB: com.vehiclesensex.app, Version 0.7.0/Build 10, minSdk 24, targetSdk 36, Debugging und Systemsicherung deaktiviert. Die Signaturen verwenden das bisherige Expo-Zertifikat. Geprüft wurden 58 auf mindestens 16 KB ausgerichtete 64-Bit-Bibliotheken, APK-Dateiausrichtung und die Gültigkeit des AAB mit bundletool 1.18.3. Neue Berechtigung gegenüber 0.6.1: android.permission.FOREGROUND_SERVICE. Keine neuen Berechtigungen für Kamera, Mikrofon, Hintergrundstandort oder allgemeinen Fotozugriff.

Beide Pakete enthalten zwei Widget-Empfänger, die kompilierte Layout-Registrierung, die SDK-Renderingumgebung und bestehende BLE-, Classic-, TCP-, Speech- und VehicleRadio-Module. Die Registrierung enthält ausschließlich VehicleSenseXDiagnostic und VehicleSenseXService mit allgemeinen Anfangsdaten für die Galerie. Die APK-Ressourcennamen sind optimiert; geprüft wurden ihre Inhalte. Keines der Pakete wurde bei Google Play eingereicht.

## iOS

Das Simulatorarchiv enthält arm64 und x86_64, Version 0.7.0/Build 10 sowie die WidgetKit-Erweiterung com.vehiclesensex.app.widgets. Geprüft wurden Ad-hoc-Signaturen, zwei Widget-Arten und Layout-Registrierungen in App und Erweiterung. Beide Konfigurationen verwenden group.com.vehiclesensex.app. Die Simulatorsignaturen haben leere App-Group-Berechtigungen; die Datenfreigabe wurde nicht durch Ausführung bestätigt. Für die Prüfung signierter Berechtigungen und Widgets auf einem iPhone wird ein aktives Apple-Developer-Konto benötigt. Dies ist keine App-Store-IPA. Die Datenschutzmanifeste deklarieren weder Tracking noch Tracking-Domains; CarPlay bleibt deaktiviert.

## Dateien und Grenzen

| Paket | Bytes | Ergebnisse und SHA-256 | EAS |
| --- | ---: | --- | --- |
| Android APK | 114389293 | [Metadaten](2026-11-30-android-070-apk-artifact.json) | [Build](https://expo.dev/accounts/rubisco4471/projects/vehiclesensex/builds/c6b21233-440a-4546-b772-6ee0746872c5) |
| Android AAB | 83210442 | [Metadaten](2026-11-30-android-070-aab-artifact.json) | [Build](https://expo.dev/accounts/rubisco4471/projects/vehiclesensex/builds/bc82354c-37d8-49e4-84e4-5079dde59fb2) |
| iOS-Simulator | 37032397 | [Metadaten](2026-11-30-ios-070-artifact.json) | [Build](https://expo.dev/accounts/rubisco4471/projects/vehiclesensex/builds/b1503b4e-609c-49fb-adeb-060c299f28c9) |

Lokale Dateien liegen im ignorierten Verzeichnis artifacts/native. Die Paketprüfung ersetzt keine Telefontests: Zustellung von Benachrichtigungen, Hinzufügen und Aktualisieren von Widgets durch das System sowie Verbindungen zu realen Adaptern müssen weiterhin auf Geräten geprüft werden. Keine Store-Veröffentlichung wurde durchgeführt.
