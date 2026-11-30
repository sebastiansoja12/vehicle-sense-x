[Polski](2026-11-30-ecu-explorer.md) | [English](2026-11-30-ecu-explorer.en.md) | [Deutsch](2026-11-30-ecu-explorer.de.md)

# Eksplorator ECU — plan implementacji

## Cel i projekt

Po skanie użytkownik widzi osobną kartę każdego wykrytego odpowiadającego sterownika CAN oraz zapisane raporty. Nazwa pochodzi wyłącznie z usługi 09 0A; adres, kod błędu ani zestaw czujników nie zastępują identyfikacji. Ogólny sterownik pozostaje nieznany. Opis i animacja wyjaśniają rolę modułu, bez sugerowania bieżącego pomiaru lub testu elementów wykonawczych.

## Architektura i ograniczenia

Istniejący sterownik ELM327 i raporty pozostają źródłem danych. Odczyt kolejnych wykrytych ECU jest sekwencyjny i tylko do odczytu. Każdy ukończony raport zachowuje swój zakres; błąd lub przerwanie zatrzymuje dalsze zapytania, pozostawiając ukończone wyniki do zapisania. Historia i import mają widoczne etykiety. Standardowe OBD2 nie jest pełną listą modułów producenta. Brak nowych zależności ani zmian formatu garażu. Animacja respektuje ograniczenie ruchu, utratę fokusu i tło aplikacji.

## Zadanie 1 — dane i odczyt

- [x] Testy RED dla zakresów, identyfikacji, importu, przerwania i pomylonej odpowiedzi CAN.
- [x] Model kart w mobile/src/obd/ecu-explorer.ts i sekwencyjny odczyt w mobile/src/obd/ecu-scan.ts; testy GREEN na istniejącym parserze i sterowniku.

## Zadanie 2 — ekran i animacje

- [ ] Karty, rozwijane opisy, osobny raport, sekwencyjny skan i zapis ukończonych wyników w DiagnosticsScreen; diagram roli z kontrolą ruchu.
- [ ] Testy interakcji i cyklu animacji; weryfikacja typów, lint i pełny zestaw testów.

## Zadanie 3 — dostarczenie

- [ ] Dokumentacja PL/EN/DE i wyniki weryfikacji, niezależny przegląd, commit oraz push wyłącznie main.

## Punkty przeglądu

Raport z innego pojazdu nigdy nie trafia do karty. Samo przeglądanie karty nie zmienia sterownika ani prawa do kasowania. Nieukończony raport nie jest publikowany. Zapis wielu wyników nie usuwa wcześniejszej historii. Animacja nie wysyła poleceń do pojazdu. Nowe źródła po wydaniu 0.7.0 nie są częścią już zbudowanych plików binarnych.
