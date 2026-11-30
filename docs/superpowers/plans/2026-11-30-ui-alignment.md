[Polski](2026-11-30-ui-alignment.md) | [English](2026-11-30-ui-alignment.en.md) | [Deutsch](2026-11-30-ui-alignment.de.md)

# Wyrównanie przycisków i tekstów

Wyrównać liczby w kartach przy zmiennej długości etykiet, zarezerwować dwie linie na podpisy skrótów, dać wspólny rozmiar akcjom Edytuj/Usuń oraz zawijać akcje nagłówka zamiast ściskać tekst. Zachować obsługę zdarzeń, stan disabled i skalowanie czcionki. Poprawki wspólnych komponentów bez nowych zależności.

Sprawdzić UI przy 320 i 390 px oraz na desktopie: stronę główną, garaż, statystyki, nagłówki i formularz. Uruchomić istniejące testy, TypeScript, lint i eksporty. Zachować równoległe zmiany innych funkcji oraz wykonać push na main.

Wynik: 482 testy bez błędów, TypeScript, lint, kontrola dokumentacji i eksporty JavaScript web/iOS/Android. Kontrola UI przy szerokościach 320, 390 i 1280 px: podpisy skrótów, wartości statystyk, nagłówki z akcjami, garaż, formularz oraz koszty. Przy 320 px przyciski Edytuj/Usuń mają wspólną linię i rozmiar 133 × 48 px; wartości dwóch pierwszych statystyk mają identyczną pozycję pionową. Przegląd kodu bez blokujących uwag. Nie testowano natywnego urządzenia ani systemowego powiększenia czcionki. Równoległych zmian innych funkcji nie dołączono do tego zakresu.
