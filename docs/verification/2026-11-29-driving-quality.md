[Polski](2026-11-29-driving-quality.md) | [English](2026-11-29-driving-quality.en.md) | [Deutsch](2026-11-29-driving-quality.de.md)

# Weryfikacja jakości danych jazdy

## Zakres źródłowy

Baza 2d028d9 i wyłącznie 14 plików tej zmiany: 456 testów, 456 zaliczonych, 0 błędów i 0 pominiętych. Typecheck i lint przeszły. Eksport webowy oraz paczki Hermes dla Androida i iOS przeszły z tego samego odizolowanego zestawu źródeł; to nie są nowe podpisane pakiety sklepu.

## Testy i przegląd

10 nowych testów modelu i komponentu oraz 16 testów dziennika przeszło także niezależnie u recenzenta. Sprawdzono izolację pojazdów, wykluczenie wpisów ręcznych, brak/zero, ważoną średnią, przerwy, odrzucone punkty, niepełne prędkości i granice interwału 1–10 s. Wynik przeglądu: zatwierdzone.

## Równoległy katalog roboczy

Pełny przebieg aktualnego katalogu: 626 testów, 625 zaliczonych, 1 błąd, 0 pominiętych. Błąd dotyczy osobno zmienianego testu `browser image-load events provide the same photo proportions as native load events` w mobile/tests/vehicle-photo-viewer.test.mjs. Nie należy on do tej zmiany i nie występuje w sprawdzonym zakresie źródłowym. Trzy wcześniej zaobserwowane błędy zdjęć i postępu warsztatu przeszły ponowne sprawdzenie. Nie deklarujemy poprawności całego niezacommitowanego katalogu.

## Ograniczenia

Bez testu na fizycznym telefonie ani kalibracji progów na drodze. Model pokazuje zakres dostępnych pomiarów, a nie ocenę bezpieczeństwa lub sprawności pojazdu. Istniejące pakiety 0.6.1/build 9 nie zawierają tej zmiany.

[Guide](../../mobile/DRIVING-QUALITY.md) · [Plan](../superpowers/plans/2026-11-29-driving-quality.md)
