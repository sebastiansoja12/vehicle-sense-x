[Polski](TRIP-JOURNAL.md) | [English](TRIP-JOURNAL.en.md) | [Deutsch](TRIP-JOURNAL.de.md)

# Dziennik podróży

W zakładce Trasy wybierz miesiąc przyciskami lub całą historię, a następnie źródło GPS / wpis ręczny i ewentualnie fragment nazwy. Filtry łączą się i obejmują tylko wybrany samochód. Zmiana samochodu przywraca domyślne filtry. Miesiąc wynika z lokalnej daty rozpoczęcia; przejazd kończący się w kolejnym miesiącu należy do miesiąca początku. Zmiana strefy czasowej telefonu może zmienić przypisanie trasy przy granicy miesiąca.

Lista pokazuje początkowo 30 tras, od najnowszej. Przycisk dalszych przejazdów rozwija następne 30. Sumy i eksport obejmują cały wybór, również niewyświetlone jeszcze wiersze. Filtrowanie nie zmienia ani nie usuwa danych.

Dystans sumuje wpisy ręczne i poprawne odcinki GPS. Brak poprawnego odcinka oznacza brak pomiaru, a nie zero; prawidłowy pomiar postoju ma zerowy dystans. Przy częściowych danych podajemy liczbę tras bez pomiaru. Przerwy, odrzucone punkty i słaby sygnał mogą zaniżać dystans GPS. Czas GPS obejmuje cały zapisany przedział, również przerwy; czas ręczny to deklaracja użytkownika.

Koszt to szacunek paliwa zapisany przy dodaniu trasy, nie rzeczywisty wydatek. Sumujemy tylko znane koszty i pokazujemy ich liczbę względem wszystkich wybranych tras. Znane zero nie oznacza braku danych. Historia tankowań nie przelicza kosztów istniejących tras. Nieobsługiwana suma pokazuje błąd lokalny; filtry i rejestrator pozostają dostępne.

„Eksportuj wybór CSV” zapisuje początek ISO w UTC, nazwę, źródło, km, minuty i szacunkowe PLN. Puste pole dystansu lub kosztu oznacza brak danych. Plik używa UTF-8 z BOM i średników; nazwy są zabezpieczone przed formułami arkusza. „Raport wyboru PDF / HTML” tworzy PDF w aplikacji natywnej i plik HTML w przeglądarce. Raport zawiera filtry, strefę okresu, sumy i wszystkie wybrane wiersze. Udostępnienie uruchamia użytkownik; dane nie są wysyłane automatycznie.

Zestawienia CSV i PDF/HTML nie zawierają współrzędnych, VIN ani numeru rejestracyjnego. Nazwa samochodu i nazwy tras mogą nadal ujawniać prywatne informacje. Szczegóły pojedynczej trasy zachowują oddzielny eksport GPX i pełnego JSON z dokładną lokalizacją. Raport nie jest ewidencją podatkową.

Zmiana jest w kodzie źródłowym po wydaniu 0.6.1/build 9; istniejące pakiety tego wydania nie zawierają nowego dziennika. Nie wykonano testu udostępniania PDF na fizycznym telefonie.
