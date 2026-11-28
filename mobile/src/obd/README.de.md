[Polski](README.md) | [English](README.en.md) | [Deutsch](README.de.md)

# Grenzen des OBD-Clients

`index.ts` und `types.ts` sind reines TypeScript und durch den Validator der lokalen Speicherung sowie Node-Tests nutzbar. `createBleTransport` und `scanDevices` aus **endungslosem** `./ble` importieren, damit Metro `.native.ts` oder `.web.ts` auswählt.

Eine ausdrückliche Suche liefert asynchron eine Stoppfunktion; die Suche vor dem Verbinden beenden. Sie endet auch nach 15 Sekunden. Beim Modulimport werden weder Bluetooth-Manager, Suche, Berechtigungsanfrage, Verbindung noch OBD-Befehl gestartet. Android API 31+ fordert SCAN und CONNECT an; ältere Android-Versionen fordern genaue Standortberechtigung an. Das Expo-BLE-Konfigurationsplugin muss Berechtigungen und iOS-Nutzungstext deklarieren. Die App benötigt einen nativen Entwicklungsbuild, nicht Expo Go. Web meldet nicht unterstütztes BLE. Bluetooth Classic/SPP wird unter Android separat über `classic.android.ts` bereitgestellt und verwendet bereits gekoppelte Geräte und einen unsegmentierten ASCII-Stream. Es ist vom iOS-Autolinking ausgeschlossen; iOS unterstützt BLE und WLAN, kein allgemeines SPP.

Das BLE-Profil identifiziert das tatsächliche Gerät und den Adapternamen. Bei leeren UUID-Feldern wählt die native Erkennung genau einen benutzerdefinierten seriellen Dienst mit einem beschreibbaren/benachrichtigenden Paar und schließt Standard-GATT-Dienste in 4-stelliger, 8-stelliger und kanonischer 128-Bit-UUID-Darstellung aus. Mehrdeutigkeit führt ausdrücklich zum Fehler. Erweiterte Profile akzeptieren Dienst-UUID, UUID der beschreibbaren Characteristic und UUID der Benachrichtigungs-Characteristic vom Adapterhersteller. Keine generische UUID und keine universelle Adapterkompatibilität wird vorausgesetzt. Erkannte Fähigkeiten wählen bestätigte Schreibvorgänge, sofern verfügbar; andernfalls ist ausdrückliche Unterstützung für Schreiben ohne Antwort erforderlich. Antworten sind ASCII in Base64-Benachrichtigungen. Nur ein ELM327-kompatibler Stream wird unterstützt.

Zuerst `new Elm327Driver(transport, adapterName)`, dann `initialize()` und danach `readSnapshot(vehicleId)` aufrufen. Der Treiber folgt gemeldeten PID-Seiten 00–E0 und liest grundlegende Drehzahl, Kühlmittel, Last und ATRV. Nicht angekündigte Seiten werden nicht abgefragt. ATRV ist die Adaptereingangsspannung, getrennt von PID 42 und einer Beurteilung des Batteriezustands.

Der Parser ohne Header bleibt für ältere Protokolle strikt. Bei ISO 15765-4 CAN (6/7/8/9) öffnet das erste 0100 das Protokoll, bevor ATDPN gelesen wird. Der Treiber aktiviert ATH1, ATD0 und ATCFC1, erkennt tatsächliche Antwort-IDs 7E8–7EF oder 18DAF1xx über eine zweite funktionale Anfrage, adressiert anschließend ein Steuergerät physisch mit ATSH und filtert es mit ATCRA. Mehrere IDs erfordern Benutzerauswahl; eine einzelne tatsächliche ID darf automatisch ausgewählt werden. Alle Nutzdaten werden in Software gegen diese ausgewählte ID geprüft. Andere Adressierungsarten, CAN FD, ISO-TP mit erweiterter Adressierung und Sequenzen negativer Response-Pending-Antworten bleiben nicht unterstützt. Nicht-CAN-Antworten mehrerer Steuergeräte schlagen weiterhin ausdrücklich fehl.

DTC-Modi 03/07/0A erhalten den Status gespeichert/ausstehend/permanent. Eine positive Nullantwort unterscheidet sich von NO DATA. `readStatuses` nennt exakt die empfangenen positiven Antworten; NO DATA lässt diesen Status weg. Ohne positive DTC-Antwort schlägt das Auslesen fehl. Timeout, Verbindungsabbruch oder fehlerhafte Daten lassen das Auslesen fehlschlagen und erzeugen niemals eine Nullmessung oder einen leeren Bericht. Ein Teilauslesen darf nicht als insgesamt fehlerfreies Fahrzeug dargestellt werden. Auch vollständige DTC-Abfragen bescheinigen keine Fahrzeugsicherheit.

Kanalbefehle werden in eine Warteschlange gestellt; Antworten enden erst am ELM-Prompt. Überlauf, ungültige Bytes, Timeout, Schreibfehler oder Verbindungsabbruch weisen ausstehende Befehle zurück. Ein Kanal mit Timeout bleibt geschlossen, damit verspätete Bytes nicht die nächste Anfrage erfüllen. Vor einem erneuten Versuch neu verbinden.

Vor `clearFaults({confirmed, backedUpSnapshot, vehicleId, tripRecording})` muss der Aufrufer den aktuellen Bericht erfolgreich **dauerhaft speichern/exportieren** und eine separate Benutzerbestätigung einholen. Der Treiber verlangt den exakten letzten echten Snapshot für dasselbe Fahrzeug und lehnt Fahrtenaufzeichnung ab. Er kann nicht unabhängig nachweisen, dass die Oberfläche eine Sicherung gespeichert oder die Aufzeichnung gestoppt hat. Eine Modus-04-Anfrage wird erst nach diesen Schutzprüfungen gesendet; Erfolg erfordert eine echte 44-Antwort. Bei Timeout ist das Ergebnis unsicher, da die ECU den Befehl bereits verarbeitet haben könnte. Vor einem weiteren Versuch muss der Bericht erneut ausgelesen werden. Modus 04 kann Freeze-Frames/Readiness-Daten löschen; permanente DTCs lassen sich damit nicht löschen.

## Quellen und Überprüfung

Primäre Protokollquelle: [ELM Electronics ELM327DSK-Datenblatt](https://www.elmelectronics.com/wp-content/uploads/2017/01/ELM327DS.pdf), insbesondere Prompt-/Echo-Behandlung, Spannung, PID-/DTC-Beispiele, Fehlerlöschen und mehrzeilige Antworten. Last-PID 04 verwendet SAE-J1979-Skalierung A×100/255. Herstellerspezifische PIDs und Beschreibungen werden nicht geraten.

BLE-API: [offizielle react-native-ble-plx-Dokumentation](https://dotintent.github.io/react-native-ble-plx/) und installierter Upstream-Quellcode/-Typdefinitionen **3.5.1** (`Device`, `BleManager`, Expo-Konfigurationsplugin); [offizielles React Native PermissionsAndroid](https://reactnative.dev/docs/permissionsandroid); [Expo-SDK-58-Referenz](https://docs.expo.dev/versions/v58.0.0/). Die generierte Online-BLE-Referenz bezeichnet sich als 3.3.0; die installierten 3.5.1-Signaturen wurden vor Implementierung geprüft.

Node-Tests prüfen echtes Parsing, Treiberentscheidungen, Befehlspufferung/-warteschlange, Timeout-/Trennungsbehandlung, Sicherungsbestätigungsschutz, Base64-Benachrichtigungstransport und Web-Fallback. BLE-Peripheriemethoden werden an der externen Hardwaregrenze kontrolliert. Physische Adapter, Betriebssystem-Berechtigungsdialoge, Timing der Characteristic-Abonnements, iOS-/Android-Funkverhalten und native Binärkompatibilität mit SDK 58 wurden nicht auf Hardware getestet.


## WLAN-/Classic-Transport

`wifi.native.ts` verbindet sich über react-native-tcp-socket 6.4.3 und den gemeinsamen ELM-Kanal. Lokale IPv4-Adresse und TCP-Port stammen aus der Adapteranleitung. Kein Standardendpunkt, Proxy, keine HTTP-Brücke und kein Messwertgenerator. `wifi-core.ts` wird mit echten lokalen TCP-Sockets auf fragmentierte Antworten, Verbindungsabbrüche und Fristen getestet. Natives WLAN-Routing mit einem Adapter ohne Internet und gleichzeitig mobilen Daten benötigt weiterhin Gerätevalidierung. Die Implementierung übergibt bewusst nicht `interface: wifi`: Der installierte Upstream-Android-Code bindet sonst den Prozess global an dieses Netz, ohne entsprechendes Zurücksetzen.

`classic.android.ts` verwendet react-native-bluetooth-classic 1.73.0-rc.17, BLUETOOTH_CONNECT ab API 31+, gekoppelte Geräte, RFCOMM, ASCII und ein leeres Trennzeichen. So sieht der gemeinsame Kanal echte Prompt-Bytes über beliebige Lesefragmente hinweg; in JavaScript wird kein Prompt angehängt. Verbindungsaufbau hat eine Frist von 15 Sekunden; verspätete Verbindungen werden getrennt. Physischer SPP-Verbindungsabbruch weist ausstehende Lesevorgänge zurück. Quellcode und installierte Typen wurden anhand der [Dokumentation des Maintainers](https://kenjdavidson.com/react-native-bluetooth-classic/react-native/rn-bluetooth-device/) geprüft.

Breite ELM327-Kompatibilität ist das Ziel, keine Aussage universeller Hardwareunterstützung. Herstellerprotokolle, gesperrte Adapter, MFi-spezifische Protokolle und Nicht-CAN-Multi-ECU-Protokolle benötigen zusätzliche Implementierungen und Hardware-Fixtures. [Apple External Accessory](https://developer.apple.com/documentation/externalaccessory/) dokumentiert das separate MFi-Zubehörmodell.

## CAN-Rahmung und gespeicherter Geltungsbereich

`can.ts` validiert Standard-OBD-Antwortadressen und setzt ISO-TP-Single-/First-/Consecutive-Frames unabhängig je CAN-ID zusammen. Verschachtelung wird unterstützt; fehlende, doppelte, unvollständige oder falsch sequenzierte Frames schlagen fehl. Die deklarierte Nutzdatenlänge entfernt Padding; DTC-Parsing erfordert eine ausdrückliche CAN-Anzahl und lehnt leere gezählte Codes ab. Automatische Flusssteuerung bleibt beim Adapter; keine handgefertigten Buspakete werden eingespeist.

Snapshots behalten optional `ecu: { protocol: 6|7|8|9, responseId }`. Bestehende Snapshots bleiben gültig. Oberfläche, JSON-Sicherung, Verkaufsbericht und KI-Kontext aus der Whitelist erhalten diesen Geltungsbereich; eine Prüfung einer einzelnen ECU wird niemals als Prüfung aller Steuergeräte bezeichnet. Unbekannte Felder werden an beiden KI-Grenzen entfernt. ECU-Wechsel entzieht vor jedem Konfigurationsbefehl die letzte Löschfreigabe. Fehlgeschlagene physische Konfiguration macht die Initialisierung ungültig; vor weiterer Arbeit neu verbinden. CAN-Löschen wird physisch adressiert und erfordert eine gültige 44-Antwort exakt von der ausgewählten ECU; ein unsicheres Ergebnis darf nicht einfach mit dem alten Snapshot erneut versucht werden.

Protokollquelle: ELM327DSK S. 17 (ATDPN/D0), 41–45 (Header/ISO-TP), 47 (ATCRA). Die [python-OBD-CAN-Implementierung](https://github.com/brendan-w/python-OBD/blob/master/obd/protocols/protocol_can.py) dokumentiert ebenfalls die Platzierung der CAN-DTC-Anzahl. Kein vorgelagerter Anwendungscode wurde kopiert. Tests decken 11-/29-Bit-Adressierung, Verschachtelung und Sequenz-/Längenfehler, Steuergeräteauswahl, fehlgeschlagene Konfiguration, Antworten falscher Steuergeräte, Weitergabe des Geltungsbereichs und Löschschutz ab. Physische CAN-Adapter und ECU-Verhalten bleiben ungeprüft.

## Lokales VIN-Auslesen

`readVin(vehicleId)` ist erst nach CAN-Steuergeräteauswahl verfügbar. Es sendet 0902 physisch adressiert an dieses Steuergerät und verwendet dieselben Rahmen-/Identitätsprüfungen. Der Decoder verlangt 49 02 01 plus genau 17 gültige ASCII-VIN-Zeichen in Großbuchstaben; Platzhalter aus lauter Nullen schlagen fehl. Das Ergebnis wird vor einer atomaren Garagenaktualisierung angezeigt und bestätigt. Ein veralteter vorhandener VIN-Wert verhindert das Ersetzen. Optionale lokale Quellenbelege werden gegen die gespeicherte VIN validiert und bei manueller VIN-Änderung entfernt. Keine Internetdekodierung, Herstellerdaten, Prüfsummengarantie oder Aussage zur Fahrzeugechtheit ist damit verbunden. VIN bleibt von KI und Verkaufsberichten ausgeschlossen. Hardware-VIN-Abfragen wurden nicht durchgeführt.

## Sitzung und Live-Messwerte

Der Sitzungsstart über `startDiagnostics()` umfasst Initialisierung und einen vollständigen ECU-Scan. Eine Adapterbestätigung allein genügt nicht; ohne Fahrzeugantwort wird die Verbindung geschlossen. Mehrere CAN-Adressen erfordern eine Steuergeräteauswahl.

Die Methode `readLiveParameters()` aktualisiert nur unterstützte Messwerte und Spannung. Sie verwendet die PID-Liste des letzten vollständigen Scans für das Fahrzeug und die gewählte ECU. Fehlercodes werden nicht erneut abgefragt und der Bericht wird nicht verändert. Live-Messung, ECU-Wechsel, erneute Initialisierung und Löschversuch machen die Löschberechtigung auf Basis des früheren Berichts ungültig.

Die Transporte bieten `onDisconnected()` auch zwischen Befehlen. Vor dem ersten Befehl toleriert BLE ASCII-Startdaten bis zu 8192 Zeichen; Überschreitung oder ungültige Bytes schließen die Verbindung. Nach dem ersten Befehl gilt weiterhin die strenge Zuordnung von Antwort und Anfrage.


## Erweiterte OBD-Diagnose

Die Option `readSnapshot(vehicleId, {extended: true})` ergänzt eine validierte Erweiterung der Version 1 ohne Änderung von Garagenschema 3. Der Katalog enthält 54 skalare PIDs; andere gemeldete PIDs bleiben als ECU-Fähigkeiten sichtbar, ohne erfundenen Decoder. Modus 02 besitzt unabhängige Unterstützungsmasken und Rahmennummer 0. Der auslösende Code wird nach der Erfassung erneut geprüft; eine Änderung bricht den Scan ab. Die ECU kann einen Rahmen mit demselben Code überschreiben; eine atomare Erfassung ist daher nicht garantiert. Abrufzeit ist nicht Fehlerzeitpunkt.

Die Konfiguration PID 4F/50 verändert die Skalierung von MAP, MAF und Soll-Lambda. Sie wird beim erweiterten Scan oder der ersten davon abhängigen Live-Data-Messung abgefragt und innerhalb des ECU-Bereichs zwischengespeichert. Basisscans benötigen sie nicht. Eine fehlende Antwort auf gemeldete Konfiguration lässt abhängige Werte unbekannt. Das optionale zweite Kraftstoffkorrekturbyte wird akzeptiert; angezeigt wird nur die benannte primäre Bank. O2-Sensoren haben neutrale Ordnungsnummern, da die Bankanordnung ohne Ortsinterpretation nicht angenommen werden darf.

Der Import prüft physikalische Grenzen, eindeutige unterstützte PIDs, durch PID 01 angekündigte Bereitschaft, Rahmen 0 und Übereinstimmung mit wiederholten Basisfeldern. Vor dem Löschen exportiertes JSON wird anhand des gesamten Inhalts statt nur der Berichts-ID verglichen. CSV erhält negative Zahlen und neutralisiert Formeln in Texten. HTML maskiert Textdaten und lässt VIN, Kennzeichen und Routen weg. Der automatische KI-Kontext behält die bisherigen vier Felder.

Der Basisscan liest Drehzahl, Kühlmittel, Last, Adapterspannung und verfügbare Fehlerstatus. Ein separater erweiterter Scan fragt unterstützte Katalogeinträge, Bereitschaftsmonitore mit PID 01 und Freeze Frame 0 ab. Dies bestätigt keinen Zugriff auf alle Steuergeräte oder Herstellerdiagnosen. Fehlende Daten bleiben unbekannt.

Live Data unterstützt bis zu 8 gemeldete PIDs. Die Pause von 2/5/10 Sekunden beginnt nach Abschluss des vorherigen Zyklus; die tatsächliche Frequenz hängt vom Adapter ab. Das Diagramm hält die letzten 300 Zyklen im Sitzungsspeicher. Fehlende Messungen und Wiederaufnahmen erzeugen getrennte Abschnitte. CSV vor dem Verlassen des Bildschirms oder einem Fahrzeugwechsel exportieren; Sitzungen werden nicht automatisch in der Garage gespeichert.

Der vollständige Bericht behält während Live Data seinen Zeitstempel und seine Codes. Er lässt sich im Verlauf speichern, als JSON/CSV herunterladen oder in der nativen App als PDF und im Browser als HTML exportieren. Der Verlauf bietet Suche und Seiten mit 20 Einträgen. Vergleiche erfordern dasselbe Fahrzeug sowie ausdrücklich übereinstimmende CAN-ECU-Adresse und Protokoll; ältere Berichte ohne Bereich bleiben lesbar und exportierbar. Nur gemeinsame DTC-Status werden verglichen. Ein nicht erneut gemeldeter Code bestätigt keine Reparatur.

Zum Löschen werden der exakte aktuelle Bericht, eine gespeicherte Kopie, die Bestätigung ihrer Aufbewahrung und eine separate Befehlsbestätigung benötigt. PDF/CSV ersetzt keine vollständige JSON- oder Verlaufssicherung. Nach Live Data ist ein neuer vollständiger Scan erforderlich. Trennen kann einen bereits gesendeten Löschbefehl nicht zurücknehmen. Ein abgebrochener Scan ersetzt den vorherigen abgeschlossenen Bericht nicht.

[Umfang und Prüfung](../../../docs/verification/2026-11-27-advanced-diagnostics.de.md)


[Anleitung für Sitzungsberichte](../../LIVE-DATA-REPORTS.de.md)


[Anleitung zur automatischen Verbindung](../../ADAPTER-CONNECTION.de.md)
