[Polski](ECU-EXPLORER.md) | [English](ECU-EXPLORER.en.md) | [Deutsch](ECU-EXPLORER.de.md)

# Sterowniki ECU po skanie

## Korzystanie

W diagnostyce otwórz sekcję Sterowniki ECU; w kokpicie użyj przycisku Sterowniki ECU i ich działanie. Każda karta reprezentuje adres CAN, który odpowiedział na wykrywanie standardowego OBD2, albo zapisany raport. Dotknięcie karty otwiera opis, schemat i raport tego modułu. Samo przeglądanie nie wysyła zapytań ani nie zmienia źródła Live Data.

Przycisk Skanuj wykryte ECU odczytuje kolejno każdy aktualnie wykryty sterownik: wspierane parametry, kody, gotowość emisji, ramkę zamrożoną i identyfikację, jeśli są dostępne. Nie odczytuje VIN i nie kasuje kodów. Osobny przycisk odczytu pozwala ponownie zbadać wskazane ECU. Zapis ukończonych raportów dodaje je razem do historii bez usuwania wcześniejszych wpisów. Nieudane ponowne połączenie zachowuje ukończone wyniki; przerwanie nie dopisuje nieukończonego sterownika.

## Nazwa i opis

Nazwa pochodzi z odpowiedzi usługi 09 0A, jeżeli wykonano identyfikację i ECU ją obsługuje. Skróty ECM, PCM, TCM, ABS, SRS, BCM i BMS dobierają ogólne objaśnienie roli. Nieznany skrót zachowuje dosłowną nazwę i ogólny opis ECU. Adresy 7E8 i 7E9 nie przypisują automatycznie silnika ani skrzyni. Opis nie potwierdza wyposażenia ani diagnozy.

## Animacja i dane

Schemat pokazuje czujniki, obliczenia ECU i elementy wykonawcze. To ilustracja edukacyjna, bez telemetrii i testu podzespołów. Można ją zatrzymać; systemowe ograniczenie ruchu, utrata fokusu i tło zatrzymują animację. Raporty historyczne i importy są oznaczone. Brak kodów w odczytanych statusach nie oznacza sprawności całego pojazdu. Format zapisanych danych pozostaje zgodny z istniejącym garażem.

## Dostępność

Standardowe OBD2 nie gwarantuje wykrycia wszystkich ECU samochodu. Moduły ABS, SRS, nadwozia i inne funkcje producenta wymagają sprawdzonego pokrycia konkretnego pojazdu oraz odpowiedniego adaptera. Starsze protokoły bez adresowanego CAN nadal korzystają z raportu diagnostycznego. Brak karty nie oznacza braku modułu. Nie dodano uniwersalnego skanowania nieznanych adresów ani obsługi producenta bez dokumentacji.

[Zakres standardowego i rozszerzonego OBD — OBDLink](https://support.obdlink.com/support/solutions/articles/43000713278) · [Obsługa odpowiedzi CAN — ELM Electronics](https://www.elmelectronics.com/wp-content/uploads/2016/07/ELM327DSH.pdf)
