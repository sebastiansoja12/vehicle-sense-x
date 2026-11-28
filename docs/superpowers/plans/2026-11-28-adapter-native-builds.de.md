[Polski](2026-11-28-adapter-native-builds.md) | [English](2026-11-28-adapter-native-builds.en.md) | [Deutsch](2026-11-28-adapter-native-builds.de.md)

# Neue Builds mit automatischer Adaptererkennung

[Spec](../specs/2026-11-28-automatic-adapter.de.md)

Version 0.6.1/Build 9 enthält Adapterauswahl per Name, automatische BLE-Konfiguration und Erkennung des Standard- oder gespeicherten Wi-Fi-Profils. Auch Live-Data-Sitzungsberichte, aktuelles Cockpit und auf main eingecheckte Navigation sind enthalten.

Signierte APK und AAB mit dem bestehenden Expo-Schlüssel sowie ein iOS-Release-Simulatorpaket ohne Apple-Team bauen. Keine Store-Einreichung. Der Buildquellstand muss dem eingecheckten main entsprechen; parallele nicht eingecheckte Änderungen sind ausgeschlossen.

Quelltests, Typen, Lint, PL/EN/DE-Dokumentation, Exporte, Signaturen, Versionen, Berechtigungen, Treiber, Erkennungspfade in Hermes und 16-KB-Bibliotheksausrichtung prüfen. Physische Adaptertests und eine signierte App-Store-IPA bleiben außerhalb der verfügbaren Prüfung.

## Schritte

- [ ] 0.6.1/build 9; main; source tests; typecheck; lint; PL/EN/DE.
- [ ] EAS preview APK; production AAB; native-check iOS simulator.
- [ ] SHA-256; signatures; native modules; Hermes; 16 KB; privacy.
- [ ] PL/EN/DE verification; commit; push main.
