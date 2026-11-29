[Polski](2026-11-29-ownership-ledger.md) | [English](2026-11-29-ownership-ledger.en.md) | [Deutsch](2026-11-29-ownership-ledger.de.md)

# Wspólna historia kosztów

## Cel

Połączyć zapisane koszty paliwa, serwisu i innych wydatków w jednym miesięcznym widoku, z kategoriami, edycją i eksportem.

## Projekt

Pozostaje obecny wybór miesiąca i statystyki na ekranie Paliwo i koszty. Nowy komponent zastępuje dwa rozdzielone wykazy; pozwala także zobaczyć serwis. Model projektuje wyłącznie wybrany pojazd i miesiąc, sortuje datę malejąco i identyfikator przy remisach, sumuje całkowite grosze i udostępnia filtr siedmiu kategorii. Pierwsza strona zawiera 30 wpisów, eksport obejmuje cały wybór.

## Ograniczenia

Bez nowych zależności, schematu, tras demonstracyjnych i automatycznej transmisji. Kosztów szacowanych z tras, ofert ani przypomnień nie doliczamy. Dane z przyszłą datą pozostają zgodne z istniejącymi sumami i mają jawne ostrzeżenie. Wiersze zachowują edycję/usunięcie przez RecordActions. Raporty CSV i PDF/HTML nie ujawniają VIN, rejestracji, notatek, zdjęć, faktur ani GPS; tytuły i przebieg mogą być prywatne. Brak wpisów nie dowodzi zerowych wydatków.

## Przypadki przeglądu

Izolacja pojazdów; koszt serwisu zero; różnica danych pustych i zerowej zapisanej kwoty; remisy dat; przyszłe daty; zły miesiąc w trakcie pisania; formuły CSV i HTML w tytule; podwójne dotknięcie eksportu; edycja źródłowego rodzaju; eksport wszystkich stron.
