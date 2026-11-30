[Polski](NOTIFICATIONS-WIDGETS.md) | [English](NOTIFICATIONS-WIDGETS.en.md) | [Deutsch](NOTIFICATIONS-WIDGETS.de.md)

# Powiadomienia i widgety

## Centrum powiadomień

Dzwonek w nagłówku otwiera centrum dla wszystkich samochodów. Pokazuje niezakończone terminy osiągnięte lub bliskie: do 7 dni albo 500 km według ręcznie zapisanego przebiegu. Najnowszy nieprzyszły zapis diagnostyki z kodami daje osobną informację; importy, liczba odczytanych statusów i data pozostają jawne. Czysty nowszy skan usuwa poprzednią informację o kodach. Brak powiadomień nie potwierdza sprawności auta.

Przeczytanie jest lokalnym potwierdzeniem i nie oznacza wykonania serwisu. Zmieniony termin otrzymuje nową tożsamość powiadomienia. Lista pokazuje po 30 pozycji, a oznaczenie wszystkich obejmuje cały zbiór. Otwarcie źródła może przełączyć samochód; szkic GPS blokuje takie przełączenie do czasu zapisania lub odrzucenia trasy.

## Powiadomienia systemowe

Powiadomienie o dacie włączasz osobno przy terminie. Aplikacja prosi o zgodę dopiero po tej czynności. Godzina to 9:00 czasu lokalnego; dzisiejszy termin można włączyć przed 9:00, a istniejący wyłączyć także później. Jeżeli godzina minie podczas dialogu zgody, włączenie zostaje odrzucone. Zmiana terminu, zakończenie, usunięcie lub wyłączenie aktualizują harmonogram. Odmowa zgody nie usuwa terminu z aplikacji. Tytuł może być widoczny na ekranie blokady. Przebiegu nie odczytujemy w tle.

## Widgety telefonu

W centrum włącz świadomie udostępnianie zapisanych danych, a potem dodaj z systemowej galerii dwa widgety: Ostatni odczyt auta i Termin serwisu. iOS ma rozmiar mały i średni; Android pozwala zmieniać rozmiar. Dotknięcie widgetu iOS otwiera odpowiedni ekran aplikacji. Widget Androida służy do odczytu zapisanych informacji; aplikację otworzysz jej ikoną.

Diagnostyka pokazuje zapisany odczyt, datę ISO, import/OBD, ECU i pokrycie statusów DTC. Zero kodów różni się od braku odczytu i nie jest oceną sprawności. Serwis wybiera najpierw termin osiągnięty, następnie bliski i dopiero odległy; w grupie pierwszeństwo ma data, potem próg km. Data serwisu w stopce to data obliczenia, nie dowód świeżego pomiaru przebiegu.

Aktualizacja następuje po zmianach garażu i powrocie do aplikacji; kiedy aplikacja jest zamknięta, widget pokazuje ostatni zapis. Nie łączy się z OBD w tle. Wyłączenie udostępniania lub usunięcie wybranego auta publikuje pusty widok. Oba widgety są czyszczone niezależnie; przy błędzie systemowym aplikacja pokazuje komunikat. Jeśli czyszczenie nie powiedzie się, usuń widget z ekranu systemu do czasu naprawy synchronizacji.

## Prywatność i wydanie

Widgety pomijają pola VIN, rejestracji, notatek, zdjęć, faktur, identyfikatorów adaptera i GPS. Nazwy auta i terminu nadal mogą ujawniać prywatne informacje. Zgoda domyślnie jest wyłączona. Potwierdzenia przeczytania i zgoda są ustawieniami tego urządzenia poza kopią garażu. Uszkodzony zapis pozostaje zachowany aż do świadomego resetu tych ustawień.

Widgety wymagają nowej natywnej kompilacji; nie działają w Expo Go ani webie i nie są zawarte w istniejących pakietach 0.6.1/build 9. iOS używa App Group group.com.vehiclesensex.app i osobnego rozszerzenia com.vehiclesensex.app.widgets. Konto Apple Developer jest potrzebne do wersji sklepowej; bez niego można przygotować kompilację symulatora. Test rzeczywistej dostawy powiadomień i wyglądu widgetów na telefonach pozostaje konieczny.
