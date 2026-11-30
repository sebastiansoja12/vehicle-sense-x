[Polski](2026-11-30-widgets-native-builds.md) | [English](2026-11-30-widgets-native-builds.en.md) | [Deutsch](2026-11-30-widgets-native-builds.de.md)

# Natywne wydanie 0.7.0/build 10

## Cel

Zbudować nowe APK, AAB i aplikację symulatora iOS z powiadomieniami i widgetami z zatwierdzonego main.

## Zasady

Bez zmiany identyfikatora aplikacji ani klucza podpisu Androida. Zachować pozostałe niezatwierdzone prace. EAS otrzymuje wyłącznie odtwarzalne pliki zatwierdzonego źródła według .easignore. Konto Apple Developer pozostaje nieaktywne, więc nie przygotowujemy podpisanej dystrybucji App Store.

## Task 1

- [ ] Wersja 0.7.0, Android 10 i iOS 10; kontrola trzech plików wersji, dokumentacji i zakresu commita. Commit i push main; czysty snapshot i kontrola archiwum EAS.

## Task 2

- [ ] APK preview, AAB production i iOS native-check simulator; istniejący klucz Androida i zamrożone dane podpisu. Śledzić zadania do zakończenia, bez publikacji w sklepach.

## Task 3

- [ ] Pobrać artefakty, sprawdzić wersje, identyfikatory, podpis Androida, biblioteki natywne, odbiorniki widgetów i rozszerzenie WidgetKit z App Group. Zapisać sumy SHA-256, wyniki i ograniczenia w PL/EN/DE; commit i push main.
