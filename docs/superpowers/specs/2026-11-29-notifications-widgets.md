[Polski](2026-11-29-notifications-widgets.md) | [English](2026-11-29-notifications-widgets.en.md) | [Deutsch](2026-11-29-notifications-widgets.de.md)

# Powiadomienia i widgety

## Cel

Dodać centrum powiadomień użytkownika i prawdziwe widgety ekranu głównego na Androidzie i iOS.

## Projekt

Wykorzystać istniejące lokalne terminy expo-notifications. Centrum zbiera niezakończone terminy osiągnięte lub bliskie (7 dni lub 500 km) oraz najnowszy nieprzyszły zapis diagnostyczny z kodami dla każdego pojazdu. Przeczytanie nie kończy serwisu. Potwierdzenia i zgoda na dane w widgetach są lokalnymi ustawieniami poza kopią garażu.

## Widgety

Expo SDK 58: expo-widgets i @expo/ui ~58.0.30, jeden widget ostatniego zapisu diagnostyki i jeden najbliższego terminu. SwiftUI na iOS, Compose na Androidzie. Mały/średni iOS, skalowalne Android. Tylko zapisane dane i jawne daty, żadnego połączenia OBD w tle. Widget nie udaje odczytu na żywo ani oceny sprawności. Początkowo brak udostępnienia danych; użytkownik włącza je świadomie.

## Prywatność i granice

Payload projektowany bez VIN, rejestracji, zdjęć, faktur, notatek, identyfikatorów adaptera i GPS. Nazwy auta i terminu pozostają widoczne po włączeniu. Zmiana/usunięcie auta oraz wyłączenie odświeżają lub czyszczą widgety. Uszkodzone preferencje nie są nadpisywane automatycznie. Expo Go i web pokazują ograniczenie; widgety wymagają nowej kompilacji, iOS App Group oraz konta Apple do wydania sklepowego. Dokumentacja PL/EN/DE.
