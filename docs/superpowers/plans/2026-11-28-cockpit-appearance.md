[Polski](2026-11-28-cockpit-appearance.md) | [English](2026-11-28-cockpit-appearance.en.md) | [Deutsch](2026-11-28-cockpit-appearance.de.md)

# Wygląd kokpitu i zdjęcia modelu

Zapamiętać wybraną fotografię Commons osobno dla auta i jego marki/modelu/roku, bez VIN i rejestracji. Zachować autora, licencję, walidację adresów, błędy zapisu i możliwość wycofania wyboru. Własne zdjęcie ma pierwszeństwo.

Karta auta przełącza schemat i zdjęcie. Wszystkie nakładki używają tej samej projekcji co SVG. Koła obracają się tylko przy świeżej prędkości ECU albo oznaczonym podglądzie; ograniczenie ruchu, tło i brak fokusu zatrzymują animacje.

Testy pamięci zdjęć, zakresu auta, uszkodzonych danych i geometrii przed implementacją. Potem TypeScript, lint, testy całości, świeże eksporty i mobilna kontrola UI.

Zapisujemy opis i URL, bez pobierania pliku do pamięci trwałej. Zdjęcie internetowe nadal wymaga sieci. Fizyczny telefon i OBD pozostają do sprawdzenia.

`mobile/src/CockpitVehicle.tsx`, `mobile/src/CockpitIdentity.tsx`, `mobile/src/DiagnosticCockpit.tsx`, `mobile/src/vehicle-images.ts`, `mobile/src/vehicle-image-choice.ts`, `mobile/src/useVehicleImage.ts`, `mobile/src/car-animation.ts`.

Wynik: 423 testy przeszły również po uwzględnieniu najnowszego main; TypeScript, lint i dokumentacja bez błędów. Świeże eksporty JavaScript web/iOS/Android zakończone. W przeglądarce sprawdzono wyszukiwanie modelu i generacji, wybór rzeczywistej fotografii Commons z podpisem, przywrócenie wyboru po odświeżeniu, przełącznik schemat/zdjęcie oraz start i zatrzymanie podglądu animacji przy 320/390 px i w widoku desktopowym. Testy operacji opóźnionych potwierdzają kolejność odczytu/zapisu/usuwania między ponownymi otwarciami widoku.
