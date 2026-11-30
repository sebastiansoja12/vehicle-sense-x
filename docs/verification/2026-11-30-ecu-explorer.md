[Polski](2026-11-30-ecu-explorer.md) | [English](2026-11-30-ecu-explorer.en.md) | [Deutsch](2026-11-30-ecu-explorer.de.md)

# Weryfikacja eksploratora ECU

## Zakres

Baza e62736c oraz izolowane zmiany interfejsu ECU. Oddzielny model i sekwencyjny odczyt zatwierdzono w e62736c. Równoległe, niezatwierdzone zmiany innych modułów i lokalizacji nie są częścią tego wyniku.

## Wyniki

545 testów pełnego czystego zestawu: zaliczone, zero błędów i pominięć. W tym 40 testów dotyczących ECU i istniejącego ekranu OBD. Typy, lint, eksport web i eksport Hermes Android/iOS: zaliczone. Testy protokołu korzystają z rzeczywistego sterownika i parsera oraz kontrolowanego transportu; nie zastępują testu samochodu.

Testy RED/GREEN obejmują brak implementacji kart i odczytu, przerwanie, błędne adresowanie odpowiedzi oraz integrację ekranu. Przegląd niezależny wykrył utratę wyników przy nieudanym ponownym połączeniu: test odtworzył utratę dwóch raportów, poprawka zachowuje oba i umożliwia ich zapis. Wszystkie 40 testów po poprawce przeszło; przegląd zaakceptował zakres bez dalszych blokujących uwag. Testy cyklu animacji sprawdzają systemowe ograniczenie ruchu, spóźniony wynik ustawienia dostępności, tło, fokus, zatrzymanie i wznowienie.

## Ograniczenia

Nie wykonano pomiaru na rzeczywistym pojeździe ani kontroli wyglądu na telefonie. Nie dodano diagnostyki producenta dla wszystkich modułów. Animacje są edukacyjne, nie sterują pojazdem. Zbudowane wcześniej pakiety 0.7.0/build 10 pochodzą z 59b916f i nie zawierają tego późniejszego interfejsu; nowy interfejs wymaga kolejnej kompilacji aplikacji.
