[Polski](2026-11-30-notifications-widgets.md) | [English](2026-11-30-notifications-widgets.en.md) | [Deutsch](2026-11-30-notifications-widgets.de.md)

# Weryfikacja powiadomień i widgetów

## Testy

Czysta baza main 32235ba z samym zakresem tej zmiany: 518 testów, 518 zaliczonych, 0 błędów, 0 pominiętych. Najnowszy przebieg całego równoległego katalogu: 767 testów, 767 zaliczonych, 0 błędów, 0 pominiętych. Naprawione testy zdjęć również przechodzą. Typecheck i lint przeszły.

## Platformy

Prebuild wygenerował dwa odbiorniki widgetów Androida, rozszerzenie WidgetKit z dwoma rodzajami i zgodne uprawnienia App Group aplikacji oraz rozszerzenia. Eksport webowy oraz paczki Hermes Android/iOS przeszły. Osobno skompilowano runtime widgetów i rzeczywiste rejestry początkowych układów SDK dla obu platform. Każdy z czterech układów wyrenderował wszystkie pola zapisanych danych w izolowanym runtime SDK, w trybie jasnym i ciemnym. Skrypt scripts/check-widget-runtime.mjs dodano do CI. To nie jest jeszcze dowód wyświetlenia widgetu przez system telefonu.

## Przegląd

Niezależny przegląd zatwierdził sześć odtworzonych i poprawionych problemów: niezależne czyszczenie obu widgetów mimo błędu jednego; bliski przebieg przed odległą datą; uczciwa data obliczenia; dzisiejszy termin przed 9:00 i sprawdzenie po dialogu zgody; zegar po nowym skanie, czystym odczycie i cofnięciu czasu; liniowy zbiór potwierdzeń zamiast powtarzanych przeszukiwań tablicy. Recenzent uruchomił 43 testy tematyczne. Znacznik czasu odczytu garażu jest wyłącznie w pamięci i nie zmienia schematu kopii.

## Granice

Dostawa powiadomień przez Android/iOS i wygląd widgetów wymagają testu na fizycznych telefonach. Stare pakiety 0.6.1/build 9 nie zawierają modułu. Nowa natywna kompilacja jest konieczna; wersja sklepowa iOS wymaga aktywnego konta Apple Developer. Nie dodano odczytu OBD/GPS w tle ani automatycznego wysyłania danych.

[Guide](../../mobile/NOTIFICATIONS-WIDGETS.md) · [Plan](../superpowers/plans/2026-11-29-notifications-widgets.md) · [Expo SDK 58](https://docs.expo.dev/versions/v58.0.0/sdk/widgets/)
