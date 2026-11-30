[Polski](2026-11-30-widgets-native-builds.md) | [English](2026-11-30-widgets-native-builds.en.md) | [Deutsch](2026-11-30-widgets-native-builds.de.md)

# Kompilacje powiadomień i widgetów · 0.7.0 / 10

## Źródło i weryfikacja

Trzy kompilacje EAS zakończyły się powodzeniem. Źródło: 59b916fa3ceb78ffc9f246436796c92d357169ee. Każdy z 213 plików archiwum wejściowego odpowiada obiektowi Git. Równoległe zmiany poza tym commitem są wyłączone, w tym późniejszy eksplorator ECU. Testy źródła: 518 zaliczonych, zero błędów i pominięć. Typy, lint, eksport web, Hermes Android/iOS oraz kompilacja rzeczywistych układów widgetów przeszły wcześniej. [GitHub Actions](https://github.com/sebastiansoja12/vehicle-sense-x/actions/runs/46368007309) zakończyło się powodzeniem.

## Android

APK i AAB: com.vehiclesensex.app, wersja 0.7.0/build 10, minSdk 24, targetSdk 36, bez debugowania i systemowej kopii danych. Zweryfikowano podpisy z dotychczasowym certyfikatem Expo, 58 bibliotek 64-bitowych o wyrównaniu co najmniej 16 KB oraz wyrównanie plików APK i poprawność AAB przez bundletool 1.18.3. Nowe uprawnienie względem 0.6.1: android.permission.FOREGROUND_SERVICE. Nie dodano uprawnień kamery, mikrofonu, lokalizacji w tle ani szerokiego dostępu do zdjęć.

Oba pakiety zawierają dwa odbiorniki widgetów, skompilowany rejestr układów, środowisko renderujące SDK i dotychczasowe moduły BLE, Classic, TCP, Speech i VehicleRadio. Rejestr zawiera wyłącznie VehicleSenseXDiagnostic i VehicleSenseXService, a początkowe dane galerii są ogólne. APK optymalizuje nazwy zasobów; zweryfikowano ich treść. Pakietów nie przesłano do Google Play.

## iOS

Pakiet symulatora zawiera arm64 i x86_64, wersję 0.7.0/build 10 oraz rozszerzenie com.vehiclesensex.app.widgets typu WidgetKit. Sprawdzono podpisy ad-hoc, dwa rodzaje widgetów i rejestry układów w aplikacji oraz rozszerzeniu. Konfiguracja obu wskazuje group.com.vehiclesensex.app. Podpisy symulatora mają puste uprawnienia App Group; współdzielenie danych nie zostało potwierdzone uruchomieniem. Do sprawdzenia podpisanych uprawnień i widgetów na iPhonie potrzebne jest aktywne konto Apple Developer. To nie jest IPA do App Store. Manifesty prywatności nie deklarują śledzenia ani domen śledzących; CarPlay pozostaje wyłączone.

## Pliki i ograniczenia

| Pakiet | Bajty | Wyniki i SHA-256 | EAS |
| --- | ---: | --- | --- |
| Android APK | 114389293 | [Metadane](2026-11-30-android-070-apk-artifact.json) | [Build](https://expo.dev/accounts/rubisco4471/projects/vehiclesensex/builds/c6b21233-440a-4546-b772-6ee0746872c5) |
| Android AAB | 83210442 | [Metadane](2026-11-30-android-070-aab-artifact.json) | [Build](https://expo.dev/accounts/rubisco4471/projects/vehiclesensex/builds/bc82354c-37d8-49e4-84e4-5079dde59fb2) |
| Symulator iOS | 37032397 | [Metadane](2026-11-30-ios-070-artifact.json) | [Build](https://expo.dev/accounts/rubisco4471/projects/vehiclesensex/builds/b1503b4e-609c-49fb-adeb-060c299f28c9) |

Pliki lokalne przechowywane są w ignorowanym artifacts/native. Weryfikacja pakietu nie zastępuje testu telefonu: dostarczanie powiadomień, dodawanie i aktualizacja widgetów przez system oraz połączenia z rzeczywistymi adapterami nadal wymagają testów urządzeń. Nie wykonano publikacji sklepowej.
