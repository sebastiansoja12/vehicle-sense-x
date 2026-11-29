[Polski](2026-11-29-driving-quality.md) | [English](2026-11-29-driving-quality.en.md) | [Deutsch](2026-11-29-driving-quality.de.md)

# Jakość danych analizy jazdy

## Cel

Pokazać, jaką część przejazdów GPS rzeczywiście zmierzono, zanim użytkownik zinterpretuje liczbę zdarzeń.

## Zakres

Podsumowanie całej historii GPS wybranego pojazdu nad istniejącymi szczegółami. Wykluczyć wpisy ręczne. Sumować czas zapisany, czas poprawnych ciągłych odcinków i czas par z pomiarem prędkości co 1–10 s. Średnia to dystans poprawnych odcinków podzielony przez ich czas, bez przerw; nie średnia średnich tras. Brak odcinka różni się od postoju. Zdarzenia zachowują istniejące progi i wymagają par prędkości. Bez Eco Score, nowych uprawnień, transmisji i zmian schematu.

## Przypadki

Inny pojazd, brak GPS, pojedynczy punkt, postój, przerwa i odrzucony punkt, brak prędkości, interwał 0,5 / 1 / 10 / 11 s, ważenie średniej i niezmienność wejścia. Błędny rekord daje lokalny komunikat.
