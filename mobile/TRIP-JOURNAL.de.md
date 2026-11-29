[Polski](TRIP-JOURNAL.md) | [English](TRIP-JOURNAL.en.md) | [Deutsch](TRIP-JOURNAL.de.md)

# Fahrtenbuch

Unter Fahrten einen Monat mit den Schaltflächen oder den gesamten Verlauf auswählen, danach GPS / manuelle Quelle und optional einen Teil des Namens. Filter werden kombiniert und umfassen nur das ausgewählte Fahrzeug. Ein Fahrzeugwechsel setzt die Filter zurück. Maßgeblich ist das lokale Startdatum; eine Fahrt mit Ende im nächsten Monat gehört zum Startmonat. Eine geänderte Telefonzeitzone kann die Zuordnung an Monatsgrenzen ändern.

Die Liste zeigt zunächst die neuesten 30 Fahrten. Die Schaltfläche für weitere Fahrten zeigt jeweils weitere 30. Summen und Exporte umfassen die gesamte Auswahl einschließlich noch nicht angezeigter Zeilen. Filter ändern oder löschen keine Datensätze.

Die Strecke summiert manuelle Einträge und gültige GPS-Abschnitte. Ohne nutzbaren Abschnitt fehlt die Messung; dies bedeutet nicht Null. Eine gültige Messung im Stillstand hat eine Strecke von Null. Bei unvollständigen Daten wird die Anzahl der Fahrten ohne Messung angegeben. Pausen, verworfene Punkte und schlechter Empfang können die GPS-Strecke unterschätzen. Die GPS-Dauer umfasst das gesamte gespeicherte Intervall einschließlich Pausen; die manuelle Dauer ist eine Benutzerangabe.

Kosten sind die beim Hinzufügen gespeicherte Kraftstoffschätzung und keine tatsächlichen Ausgaben. Nur bekannte Kosten werden summiert; ihr Anteil an allen ausgewählten Fahrten wird angegeben. Bekannte Nullkosten unterscheiden sich von fehlenden Angaben. Änderungen an Tankdaten berechnen bestehende Schätzungen nicht neu. Eine nicht unterstützte Summe zeigt einen lokalen Fehler; Filter und Aufzeichnung bleiben verfügbar.

„Eksportuj wybór CSV“ speichert ISO-Startzeit in UTC, Name, Quelle, km, Minuten und geschätzte PLN. Leere Strecken- oder Kostenfelder bedeuten fehlende Angaben. Die Datei verwendet UTF-8 mit BOM und Semikolons; Namen sind gegen Tabellenformeln geschützt. „Raport wyboru PDF / HTML“ erstellt PDF in der nativen App und eine HTML-Datei im Browser. Der Bericht enthält Filter, Zeitzone des Zeitraums, Summen und alle ausgewählten Zeilen. Der Benutzer startet die Freigabe; Daten werden nicht automatisch versendet.

CSV- und PDF/HTML-Übersichten enthalten weder Koordinaten noch VIN oder Kennzeichen. Fahrzeugname und Fahrtbezeichnungen können dennoch private Informationen enthalten. Einzelne Fahrtdetails behalten getrennte GPX- und vollständige JSON-Exporte mit präzisen Standortdaten. Der Bericht ist kein steuerliches Fahrtenbuch.

Diese Änderung liegt im Quellcode nach Version 0.6.1/Build 9; die bestehenden Pakete dieser Version enthalten das neue Fahrtenbuch nicht. Die PDF-Freigabe wurde nicht auf einem physischen Telefon getestet.
