[Polski](STARTUP.md) | [English](STARTUP.en.md) | [Deutsch](STARTUP.de.md)

# Starting the app

From the repository root, run:

```sh
npm start -- --clear
```

Additional shortcuts: `npm run ios`, `npm run android`, `npm run web`. These scripts forward arguments to the application in `mobile/`.

Alternative from the root: `npx expo start mobile --clear`. Inside `mobile/`, use `npx expo start --clear`. Running just `npx expo start` at the root selects a different project and can produce `Unable to resolve "../../App"`. Stop the previous Metro process with Ctrl+C before restarting.

Expo Go supports previews of compatible app features. Custom radio modules and OBD connections require a development build containing the native modules.
