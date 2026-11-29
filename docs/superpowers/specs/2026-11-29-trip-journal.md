[Polski](2026-11-29-trip-journal.md) | [English](2026-11-29-trip-journal.en.md) | [Deutsch](2026-11-29-trip-journal.de.md)

# Dziennik podróży

## Cel

Rozbudować istniejące Trasy o filtrowanie, miesięczne zestawienie i eksport widocznego zakresu.

## Projekt

Lokalne dane TripRecord pozostają bez migracji. Jeden model wybiera pojazd, miesiąc lub całą historię, źródło i nazwę. Widok i eksport korzystają z identycznych wierszy, bez współrzędnych.

## Ograniczenia

Bez nowych zależności, demonstracyjnych tras, transmisji danych ani punktacji Eco. Koszt jest zapisanym szacunkiem paliwa, nie wydatkiem księgowym. GPS bez poprawnego odcinka ma nieznany dystans; zmierzone zero pozostaje zerem. Czas GPS obejmuje przerwy. Dokumentacja PL/EN/DE; praca i push wyłącznie main.

## Ryzyka do sprawdzenia

Zmiana samochodu izoluje historię; granice miesiąca używają lokalnego początku trasy; zerowy koszt różni się od braku; eksport obejmuje wyniki spoza pierwszej strony; nazwy nie wykonują HTML ani formuł CSV.
