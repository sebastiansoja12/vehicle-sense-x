[Polski](2026-11-28-automatic-adapter.md) | [English](2026-11-28-automatic-adapter.en.md) | [Deutsch](2026-11-28-automatic-adapter.de.md)

# Automatyczne połączenie — weryfikacja

Podstawowy ekran nie pokazuje pól identyfikatorów, UUID, adresu IP ani portu. Wybór nazwy uruchamia właściwy transport BLE lub Classic; Wi-Fi automatycznie weryfikuje zapamiętany lub standardowy profil. Konfiguracja ręczna pozostaje w ustawieniach zaawansowanych.

Przeszło 500 testów pełnego lokalnego obszaru roboczego oraz 39 testów połączeń po poprawkach przeglądu. Zmiana dodaje 24 testy: dziewięć rozpoznawania, siedem przepływu ekranu oraz osiem regresji przeglądu. Liczba pełnej lokalnej suity obejmuje równoległe, niezatwierdzone zmiany innych modułów. Typy i lint przechodzą; wykonano eksporty web i Hermes dla iOS/Android.

Przegląd wykazał pięć problemów: adresy MAC używane jako nazwy, spóźnione wywołania wyszukiwania po anulowaniu, odżywanie połączenia po zmianie fokusu podczas sprzątania, błędne kierowanie sparowanych urządzeń BLE do Classic oraz utratę zapamiętanego profilu Wi-Fi przed końcem odczytu pamięci. Odtworzono je w ośmiu testach RED i poprawiono do GREEN.

Test TCP używa rzeczywistego gniazda lokalnego i komendy ATI. Nie wykonano testu fizycznego adaptera, parowania, uprawnień ani wyboru sieci na telefonie. Nie dodano pełnego skanowania sieci, automatycznego dołączania do Wi-Fi ani ogólnego SPP na iOS. Pakiety dd64fcd nie zawierają tej późniejszej zmiany i wymagają nowej kompilacji.

[Instrukcja](../../mobile/ADAPTER-CONNECTION.md)
