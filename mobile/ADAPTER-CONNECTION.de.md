[Polski](ADAPTER-CONNECTION.md) | [English](ADAPTER-CONNECTION.en.md) | [Deutsch](ADAPTER-CONNECTION.de.md)

# Adapterverbindung ohne Kennungen

## Bluetooth

Adapter in OBD2 einstecken und Zündung einschalten. In der App Bluetooth wählen, suchen und auf den Adapternamen tippen. Die App wählt den Verbindungstyp des gefundenen Geräts und erkennt sein BLE-Profil. Keine Gerätekennung oder UUID wird eingegeben. Unter Android enthält die Liste auch gekoppelte Classic-Adapter; ältere Adapter müssen zuvor in den Telefoneinstellungen gekoppelt werden.

## Wi-Fi

In den Systemeinstellungen dem WLAN des Adapters beitreten und zur App zurückkehren. Die automatische Verbindung prüft das gespeicherte lokale Profil und danach den dokumentierten Standard 192.168.0.10:35000. Nur ein Dienst mit ELM327-Antwort auf ATI wird akzeptiert. Die Erkennungsprüfung wird vor der eigentlichen Diagnose geschlossen; vollständige Scans übernehmen nicht deren kurze Zeitlimits.

## Erweiterte Einstellungen und Grenzen

Manuelle Angaben sind standardmäßig verborgen und nur für einen anderen Wi-Fi-Endpunkt oder ein mehrdeutiges BLE-Profil erforderlich. Kein vollständiger Netzwerkscan; ein gewöhnliches Bluetooth-Radio gilt nicht automatisch als OBD-Adapter. Ein gefundener Name oder eine ELM327-Antwort bestätigt keine Fahrzeugkompatibilität: die Verbindung benötigt weiterhin eine tatsächliche ECU-Antwort. Mehrere Steuergeräte erfordern weiterhin eine bewusste Bereichsauswahl. Allgemeines Classic/SPP steht unter iOS nicht zur Verfügung.

Abbruch schließt die Erkennungsprüfung und verhindert spätere Verbindungen nach verzögertem Modulladen oder Antworten. Profile werden nach erfolgreichem Diagnosestart gespeichert. Das bloße Öffnen des Moduls startet weder Verbindung noch Hintergrundsuche. Die Pakete 0.6.1/Build 9 aus Quelle 69bfb29 enthalten diesen Bildschirm. Physische Adapter und Telefonberechtigungen wurden nicht geprüft.

[OBDLink default](https://www.obdlink.com/mxwf/troubleshooting-guide/)

[Prüfergebnisse](../docs/verification/2026-11-28-automatic-adapter.de.md)

[Buildbericht](../docs/verification/2026-11-29-adapter-native-builds.de.md)
