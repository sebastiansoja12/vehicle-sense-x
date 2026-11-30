[Polski](2026-11-29-notifications-widgets.md) | [English](2026-11-29-notifications-widgets.en.md) | [Deutsch](2026-11-29-notifications-widgets.de.md)

# Benachrichtigungen und Widgets

## Ziel

Benachrichtigungszentrum und echte Startbildschirm-Widgets für Android und iOS hinzufügen.

## Entwurf

Vorhandene lokale expo-notifications-Termine verwenden. Das Zentrum kombiniert offene erreichte oder bevorstehende Termine (7 Tage oder 500 km) und den neuesten nicht zukünftigen Diagnoseeintrag mit Codes je Fahrzeug. Lesen schließt keine Wartung ab. Lesebestätigungen und Zustimmung zu Widget-Daten sind lokale Einstellungen außerhalb der Garagensicherung.

## Widgets

Expo SDK 58: expo-widgets und @expo/ui ~58.0.30, ein Widget für den letzten Diagnoseeintrag und eines für den nächsten Wartungstermin. SwiftUI auf iOS, Compose auf Android. Kleine/mittlere iOS- und skalierbare Android-Widgets. Nur gespeicherte Daten und ausdrückliche Daten, keine OBD-Verbindung im Hintergrund. Keine vorgetäuschten Livewerte oder Zustandsbewertung. Datenfreigabe standardmäßig aus und ausdrücklich vom Benutzer einzuschalten.

## Datenschutz und Grenzen

Projektion ohne VIN, Kennzeichen, Fotos, Rechnungen, Notizen, Adapterkennungen und GPS. Fahrzeug- und Terminnamen bleiben nach Aktivierung sichtbar. Fahrzeugwechsel/-löschung und Deaktivierung aktualisieren oder leeren Widgets. Beschädigte Einstellungen werden nicht still überschrieben. Expo Go/Web erklären Einschränkungen; Widgets erfordern eine neue Binärdatei, eine iOS-App-Gruppe und ein Apple-Konto zur Storefreigabe. Dokumentation PL/EN/DE.
