[Polski](OWNERSHIP-LEDGER.md) | [English](OWNERSHIP-LEDGER.en.md) | [Deutsch](OWNERSHIP-LEDGER.de.md)

# Historia kosztów samochodu

W ekranie Paliwo i koszty wybierz miesiąc RRRR-MM. Wspólny wykaz obejmuje tankowania, serwis i pozostałe wydatki wybranego auta. Wybierz jedną z siedmiu kategorii lub wszystkie; kwoty przy kategoriach dotyczą całego miesiąca, a suma wyboru i eksport tylko bieżącego filtra.

Rozwiń wpis, aby zobaczyć notatkę, dane tankowania i przyciski edycji/usuwania odpowiedniego rodzaju. Dodaj wydatek i Tankowanie nadal otwierają istniejące formularze. Wyświetlamy po 30 wpisów, od najnowszej daty; przy remisie kolejność wynika z identyfikatora, nie godziny transakcji. Eksport obejmuje wszystkie wybrane wpisy.

Sumujemy zapisane grosze bez dopisywania szacunków paliwa z tras, ofert lub przypomnień. Zerowa kwota serwisu pozostaje zapisem zerowym; brak wpisów nie dowodzi braku wydatków. Przyszłe daty pozostają w sumach zgodnie z istniejącymi statystykami i otrzymują jawne oznaczenie. Sprawdź daty i zegar urządzenia.

CSV ma UTF-8 z BOM, średniki i ochronę nazw przed formułami arkusza. PDF powstaje w aplikacji natywnej, a HTML w przeglądarce. Zestawienie zawiera datę przygotowania i oznaczenie przyszłych dat, pomija notatki, VIN, rejestrację, faktury, zdjęcia oraz GPS. Nazwy i przebieg mogą nadal ujawniać prywatne informacje. Nie jest to dowód zapłaty ani ewidencja podatkowa.

Blokada udostępniania trwa również po zmianie miesiąca lub pojazdu. Nie wysyłamy danych automatycznie. Zmiana jest w źródłach po 0.6.1/build 9; dotychczasowe pakiety jej nie zawierają. Udostępnianie PDF na fizycznym telefonie wymaga dalszego sprawdzenia.
