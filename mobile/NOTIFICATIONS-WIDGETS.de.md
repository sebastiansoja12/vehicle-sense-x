[Polski](NOTIFICATIONS-WIDGETS.md) | [English](NOTIFICATIONS-WIDGETS.en.md) | [Deutsch](NOTIFICATIONS-WIDGETS.de.md)

# Benachrichtigungen und Widgets

## Benachrichtigungszentrum

Die Glocke im Kopfbereich öffnet das Zentrum für alle Fahrzeuge. Es zeigt offene erreichte oder nahe Termine: innerhalb von 7 Tagen oder 500 km anhand manuell gespeicherter Kilometerstände. Der neueste nicht zukünftige Diagnoseeintrag mit Codes erzeugt eine eigene Meldung; Import, Statusabdeckung und Datum bleiben sichtbar. Ein neuerer sauberer Scan entfernt die vorherige Codemeldung. Keine Meldungen belegen keinen guten Fahrzeugzustand.

Lesen ist eine lokale Bestätigung und schließt keine Wartung ab. Ein geänderter Termin erhält eine neue Meldungsidentität. Die Liste zeigt jeweils 30 Einträge, Alle markieren umfasst den gesamten Bestand. Das Öffnen einer Quelle kann das Fahrzeug wechseln; ein GPS-Entwurf blockiert dies bis zum Speichern oder Verwerfen der Fahrt.

## Systembenachrichtigungen

Jeden Datumsalarm ausdrücklich einschalten. Die App fragt erst danach nach Erlaubnis. Zeitpunkt ist 09:00 Ortszeit; heutige Termine können davor aktiviert und bestehende Alarme auch danach deaktiviert werden. Verstreicht die Uhrzeit im Berechtigungsdialog, wird die Aktivierung abgelehnt. Änderung, Abschluss, Löschung oder Deaktivierung gleichen den Zeitplan ab. Eine Ablehnung entfernt den Termin nicht aus der App. Sein Titel kann auf dem Sperrbildschirm erscheinen. Kein Kilometerabruf im Hintergrund.

## Telefon-Widgets

Im Zentrum ausdrücklich die Freigabe gespeicherter Daten aktivieren, danach Letzter Fahrzeugwert und Servicetermin aus der Systemgalerie hinzufügen. iOS unterstützt klein und mittel, Android Größenänderung. Tippen auf das iOS-Widget öffnet den passenden App-Bildschirm. Das Android-Widget zeigt gespeicherte Informationen; die App über ihr Symbol öffnen.

Diagnose zeigt gespeicherte Werte, ISO-Zeitstempel, Import-/OBD-Quelle, ECU und DTC-Statusabdeckung. Null Codes unterscheiden sich von keiner Messung und sind keine Zustandsbewertung. Service priorisiert erreichte, dann nahe und schließlich entfernte Termine; innerhalb einer Gruppe Datum vor Kilometergrenze. Das Datum im Servicefuß ist das Berechnungsdatum und belegt keinen neuen Kilometerstand.

Aktualisierung nach Garagenänderung und Rückkehr zur App; geschlossen bleibt der letzte Stand sichtbar. Keine OBD-Verbindung im Hintergrund. Deaktivierung oder Löschen des ausgewählten Autos veröffentlicht leere Ansichten. Beide Widgets werden unabhängig geleert; Systemfehler werden angezeigt. Schlägt das Leeren fehl, das Widget bis zur Reparatur der Synchronisierung vom Systembildschirm entfernen.

## Datenschutz und Veröffentlichung

Widgets lassen eigene Felder für VIN, Kennzeichen, Notizen, Fotos, Rechnungen, Adapterkennungen und GPS weg. Fahrzeug- und Terminnamen können weiterhin private Informationen enthalten. Zustimmung standardmäßig aus. Lesebestätigungen und Zustimmung sind Geräteeinstellungen außerhalb der Garagensicherung. Beschädigte Speicherung bleibt bis zum ausdrücklichen Zurücksetzen erhalten.

Widgets benötigen eine neue native Binärdatei; Expo Go und Web unterstützen sie nicht, bestehende Pakete 0.6.1/Build 9 enthalten sie nicht. iOS verwendet App Group group.com.vehiclesensex.app und Erweiterung com.vehiclesensex.app.widgets. Storeversionen erfordern ein Apple-Developer-Konto; ohne dieses ist ein Simulatorbuild möglich. Tatsächliche Benachrichtigungszustellung und Widget-Darstellung müssen auf Telefonen geprüft werden.
