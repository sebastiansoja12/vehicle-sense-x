[Polski](ADAPTER-CONNECTION.md) | [English](ADAPTER-CONNECTION.en.md) | [Deutsch](ADAPTER-CONNECTION.de.md)

# Połączenie z adapterem bez identyfikatorów

## Bluetooth

Włóż adapter do OBD2 i włącz zapłon. W aplikacji wybierz Bluetooth, wyszukaj adapter i dotknij jego nazwy. Aplikacja sama wybierze sposób połączenia z wyszukanym urządzeniem oraz rozpozna profil BLE. Nie wpisujesz identyfikatora urządzenia ani UUID. Na Androidzie lista obejmuje również sparowane adaptery Classic; starszy adapter trzeba najpierw sparować w ustawieniach telefonu.

## Wi-Fi

Połącz telefon z siecią Wi-Fi adaptera w ustawieniach systemu i wróć do aplikacji. Automatyczne połączenie sprawdza zapamiętany lokalny profil, a następnie udokumentowany profil standardowy 192.168.0.10:35000. Za adapter uznaje wyłącznie usługę odpowiadającą jako ELM327 na ATI. Próba identyfikacji jest zamykana przed właściwą diagnostyką; pełny odczyt nie używa krótkiego limitu czasu próby.

## Ustawienia zaawansowane i granice

Dane ręczne są ukryte domyślnie. Są potrzebne tylko przy nietypowym adresie Wi-Fi lub niejednoznacznym profilu BLE. Nie skanujemy całej sieci i nie zakładamy, że dowolne radio Bluetooth jest adapterem OBD. Samo wykrycie nazwy lub ELM327 nie potwierdza zgodności z samochodem: po połączeniu wymagamy rzeczywistej odpowiedzi ECU. Kilka sterowników nadal wymaga świadomego wyboru zakresu. iOS nie udostępnia ogólnego Classic/SPP.

Anulowanie zamyka próbę i blokuje kolejne połączenia po spóźnionym wczytaniu modułu lub odpowiedzi. Profil jest zapamiętywany po udanym uruchomieniu diagnostyki. Nie ma połączenia ani skanowania w tle przy samym otwarciu modułu. Pakiety 0.6.1/build 9 ze źródła 69bfb29 zawierają ten ekran. Nie wykonano testu fizycznego adaptera ani uprawnień telefonu.

[OBDLink default](https://www.obdlink.com/mxwf/troubleshooting-guide/)

[Wyniki weryfikacji](../docs/verification/2026-11-28-automatic-adapter.md)

[Raport kompilacji](../docs/verification/2026-11-29-adapter-native-builds.md)
