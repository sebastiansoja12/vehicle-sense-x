[Polski](STARTUP.md) | [English](STARTUP.en.md) | [Deutsch](STARTUP.de.md)

# App starten

Im Stammverzeichnis des Repositorys ausführen:

```sh
npm start -- --clear
```

Weitere Kurzbefehle: `npm run ios`, `npm run android`, `npm run web`. Diese Skripte reichen Argumente an die App in `mobile/` weiter.

Alternative im Stammverzeichnis: `npx expo start mobile --clear`. In `mobile/` funktioniert `npx expo start --clear`. Nur `npx expo start` im Stammverzeichnis wählt ein anderes Projekt und kann `Unable to resolve "../../App"` auslösen. Den vorherigen Metro-Prozess vor dem Neustart mit Ctrl+C beenden.

Expo Go unterstützt die Vorschau kompatibler App-Funktionen. Eigene Radiomodule und OBD-Verbindungen benötigen einen Development Build mit den nativen Modulen.
