[Polski](2026-11-28-adapter-native-builds.md) | [English](2026-11-28-adapter-native-builds.en.md) | [Deutsch](2026-11-28-adapter-native-builds.de.md)

# Nowe kompilacje z automatycznym rozpoznawaniem adaptera

[Spec](../specs/2026-11-28-automatic-adapter.md)

Wersja 0.6.1/build 9 zawiera wybór adaptera po nazwie, automatyczną konfigurację BLE i wykrywanie standardowego lub zapamiętanego profilu Wi-Fi. Zawiera również raporty sesji Live Data, aktualny kokpit i nawigację zatwierdzone na main.

Budujemy podpisane APK i AAB z dotychczasowym kluczem Expo oraz iOS Release na symulator bez zespołu Apple. Nie wysyłamy aplikacji do sklepów. Źródło kompilacji musi odpowiadać zatwierdzonemu main; równoległe niezatwierdzone zmiany są pomijane.

Sprawdzamy testy źródła, typy, lint, dokumentację PL/EN/DE, eksporty, podpisy, wersje, uprawnienia, sterowniki, ścieżki rozpoznawania w Hermes i wyrównanie bibliotek 16 KB. Testy fizycznego adaptera i podpisane IPA do App Store pozostają poza dostępną weryfikacją.

## Kroki

- [x] 0.6.1/build 9; main; source tests; typecheck; lint; PL/EN/DE.
- [x] EAS preview APK; production AAB; native-check iOS simulator.
- [x] SHA-256; signatures; native modules; Hermes; 16 KB; privacy.
- [x] PL/EN/DE verification; commit; push main.
