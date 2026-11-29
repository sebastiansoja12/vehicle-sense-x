[Polski](2026-11-29-trip-journal.md) | [English](2026-11-29-trip-journal.en.md) | [Deutsch](2026-11-29-trip-journal.de.md)

# Weryfikacja dziennika podróży

## Sprawdzony zakres

Baza main 6c866e1 i wyłącznie 15 plików tej zmiany w osobnym katalogu tymczasowym: 442 testy, 442 zaliczone, 0 błędów, 0 pominiętych. Testy obejmują TCP/HTTP na localhost. Typecheck i lint przeszły również dla tego zakresu.

## Nowe testy

16 testów modelu, raportów i interakcji: pojazdy, miesiące lokalne i granice lat, filtry, kolejność, 30 wierszy i pełny eksport, luki GPS, brak/zero, koszty częściowe, błędy sumy i udostępniania, podwójne dotknięcie, ucieczka HTML i formuł CSV oraz brak współrzędnych w zestawieniach. Początkowe testy nie przechodziły bez nowych modułów. Dwa problemy z przeglądu odtworzono dodatkowymi testami RED i poprawiono do GREEN.

## Integracja

Eksport webowy oraz paczki Hermes Android/iOS przeszły w aktualnym katalogu roboczym, który zawiera też odrębne prace. Nie są to nowe podpisane pakiety sklepu. Niezależny przegląd po poprawkach zatwierdził zakres; 16 testów sprawdzono ponownie niezależnie. Dokumentacja i instrukcja mają wersje PL/EN/DE.

## Ograniczenia

Nie sprawdzono układu PDF ani udostępniania na fizycznym telefonie, wydajności na urządzeniu ani rzeczywistego pomiaru GPS podczas jazdy. Istniejące pakiety 0.6.1/build 9 nie zawierają tej zmiany. Brak zmian schematu, uprawnień, transportów OBD i tożsamości podpisu.

[Guide](../../mobile/TRIP-JOURNAL.md) · [Plan](../superpowers/plans/2026-11-29-trip-journal.md)
