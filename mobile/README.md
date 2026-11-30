[Polski](README.md) | [English](README.en.md) | [Deutsch](README.de.md)

# VehicleSenseX — aplikacja mobilna

Zweryfikowane pakiety 0.6.1/build 9 ze źródła 69bfb29 zawierają automatyczne rozpoznawanie adaptera: podpisane APK/AAB Androida i iOS Release na symulator. [Raport kompilacji](../docs/verification/2026-11-29-adapter-native-builds.md)

React Native 0.88.1, Expo SDK 58, React 19.3 i TypeScript 6. Wersja źródłowa 0.6.1. Własny garaż startuje pusty; aplikacja nie ma trybu demonstracyjnego, przykładowego samochodu ani generatora pomiarów. W katalogu nadrzędnym zachowano osobny, wcześniejszy prototyp HTML.

Źródło 0.6.0/build 8 dodaje osobny pełny skan CAN z CALID, CVN i nazwą sterownika. Zachowano kokpit, gotowość emisji, temperaturę oleju i porównania warsztatowe z main. [Instrukcja i zakres](ECU-IDENTIFICATION.md)

## Uruchomienie

Node 24.18.0 (`.nvmrc`), npm. W katalogu `mobile/`:

```sh
nvm use
npm ci
npm run web
```

Podgląd bieżącej sesji: **http://127.0.0.1:8083/**. Bluetooth i surowe TCP do adaptera działają wyłącznie w skompilowanej aplikacji iOS/Android. Expo Go i przeglądarka nie zawierają tych sterowników. Nie należy mylić lokalnego podglądu z instalacyjnym APK/IPA.

## Zaimplementowane moduły

- Garaż wielu samochodów, wybór auta, edycja i usuwanie wraz z przypisanymi rekordami. Formularz ma katalog offline marek i modeli z wyszukiwaniem oraz pełny wpis ręczny brakującego samochodu. VIN można wpisać ręcznie lub odczytać z obsługującego go sterownika CAN; zapis odczytanego numeru wymaga podglądu i potwierdzenia. Są opcjonalne dane mocy, momentu, pojemności, skrzyni, napędu i wyposażenia oraz własne zdjęcia z telefonu.
- Paliwo i koszty: pełne i częściowe tankowania, grosze/mililitry, spalanie pełny–pełny, miesiąc/rok, średnia ważona cena i szacunkowy koszt 100 km.
- Serwis: historia, notatki, koszty, faktury PDF/zdjęcia, edycja, usuwanie, terminy według daty lub przebiegu. Lokalne powiadomienie o dacie włączane osobno za zgodą systemową.
- Trasy: ręczne przejazdy i rejestrator GPS przy otwartej aplikacji. Pauza w tle, szkic zapisywany na urządzeniu, odzyskanie po restarcie, oznaczone przerwy śladu, blokada zmiany auta podczas szkicu. Web Locks chronią jednoczesne rejestrowanie w kilku kartach.
- Analiza: dystans, czas, prędkość i heurystyki przyspieszania/hamowania z poprawnych pomiarów GPS. Brak danych pozostaje brakiem danych; nie generujemy Eco Score.
- OBD2: rzeczywiste transporty ELM327 **Bluetooth BLE**, **Bluetooth Classic/SPP na Androidzie** i **Wi-Fi/TCP**, odczyt wspieranych PID, napięcia i trzech statusów DTC, historia i import/eksport raportu. Kasowanie wymaga bieżącego rzeczywistego odczytu, zachowanej kopii i oddzielnego potwierdzenia; jest blokowane podczas szkicu GPS.
- Kondycja i wartość: datowane źródła diagnostyczne i wpisy właściciela, terminy, przedział/mediana minimum dwóch ofert podanych przez właściciela z ostatnich 90 dni; raport PDF na telefonie lub HTML w przeglądarce.
- Asystent: lokalne podsumowanie faktów oraz rzeczywiste wywołanie skonfigurowanego proxy OpenAI po zgodzie. Nie zawiera gotowych odpowiedzi udających AI. Uruchomienie API opisuje [serwer](../server/README.md).

Eksport CSV obejmuje osobno paliwo, serwis, pozostałe wydatki i trasy. Pełna kopia JSON zachowuje wszystkie dane, także VIN, tablice, notatki, zdjęcia, faktury i współrzędne GPS. Pliki mają limit 1 MB oraz 5 załączników przy samochodzie lub serwisie; zdjęcia auta są zmniejszane do 1200 px. Przywrócenie najpierw waliduje format, pokazuje zawartość i wymaga potwierdzenia zastąpienia garażu. Powiadomienia z kopii trzeba włączyć ponownie. Limit importu kopii wynosi 20 MB.

Eksport GPX 1.1 jest dostępny przy zapisanej trasie GPS, obok JSON. Zawiera rzeczywiste poprawne punkty i czasy UTC; przerwy są osobnymi segmentami, bez dopisywania wysokości ani prędkości. Wpis ręczny lub mniej niż dwa poprawne punkty nie tworzą GPX. Plik ujawnia dokładną lokalizację i czas.

Wersja 0.2.2 poprawia nieaktualne daty i treści powiadomień serwisowych, jednorazowo zastępuje stare harmonogramy i sprawdza je po powrocie do aplikacji, także po zmianie strefy czasowej. Powiadomienia przy otwartej aplikacji są wyświetlane bez dźwięku. Ustawienia odczytują wersję z konfiguracji Expo. Te zmiany zawiera zweryfikowany podpisany AAB Androida 0.2.2 i pakiet iOS na symulator.

## Pozostałe wydatki

W module paliwa i kosztów dodasz ubezpieczenie, parking, opłaty drogowe, podatki/opłaty i inne koszty samochodu. Wpis zawiera datę, kategorię, nazwę, kwotę PLN i opcjonalną notatkę; możesz go edytować lub usunąć po potwierdzeniu. Przebieg pozostaje bez zmian. Sumy miesiąca/roku, ekran główny i raport kondycji uwzględniają każdy wpis raz. Koszt 100 km oznacza szacunek samego paliwa.

CSV wydatków zawiera nazwy i notatki — sprawdź je przed udostępnieniem. Pełna kopia zachowuje wpisy, a usunięcie samochodu usuwa jego koszty. Szczegóły tych wydatków pozostają poza kontekstem AI i raportem sprzedażowym; raport uwzględnia tylko sumę. Wpis ręczny i import kopii odrzucają przyszłe daty wydatków; odczyt istniejącego magazynu toleruje cofnięcie zegara. Wersja 0.3.0/build 4 ma zweryfikowany podpisany AAB Androida i pakiet iOS na symulator, zawierające tę funkcję.

## Katalog offline

Formularz dodawania/edycji auta pozwala wybrać markę, a następnie jej model. Zmiana marki czyści poprzedni model; wpis ręczny i przełączanie trybów zachowują pozostałe pola. Wpisane wcześniej, nieznane katalogowi samochody otwierają się jako wpis ręczny. Zapisywany jest dotychczasowy format pojazdu — nie ma migracji ani automatycznej podmiany nazw.

Do aplikacji dołączono odtwarzalny podzbiór MeterApp vehicle-db: 563 marki i 17 966 nazw modeli/wariantów z NHTSA, UK DfT, EEA i RDW (~289 KB). Nie są pobierane żadne dane przy wyszukiwaniu. Katalog nie potwierdza produkcyjnego rocznika, generacji, silnika ani wyposażenia; te dane uzupełnia właściciel. Warianty i niejednolite nazwy źródłowe pozostają wyszukiwalne, a brakujące auta można wpisać samodzielnie.

Źródła/licencje są dostępne przy polach formularza i w ustawieniach. Przypięty commit, hash, warunki źródeł i instrukcja aktualizacji: [katalog](assets/catalog/README.md). Do wygenerowania danych służy `node scripts/build-vehicle-catalog.mjs`; zwykły start/budowa nie wymagają pobierania katalogu.

## Adapter

**Bluetooth BLE:** wyszukaj urządzenia, wybierz swój adapter i połącz. Natywny sterownik wykrywa jednoznaczną, niestandardową usługę szeregową na podstawie rzeczywistych właściwości charakterystyk. Jeśli kilka usług pasuje, nie zgaduje: UUID można podać w ustawieniach zaawansowanych. Sam napis „ELM327 Bluetooth” nie oznacza BLE; Bluetooth Classic/SPP jest osobną opcją na Androidzie: sparuj adapter w ustawieniach systemowych i wybierz go z listy sparowanych urządzeń. Na iOS używaj BLE lub Wi-Fi; obsługa akcesoriów Classic/MFi wymaga indywidualnego protokołu producenta.

**Wi-Fi:** połącz telefon z siecią adaptera w ustawieniach systemowych i podaj jego lokalny adres IPv4 oraz port TCP z instrukcji. Aplikacja otwiera rzeczywiste gniazdo TCP, bez pośrednika internetowego, WebSocketów ani symulacji. Używa routingu systemowego; nie wymusza globalnie sieci dla wszystkich połączeń aplikacji. Na Androidzie zachowanie sieci adaptera bez internetu i równoległych danych komórkowych wymaga testu konkretnego telefonu.

Obsługiwany jest strumień ASCII ELM327. Dla ISO 15765-4 CAN wykrywa rzeczywiste adresy ECU, pozwala wybrać sterownik i składa jego odpowiedzi ISO-TP. Pomiary, kody i kasowanie dotyczą wybranego ECU; jego adres i protokół zachowujemy w historii i raportach. Starsze protokoły nadal wymagają pojedynczych odpowiedzi bez segmentacji. Nie gwarantuje zgodności każdego adaptera ani dostępu do wszystkich sterowników samochodu. Szczegóły: [OBD](src/obd/README.md).

## Odczyt VIN

Po wybraniu sterownika CAN w diagnostyce można wykonać lokalne zapytanie mode 09 PID 02. Nie każdy sterownik je obsługuje. Numer jest sprawdzany pod kątem formatu i kompletności; brak danych, niepełna odpowiedź i pusty numer złożony z zer są odrzucane. Zapis w profilu wymaga potwierdzenia, nie zmienia marki/modelu/silnika i chroni VIN zmieniony w międzyczasie. Źródło (czas, adapter, ECU) zostaje przy VIN i w kopii JSON. Ręczna zmiana numeru usuwa stare źródło. To odczyt ECU, bez potwierdzenia autentyczności czy specyfikacji pojazdu. VIN i jego źródło nie są wysyłane do AI ani zamieszczane w raporcie sprzedażowym.

Opcjonalne uzupełnienie formularza korzysta z rzeczywistego NHTSA vPIC po osobnej zgodzie na wysłanie wyłącznie VIN. Wynik pokazuje podgląd i osobny wybór pól; domyślnie zaznaczone są tylko puste pola. Marka, model, rok modelowy, całkowita pojemność cm³, skrzynia i napęd mają zapisane źródło oraz czas pobrania. Zmiany pól i VIN unieważniają nieaktualne powiązania. NHTSA nie gwarantuje kompletności ani pokrycia aut europejskich. Szczegóły, ograniczenia i prywatność: [dane z VIN](VIN.md).

## Zapis i prywatność

Na telefonie używamy `expo-sqlite/kv-store`, aby większe historie GPS nie trafiały na limit pojedynczego rekordu AsyncStorage na Androidzie. Starszy zapis jest walidowany i kopiowany przed usunięciem kopii ze starego magazynu. Web używa AsyncStorage/localStorage oraz Web Locks. Repozytorium zatwierdza stan dopiero po trwałym zapisie; nie zastępuje uszkodzonych danych pustym garażem. Schematy 1 i 2 są migrowane do 3. Nowy format zachowuje pozostałe wydatki; starsze aplikacje go nie otworzą. Przed powrotem do starszej wersji zachowaj kopię danych.

Baza nie jest dodatkowo szyfrowana przez aplikację. Android ma wyłączoną automatyczną kopię aplikacji; zachowanie kopii systemowych iOS zależy również od platformy. W aplikacji jest ekran opisujący dane i dobrowolne wysyłanie kontekstu AI. Publiczną politykę operatora trzeba przygotować dla rzeczywistego wydawcy przed publikacją.

`EXPO_PUBLIC_ASSISTANT_URL` może zawierać wyłącznie publiczny adres serwera. Klucz OpenAI jest wyłącznie w środowisku serwera, a token dostępu użytkownik podaje na ekranie asystenta; token nie jest zapisywany i znika po opuszczeniu ekranu. Nie konfiguruj sekretów w publicznych zmiennych Expo.

## Sprawdzenie i kompilacje

```sh
npm run verify
npm run export:web
npm run export:native
```

Testy modelu, repozytorium, parserów, migracji i klienta API działają w Node 24. Testy HTTP/TCP otwierają wyłącznie lokalne porty testowe i nie wykonują płatnych połączeń z AI. Eksport natywny tworzy pakiet JavaScript/Hermes, **nie podpisane IPA/APK/AAB**.

`eas.json` zawiera profile `development`, `preview` (instalacyjny APK), `production` (AAB / iOS store) i `native-check` (Android Release APK oraz iOS Release na symulator). Projekt jest przypisany do `@rubisco4471/vehiclesensex`. Walidacyjny APK Android Release zbudowano po ukierunkowanej poprawce CNG dla BuildConfig biblioteki Classic; iOS Release na symulator również zbudowano poprawnie. Sprawdzono oba artefakty. Podpisany produkcyjny AAB Androida zbudowano i sprawdzono z nowym kluczem Expo jawnie zatwierdzonym przez użytkownika. Brak aktywnego konta Apple Developer blokuje sklepowe IPA. Testów na fizycznych telefonach i adapterach nie wykonano. Lokalnie są tylko Command Line Tools zamiast pełnego Xcode, bez Android SDK i skonfigurowanego emulatora; kompilacje wykonuje Expo w chmurze. Szczegóły: [instrukcja wydania](RELEASE.md) i [raport kompilacji](../docs/verification/2026-11-26-native-builds.md).

## Pozostały zakres produktu

Nie ma jeszcze kompletnego dekodowania fabrycznej specyfikacji dla wszystkich marek, zewnętrznej wyceny, podkładu mapowego, rejestracji w tle, kont ani synchronizacji. Dostępny jest ograniczony, jawny odczyt danych NHTSA po VIN. Nie prezentujemy tych funkcji jako działających. Przed publikacją konieczne są również realne testy adaptera/telefonów, podpisy, metadane i polityka operatora oraz wdrożenie i konfiguracja własnego serwera, jeśli AI ma być aktywne.

Wersja 0.2.1/build 2 zawiera GPX i uzupełnianie danych NHTSA w zweryfikowanym podpisanym AAB Androida oraz pakiecie iOS na symulator; zobacz [raport kompilacji 0.2.1](../docs/verification/2026-11-26-vin-gpx-builds.md). Aktualny podpisany APK preview ma wersję 0.5.0/build 7; poprzedni APK walidacyjny 0.2.0 jest historyczny. Pozostają testy fizycznych urządzeń i podpisany sklepowy IPA.

## Źródła API

- [Expo SDK 58](https://docs.expo.dev/versions/v58.0.0/), [SQLite](https://docs.expo.dev/versions/v58.0.0/sdk/sqlite/), [Location](https://docs.expo.dev/versions/v58.0.0/sdk/location/)
- [Notifications](https://docs.expo.dev/versions/v58.0.0/sdk/notifications/), [FileSystem](https://docs.expo.dev/versions/v58.0.0/sdk/filesystem/)
- [TCP Socket — oficjalne API](https://github.com/Rapsssito/react-native-tcp-socket), [BLE](https://dotintent.github.io/react-native-ble-plx/)
- [Profile kompilacji Expo](https://docs.expo.dev/build/eas-json/), [BuildProperties](https://docs.expo.dev/versions/v58.0.0/sdk/build-properties/)

Wersja 0.4.0 dodaje automatyczny skan ECU, osobne Live Data, obsługę utraty połączenia i próbę dźwięku radia przez systemowe Bluetooth. [0.4.0](../docs/verification/2026-11-26-obd-radio.md)

## 0.5.0

Wersja 0.5.0/build 7 rozszerza diagnostykę o katalog 54 standardowych parametrów, gotowość emisji, freeze frame 0, wybór Live Data, wykres 300 cykli, porównanie odczytów i eksport JSON/CSV/PDF/HTML.

Skan podstawowy odczytuje obroty, płyn chłodzący, obciążenie, napięcie adaptera i dostępne statusy kodów. Osobny skan rozszerzony odpytuje wspierane pozycje katalogu, monitory gotowości PID 01 i ramkę zamrożoną 0. Nie oznacza obsługi wszystkich sterowników ani diagnostyki producenta. Brak danych pozostaje nieznany.

Live Data pozwala wybrać do 8 obsługiwanych PID. Przerwa 2/5/10 s rozpoczyna się po zakończeniu poprzedniego cyklu, więc rzeczywiste tempo zależy od adaptera. Wykres obejmuje ostatnie 300 cykli w pamięci sesji. Przerwy w odczycie i wznowienia tworzą osobne odcinki. Wyeksportuj CSV przed zamknięciem ekranu lub zmianą samochodu; sesja nie zapisuje się automatycznie w garażu.

Pełny raport zachowuje swój czas i kody podczas Live Data. Możesz zapisać go w historii, pobrać JSON/CSV albo PDF w aplikacji natywnej i HTML w przeglądarce. Historia ma wyszukiwanie i strony po 20 odczytów. Porównanie wymaga zgodnego samochodu oraz jawnego adresu i protokołu CAN ECU; starsze raporty bez zakresu pozostają czytelne i eksportowalne. Porównywane są tylko wspólne statusy DTC. Niezgłoszony ponownie kod nie potwierdza naprawy.

Do kasowania potrzebny jest dokładnie bieżący raport, jego zapisana kopia, potwierdzenie zachowania kopii i osobne potwierdzenie polecenia. PDF/CSV nie zastępuje pełnej kopii JSON lub historii. Po Live Data wykonaj nowy pełny odczyt. Przerwanie połączenia nie cofa wysłanego polecenia kasowania. Anulowany skan nie zastępuje poprzedniego ukończonego raportu.

[Zakres i weryfikacja](../docs/verification/2026-11-27-advanced-diagnostics.md)

## Polecane akcesoria

Ze Startu lub Garażu otwórz „Polecane akcesoria”. Moduł korzysta z marki aktywnego samochodu. Zawiera kategorie Ochrona, Transport, Komfort i Pielęgnacja oraz wyszukiwanie bez rozróżniania wielkości liter i polskich znaków. Rozpoznaje także VW i Škodę. Zmiana auta zmienia propozycje i resetuje filtry.

Moduł obejmuje wszystkie 563 marki z katalogu garażu oraz dowolne marki wpisane ręcznie. Każda ma propozycje we wszystkich czterech kategoriach i przyciski wyszukiwania ofert na Allegro według marki, modelu, rocznika oraz rodzaju akcesorium. Zweryfikowane katalogi producentów są dodatkowo dostępne dla 19 marek, w tym Mercedes-Benz, Hondy, Volvo, Nissana, Lexusa, SEAT-a, Tesli, Peugeota i Opla. Nie są wymagane do korzystania z modułu dla pozostałych marek. Lista działa offline; katalogi i wyszukiwanie ofert otwierają się po kliknięciu i wymagają internetu. Źródła sprawdzono 26–27 listopada 2026. Każda propozycja opisuje zastosowanie i warunki do sprawdzenia przed zakupem; BMW Travel & Comfort i Dacia YouClip są przypisane wyłącznie do odpowiednich marek.

To rekomendacje rodzajów akcesoriów, bez potwierdzenia zgodności konkretnej części z generacją, nadwoziem czy rocznikiem. Ceny i dostępność sprawdź u sprzedawcy. Po naciśnięciu „Szukaj ofert” Allegro otrzymuje wyłącznie markę, model, rocznik i rodzaj akcesorium. VIN, tablice, historia i notatki nie są dołączane. Katalogi producentów nie otrzymują danych auta z aplikacji. Oferty nie są pobierane w tle; wyszukiwanie nie gwarantuje wyników ani zgodności części, zwłaszcza dla marek historycznych i niszowych.

Dodano moduły warsztatów z OpenStreetMap i ofert części z eBay, wyświetlane w aplikacji. Wymagają konfiguracji prywatnego serwera; ceny także dostępu eBay Browse API. [VehicleSenseX Services](SERVICES.md)

[Porównanie diagnostyki i raport dla warsztatu](DIAGNOSTIC-COMPARISON.md)

## Radio bez adaptera, CarPlay i Android Auto

Ekran Połączenia obsługuje radio audio niezależnie od adaptera OBD2: ustawienia Bluetooth, próbę dźwięku, ręcznie uruchamiane czytanie lokalnego podsumowania auta oraz wyjścia audio telefonu. Podsumowanie obejmuje markę/model, zapisany przebieg, spalanie obliczone z tankowań i liczbę osiągniętych terminów. Pomija VIN, tablice, tytuły przypomnień i notatki. Tekst przetwarza systemowy silnik mowy; dostępność głosu offline zależy od konfiguracji telefonu. Czytanie zatrzymuje się po opuszczeniu ekranu lub przejściu aplikacji w tło.

Lokalny moduł Expo odczytuje bieżącą trasę sesji audio iOS oraz dostępne wyjścia audio Androida. Lista Androida nie potwierdza aktywnego wyjścia; również Car Audio na iOS nie potwierdza projekcji aplikacji. Nazwy urządzeń nie są zapisywane ani wysyłane do serwera. Stan jest odświeżany ręcznie i po powrocie do aplikacji. Starsza kompilacja lub Expo Go pokazuje informację o potrzebie przebudowania modułu; podstawowe parowanie i mowa nadal działają.

CarPlay/Android Auto mogą działać z kompatybilnym radiem bez adaptera OBD2 — przez USB z transmisją danych lub obsługiwany tryb bezprzewodowy z Wi-Fi. Zwykłe radio Bluetooth nie zyskuje tych systemów po aktualizacji aplikacji. Animowany kokpit pozostaje ekranem aplikacji; opcjonalny kod listy CarPlay jest domyślnie wyłączony i wymaga zgody Apple. CarPlay wymaga entitlement Apple, profilu i natywnych szablonów, a Android Auto obsługiwanej kategorii oraz osobnego interfejsu. Dostęp do wybranych danych przez Android Car Hardware API zależy od hosta i uprawnień; pełne odczyty/kasowanie DTC w tej aplikacji nadal korzystają z OBD2.

[Konfiguracja CarPlay](https://support.apple.com/guide/iphone/connect-to-carplay-iph6860e6b53/ios) · [Konfiguracja Android Auto](https://support.google.com/androidauto/answer/6348019) · [Wymagania Apple](https://developer.apple.com/documentation/carplay/preparing-your-ios-app-for-carplay-development) · [Android Car Hardware API](https://developer.android.com/training/cars/apps/library/car-hardware-api)

[Audyt danych i gotowość emisji OBD](VEHICLE-EVIDENCE.md)

[Kokpit, własne zdjęcie auta i ograniczenia CarPlay/Android Auto](COCKPIT.md)

[Wykresy spalania, harmonogram części i olej](CONSUMPTION-MAINTENANCE.md)

[Dziennik podróży](TRIP-JOURNAL.md): filtry miesiąca, źródła i nazwy, sumy z oznaczeniem braków oraz eksport całego wyboru do CSV i PDF/HTML. Zmiana dostępna w kodzie źródłowym po 0.6.1/build 9.

[Jakość danych jazdy](DRIVING-QUALITY.md): udział czasu z poprawnym GPS i zmierzonymi prędkościami, średnia z poprawnych odcinków oraz kontekst liczby przyspieszeń i hamowań. Dostępne w źródłach po 0.6.1/build 9.

[Wspólna historia kosztów](OWNERSHIP-LEDGER.md): kategorie paliwa, serwisu i wydatków, edycja oryginalnych wpisów oraz eksport całego miesięcznego wyboru CSV/PDF/HTML. Dostępne w źródłach po 0.6.1/build 9.

[Powiadomienia i widgety](NOTIFICATIONS-WIDGETS.md): lokalne centrum z potwierdzeniami, datowe alarmy serwisowe oraz widgety ostatniej diagnostyki i terminu. Widgety wymagają nowej kompilacji po 0.6.1/build 9.
