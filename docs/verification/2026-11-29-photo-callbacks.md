[Polski](2026-11-29-photo-callbacks.md) | [English](2026-11-29-photo-callbacks.en.md) | [Deutsch](2026-11-29-photo-callbacks.de.md)

# Poprawka podglądu zdjęć

## Wynik

Oryginalny test proporcji zdjęcia w przeglądarce przechodzi już na bazie 42be4be. Dodatkowo odtworzono trzy przypadki RED: spóźniony rozmiar poprzedniego zdjęcia, stare zdarzenia wczytania/błędu oraz callback po ponowieniu. Poprawka wiąże zdarzenia z aktywną próbą zdjęcia i odrzuca odpowiedzi po zmianie zdjęcia, powiększenia, rozmiaru ramki, ponowieniu i zamknięciu.

## Sprawdzenie

12 testów podglądu przechodzi, w tym wzmocniona regresja starego błędu po powrocie do poprzedniego zdjęcia. Niezależny przegląd zatwierdził poprawkę. Typecheck i lint przeszły. Odizolowana baza main 42be4be z samą poprawką: 466 testów, 466 zaliczonych, 0 błędów i 0 pominiętych.

## Pozostałe prace

Przebieg pełnego niezacommitowanego katalogu: 651 testów, 636 zaliczonych, 15 błędów, 0 pominiętych. Wszystkie błędy dotyczą równolegle rozwijanego server/engine-knowledge.test.mjs, poza tą poprawką. Nazwy testów z tego przebiegu poniżej; nie deklarujemy poprawności tych niegotowych zmian.

```text
renault-k9k-egr matches Renault Megane 2008 K9K with evidence-aware checks
renault-k9k-egr matches Renault Clio 2010 K9K 766 with evidence-aware checks
psa-dv6-turbo matches Peugeot 307 2007 DV6TED4 with evidence-aware checks
psa-dv6-turbo matches Citroën C4 2008 DV6ATED4 with evidence-aware checks
psa-dv6-turbo matches Citroen Berlingo 2009 DV6 with evidence-aware checks
vw-cbea-cjaa-egr matches VW Jetta Wagon 2009 CBEA with evidence-aware checks
vw-cbea-cjaa-egr matches Volkswagen Golf 2010 CJAA with evidence-aware checks
vw-cbea-cjaa-egr matches VW Jetta SportWagen 2014 CJAA with evidence-aware checks
vw-cbea-cjaa-egr matches VW Beetle Convertible 2013 CJAA with evidence-aware checks
bmw-n55-ventilation matches BMW 335i 2013 N55 with evidence-aware checks
bmw-n55-ventilation matches BMW 535i 2015 N55B30M0 with evidence-aware checks
K9K inhibition statuses are control states rather than DTCs or a failed EGR diagnosis
CBEA/CJAA inspection uses the exact EGR-filter connection and a soot-free result exits the bulletin path
DV6 separates oil-feed restriction, oil-return limitations and other boost causes without trial turbo replacement
N55 ventilation requires a tool-correct pressure result and distinguishes overpressure from excessive vacuum
```

## Ograniczenia

Nie wykonano sprawdzenia na fizycznym telefonie ani przeglądarce urządzenia. Istniejące pakiety 0.6.1/build 9 nie zawierają tej poprawki. Nie zmieniono zapisu zdjęć, sieci, podpisu ani uprawnień.
