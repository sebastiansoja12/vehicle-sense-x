[Polski](STARTUP.md) | [English](STARTUP.en.md) | [Deutsch](STARTUP.de.md)

# Uruchamianie aplikacji

W katalogu głównym repozytorium uruchom:

```sh
npm start -- --clear
```

Dodatkowe skróty: `npm run ios`, `npm run android`, `npm run web`. Skrypty przekazują argumenty do aplikacji w `mobile/`.

Alternatywa z katalogu głównego: `npx expo start mobile --clear`. W katalogu `mobile/` działa `npx expo start --clear`. Samo `npx expo start` w katalogu głównym wybiera inny projekt i może zakończyć się błędem `Unable to resolve "../../App"`. Zatrzymaj poprzedni Metro przez Ctrl+C przed ponownym startem.

Expo Go umożliwia podgląd obsługiwanych funkcji aplikacji. Własne moduły radia i połączenia OBD wymagają development build zawierającego moduły natywne.
