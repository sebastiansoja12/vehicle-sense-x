[Polski](2026-11-29-adapter-native-builds.md) | [English](2026-11-29-adapter-native-builds.en.md) | [Deutsch](2026-11-29-adapter-native-builds.de.md)

# Builds mit automatischer Adaptererkennung · 0.6.1 / 9

Signierte Android-APK/AAB und iOS-Release-Simulatorpakete aus eingecheckter Quelle 69bfb29 wurden geprüft. Sie enthalten Adapterauswahl per Name, automatische BLE-Konfiguration, Erkennung gespeicherter/Standard-Wi-Fi-Profile, Live-Data-Sitzungsberichte sowie eingechecktes Cockpit und Navigation.

## Quellprüfung

Alle 414 Tests des genauen Buildquellstands bestanden ohne übersprungene Tests. Typen, Lint, PL/EN/DE-Dokumentation sowie web- und iOS/Android-Hermes-Exporte bestehen. Jede der 183 mobilen EAS-Archivdateien entspricht ihrem Git-Objekt dieses Commits; parallele nicht eingecheckte Änderungen sind ausgeschlossen.

[GitHub Actions](https://github.com/sebastiansoja12/vehicle-sense-x/actions/runs/46179195460) · 69bfb29

## Pakete

APK und AAB haben identische DEX-Dateien und verwenden das bestehende, von Expo verwaltete Zertifikat. Signaturen, Paket com.vehiclesensex.app, Version 0.6.1/Build 9, minSdk 24, targetSdk 36, deaktiviertes Debugging und deaktivierte Systemsicherung wurden geprüft. Berechtigungen entsprechen 0.4.0. Jedes Paket hat 54 auf mindestens 16 KB ausgerichtete 64-Bit-Bibliotheken; auch APK-ZIP-Einträge sind ausgerichtet, und bundletool 1.18.3 akzeptiert den AAB mit PAGE_ALIGNMENT_16K.

Die fertigen Pakete enthalten BLE-, Android-Classic-, TCP-, Speech- und VehicleRadio-Module sowie Hermes-Code mit detectWifiProfile, automaticBleProfile, adapterDisplayName, vehiclesensex:last-transport:v1 und vehiclesensex-live-session. Dies bestätigt Buildinhalte, nicht den Betrieb mit jedem Adapter.

iOS enthält arm64 und x86_64, eine Ad-hoc-Signatur ohne Apple-Team und 15 Datenschutzmanifeste ohne Tracking-Domains. CarPlay ist deaktiviert: keine CarPlay-Szene oder Berechtigung. Dies ist ein Simulatorpaket, keine App-Store-IPA.

| Paket | Bytes | Metadaten und SHA-256 |
| --- | ---: | --- |
| Android APK | 110267804 | [Ergebnis](2026-11-29-android-061-apk-artifact.json) |
| Android AAB | 75946172 | [Ergebnis](2026-11-29-android-061-aab-artifact.json) |
| iOS simulator | 29073819 | [Ergebnis](2026-11-29-ios-061-artifact.json) |

[Android APK](https://expo.dev/accounts/rubisco4471/projects/vehiclesensex/builds/5f55567e-c862-4f49-8ac9-672c65dd3216) · [Android AAB](https://expo.dev/accounts/rubisco4471/projects/vehiclesensex/builds/43c41037-40be-474e-bb02-41e492783025) · [iOS](https://expo.dev/accounts/rubisco4471/projects/vehiclesensex/builds/833d4318-7d3a-4378-bdd5-0c82f5a22fdb)

## Prüfgrenzen

Die Pakete wurden weder auf einem Telefon noch im Simulator gestartet; vollständiges Xcode ist lokal nicht verfügbar. Physische BLE/Classic/Wi-Fi-Verbindungen, Berechtigungen, Radio und natives PDF-Teilen erfordern Gerätetests. Ein fehlendes aktives Apple-Developer-Konto verhindert weiterhin eine signierte App-Store-IPA. Keine Store-Einreichung wurde durchgeführt.

[Verbindungsanleitung](../../mobile/ADAPTER-CONNECTION.de.md) · [Live-Data-Berichte](../../mobile/LIVE-DATA-REPORTS.de.md)
