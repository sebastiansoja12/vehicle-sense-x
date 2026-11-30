[Polski](ECU-EXPLORER.md) | [English](ECU-EXPLORER.en.md) | [Deutsch](ECU-EXPLORER.de.md)

# ECU-Steuergeräte nach dem Scan

## Verwendung

Öffnen Sie den Bereich ECU-Steuergeräte in der Diagnose; im Cockpit verwenden Sie die Schaltfläche für Steuergeräte und deren Funktion. Jede Karte steht für eine CAN-Adresse, die auf die Standard-OBD2-Erkennung geantwortet hat, oder einen gespeicherten Bericht. Eine Karte öffnet Erklärung, Diagramm und Bericht dieses Moduls. Das Betrachten sendet keine Abfragen und ändert die Live-Data-Quelle nicht.

Erkannte Steuergeräte scannen liest alle aktuell erkannten Module nacheinander: unterstützte Messwerte, Codes, Emissionsbereitschaft, Freeze Frame und Identifikation, soweit verfügbar. VIN wird nicht gelesen und Codes werden nicht gelöscht. Eine separate Aktion liest das gewählte ECU erneut. Abgeschlossene Berichte werden gemeinsam zur Historie hinzugefügt, ohne frühere Einträge zu löschen. Fehlgeschlagene Neuverbindungen erhalten fertige Ergebnisse; ein Abbruch veröffentlicht keinen unvollständigen Steuergerätebericht.

## Namen und Erklärungen

Namen stammen aus Antworten auf Dienst 09 0A, wenn die Identifikation angefordert und unterstützt wurde. Die Kürzel ECM, PCM, TCM, ABS, SRS, BCM und BMS wählen allgemeine Rollenerklärungen. Unbekannte Kürzel behalten den wörtlichen Namen und eine allgemeine ECU-Erklärung. Adressen 7E8 und 7E9 identifizieren niemals automatisch Motor oder Getriebe. Erklärungen bestätigen weder Ausstattung noch Diagnose.

## Animation und Daten

Das Diagramm zeigt Sensoren, ECU-Verarbeitung und Stellglieder. Es ist eine Lernillustration ohne Telemetrie oder Bauteilprüfung. Benutzer können pausieren; systemweit reduzierte Bewegung, Fokusverlust und Hintergrundbetrieb stoppen die Animation. Historie und Importe sind gekennzeichnet. Keine Codes in gelesenen Statusarten beweisen keinen fehlerfreien Gesamtzustand. Gespeicherte Daten behalten das bestehende Garagenformat.

## Abdeckung

Standard-OBD2 garantiert nicht die Erkennung aller Fahrzeugsteuergeräte. ABS, SRS, Karosseriemodule und weitere Herstellerfunktionen benötigen bestätigte Abdeckung des Fahrzeugs und einen geeigneten Adapter. Ältere Protokolle ohne adressiertes CAN verwenden weiterhin den Diagnosebericht. Eine fehlende Karte beweist kein fehlendes Modul. Universelles Abfragen unbekannter Adressen oder undokumentierte Herstellerunterstützung wurde nicht hinzugefügt.

[Standard- und erweiterte OBD-Abdeckung — OBDLink](https://support.obdlink.com/support/solutions/articles/43000713278) · [CAN-Antwortverarbeitung — ELM Electronics](https://www.elmelectronics.com/wp-content/uploads/2016/07/ELM327DSH.pdf)
