[Polski](2026-11-29-adapter-native-builds.md) | [English](2026-11-29-adapter-native-builds.en.md) | [Deutsch](2026-11-29-adapter-native-builds.de.md)

# Kompilacje z automatycznym rozpoznawaniem adaptera · 0.6.1 / 9

Zweryfikowano podpisane APK i AAB Androida oraz iOS Release na symulator z zatwierdzonego źródła 69bfb29. Pakiety zawierają wybór adaptera po nazwie, automatyczną konfigurację BLE, wykrywanie zapamiętanego lub standardowego profilu Wi-Fi, raporty sesji Live Data oraz zatwierdzony kokpit i nawigację.

## Weryfikacja źródła

Wszystkie 414 testów dokładnego źródła kompilacji przeszło, bez pominięć. Typy, lint, dokumentacja PL/EN/DE oraz eksporty web i Hermes dla iOS/Android przechodzą. Każdy ze 183 plików mobilnego archiwum EAS odpowiada obiektowi Git tego commitu; równoległe niezatwierdzone zmiany nie trafiły do pakietów.

[GitHub Actions](https://github.com/sebastiansoja12/vehicle-sense-x/actions/runs/46179195460) · 69bfb29

## Pakiety

APK i AAB mają identyczny DEX i dotychczasowy certyfikat zarządzany przez Expo. Sprawdzono podpisy, pakiet com.vehiclesensex.app, wersję 0.6.1/build 9, minSdk 24, targetSdk 36, wyłączone debugowanie i kopie systemowe. Uprawnienia odpowiadają 0.4.0. Każdy pakiet ma 54 biblioteki 64-bitowe z wyrównaniem co najmniej 16 KB; APK ma również wyrównane wpisy ZIP, a AAB przechodzi bundletool 1.18.3 z PAGE_ALIGNMENT_16K.

W gotowych pakietach potwierdzono moduły BLE, Android Classic, TCP, Speech i VehicleRadio oraz kod Hermes zawierający detectWifiProfile, automaticBleProfile, adapterDisplayName, vehiclesensex:last-transport:v1 i vehiclesensex-live-session. To potwierdza zawartość kompilacji, nie działanie z każdym adapterem.

iOS zawiera arm64 i x86_64, podpis ad-hoc bez zespołu Apple oraz 15 manifestów prywatności bez domen śledzących. CarPlay jest wyłączony: nie ma sceny ani uprawnienia CarPlay. Jest to pakiet symulatora, nie IPA do App Store.

| Pakiet | Bajty | Metadane i SHA-256 |
| --- | ---: | --- |
| Android APK | 110267804 | [Wynik](2026-11-29-android-061-apk-artifact.json) |
| Android AAB | 75946172 | [Wynik](2026-11-29-android-061-aab-artifact.json) |
| iOS simulator | 29073819 | [Wynik](2026-11-29-ios-061-artifact.json) |

[Android APK](https://expo.dev/accounts/rubisco4471/projects/vehiclesensex/builds/5f55567e-c862-4f49-8ac9-672c65dd3216) · [Android AAB](https://expo.dev/accounts/rubisco4471/projects/vehiclesensex/builds/43c41037-40be-474e-bb02-41e492783025) · [iOS](https://expo.dev/accounts/rubisco4471/projects/vehiclesensex/builds/833d4318-7d3a-4378-bdd5-0c82f5a22fdb)

## Granice weryfikacji

Nie uruchomiono pakietów na telefonie ani w symulatorze; lokalnie brak pełnego Xcode. Fizyczne połączenia BLE/Classic/Wi-Fi, uprawnienia, radio i natywne udostępnianie PDF wymagają testów urządzenia. Brak aktywnego konta Apple Developer nadal blokuje podpisane IPA do App Store. Nie wykonano zgłoszenia do sklepów.

[Instrukcja połączenia](../../mobile/ADAPTER-CONNECTION.md) · [Raporty Live Data](../../mobile/LIVE-DATA-REPORTS.md)
