[Polski](2026-11-30-notifications-widgets.md) | [English](2026-11-30-notifications-widgets.en.md) | [Deutsch](2026-11-30-notifications-widgets.de.md)

# Prüfung von Benachrichtigungen und Widgets

## Tests

Saubere Main-Basis 32235ba nur mit dieser Änderung: 518 Tests, 518 bestanden, 0 Fehler, 0 übersprungen. Letzter vollständiger Lauf des parallelen Arbeitsverzeichnisses: 767 Tests, 767 bestanden, 0 Fehler, 0 übersprungen. Auch die korrigierten Fototests bestehen. Typecheck und lint bestanden.

## Plattformen

Prebuild erzeugte zwei Android-Widget-Empfänger, eine WidgetKit-Erweiterung mit zwei Arten und passende App-Group-Berechtigungen für App und Erweiterung. Webexport und Android-/iOS-Hermes-Pakete erfolgreich erstellt. Widget-Runtimes und tatsächliche Anfangslayout-Register wurden getrennt mit dem SDK für beide Plattformen gebaut. Alle vier Layouts renderten jedes gespeicherte Datenfeld in der isolierten SDK-Runtime im hellen und dunklen Modus. scripts/check-widget-runtime.mjs wurde zu CI hinzugefügt. Dies belegt noch keine Systemdarstellung auf einem Telefon.

## Prüfung

Die unabhängige Prüfung genehmigte sechs nachgestellte und korrigierte Probleme: unabhängiges Leeren trotz eines Widgetfehlers; nahe Kilometergrenze vor fernem Datum; ehrlicher Berechnungszeitstempel; heutiger Termin vor 09:00 mit erneuter Prüfung nach dem Berechtigungsdialog; Uhr nach neuen/sauberen Scans und Rückstellung; lineare Bestätigungsmengen statt wiederholter Arraysuche. Der Prüfer führte 43 gezielte Tests aus. Der Garagenbeobachtungszeitpunkt bleibt im Speicher und ändert kein Sicherungsschema.

## Grenzen

Android-/iOS-Zustellung und Widget-Darstellung erfordern Tests auf physischen Telefonen. Bestehende Pakete 0.6.1/Build 9 enthalten das Modul nicht. Eine neue native Binärdatei ist nötig; die iOS-Storeversion erfordert ein aktives Apple-Developer-Konto. Keine OBD-/GPS-Abfrage im Hintergrund oder automatische Datenübertragung hinzugefügt.

[Guide](../../mobile/NOTIFICATIONS-WIDGETS.de.md) · [Plan](../superpowers/plans/2026-11-29-notifications-widgets.de.md) · [Expo SDK 58](https://docs.expo.dev/versions/v58.0.0/sdk/widgets/)
