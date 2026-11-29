[Polski](2026-11-29-model-photo-preview.md) | [English](2026-11-29-model-photo-preview.en.md) | [Deutsch](2026-11-29-model-photo-preview.de.md)

# Podgląd modelu i animowany wybór podzespołu

Cel: porównać zdjęcia konkretnego modelu w dużym podglądzie przed zapisaniem i płynnie przesuwać zaznaczenie podzespołu.

Wykonanie samodzielne, bez pytań zgodnie z poleceniem użytkownika. Zachować istniejące źródło Commons, zapis zdjęcia i priorytet zdjęć właściciela. Nie wywodzić zgodności rocznika z fotografii. Bez nowych zależności.

Dodać testy zachowania galerii i ruchu znacznika; zobaczyć błędy przed implementacją. Dodać modal z poprzednim/następnym zdjęciem, podpisem, licencją, ponowieniem i osobnym wyborem. Połączyć z kartą auta i wynikami wyszukiwania; przechodzić do nowego zdjęcia bez utraty poprzedniego zapisu przy błędzie. Dodać płynne zaznaczenie i respektować ograniczenie ruchu. Uruchomić testy, TypeScript, lint, dokumentację i eksporty. Sprawdzić mały ekran w UI, wykonać przegląd i push na main.

Weryfikacja: 430 testów, TypeScript, lint, dokumentacja i świeże eksporty JavaScript web/iOS/Android przeszły. UI: duży podgląd, cztery wyniki dla BMW G20, nawigacja, zapis i przywrócenie pierwotnego wyboru, zaznaczanie podzespołów oraz start i stop podglądu animacji. Sprawdzono 320 px i desktop. Przegląd kodu bez blokujących uwag. Fizycznego telefonu i połączenia OBD nie testowano.
