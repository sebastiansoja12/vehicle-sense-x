[Polski](2026-11-30-app-themes-ui.md) | [English](2026-11-30-app-themes-ui.en.md) | [Deutsch](2026-11-30-app-themes-ui.de.md)

# Motywy aplikacji i wyrównanie UI

Cel: dodać jasny, ciemny i sportowy wygląd do istniejącej aplikacji oraz dokończyć wyrównanie przycisków i tekstów. Użytkownik zlecił samodzielne wykonanie i publikację na main.

Decyzja: wspólne palety i reaktywny wybór motywu przez useSyncExternalStore. Oddzielne kopie ekranów zwiększałyby utrzymanie, a ponowne montowanie całej aplikacji mogłoby utracić szkic formularza lub pomiaru. Każdy ekran odczytuje aktualne kolory; lokalne arkusze zależą od palety. Ciemne panele instrumentów zachowują własny czytelny kontrast.

Plan wykonania:

1. Dodać testy zapisu, odczytu, błędów i równoległych zmian motywu oraz kontrastu tekstu.
2. Dodać trzy palety, współdzielony stan i wybór w ustawieniach. Zapisywać osobno od garażu. Przy błędzie zapisu zachować aktywny motyw; po błędzie odczytu umożliwić dalsze używanie aplikacji.
3. Przenieść wspólne ekrany, formularze, lokalne arkusze i nawigację na aktualną paletę. Nie restartować dostawców stanu przy zmianie wyglądu.
4. Wyrównać wybór transportu OBD, odstępy przycisków diagnostyki, filtry i akcje akcesoriów, nawigację powrotną oraz kontrolki zdjęć.
5. Uruchomić testy, TypeScript, lint, kontrolę dokumentacji i eksport web/iOS/Android z wyizolowanego zestawu zmian. Sprawdzić rzeczywisty podgląd na małej i dużej szerokości, zapis i odtworzenie motywu; zlecić przegląd, następnie wypchnąć na main.

Zakres nie obejmuje zmiany danych garażu, logiki połączeń OBD ani systemowych ekranów CarPlay/Android Auto. Weryfikacja przeglądarkowa nie zastępuje próby na fizycznym telefonie.
