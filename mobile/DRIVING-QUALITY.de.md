[Polski](DRIVING-QUALITY.md) | [English](DRIVING-QUALITY.en.md) | [Deutsch](DRIVING-QUALITY.de.md)

# Datenqualität der Fahranalyse

Unter Fahrstil erscheint über den einzelnen Fahrten eine GPS-Übersicht des gesamten Verlaufs des ausgewählten Fahrzeugs. Manuelle Einträge werden als ausgeschlossen gezählt, da sie keine Geschwindigkeitsmessung liefern. Ein Fahrzeugwechsel ändert den Umfang der Übersicht.

Die Strecke verwendet ausschließlich gültige zusammenhängende Abschnitte nach der vorhandenen GPS-Filterung. Ein verworfener Punkt, eine ausdrückliche Pause oder eine Messlücke von mehr als 30 Sekunden trennt Abschnitte. Ein einzelner gültiger Punkt liefert keine Strecke; zwei gültige Punkte im Stillstand ergeben eine gemessene Null. Die Anzahl der Fahrten ohne Streckenmessung wird angezeigt.

„Czas poprawnego śladu“ ist die summierte Zeit zwischen aufeinanderfolgenden akzeptierten Punkten derselben Abschnitte geteilt durch die Summe vollständiger gespeicherter Fahrtdauern. Die vollständige Dauer umfasst Pausen. „Czas z pomiarem prędkości“ berücksichtigt nur Paare mit beiden gemessenen Geschwindigkeiten im Abstand von 1 bis 10 Sekunden. Dieselben Paare qualifizieren sich für die vorhandene Beschleunigungs- und Bremsheuristik. Prozentwerte und Minuten werden angezeigt; Lücken werden nicht rekonstruiert.

Die Durchschnittsgeschwindigkeit der Übersicht ergibt sich aus der gesamten gültigen Abschnittsstrecke geteilt durch die gesamte Abschnittszeit. Sie ist weder der Mittelwert von Fahrtdurchschnitten noch ein Durchschnitt einschließlich Pausen. Durchschnittswerte einzelner Fahrtdetails umfassen weiterhin die vollständige Fahrtdauer und behalten ihre eindeutige Beschriftung.

Ereignisse verwenden vorhandene GPS-Schwellen: Beschleunigung mindestens 2,5 m/s² und Bremsung höchstens −3 m/s². Aufeinanderfolgende Messwerte eines Ereignisses zählen als eine Episode. Ohne geeignete Paare erscheint „—“; gemessene Nullereignisse bleiben Null. Fahrten mit Ereignismessung und Dauer geeigneter Paare zeigen die Datenabdeckung. Wenige Ereignisse bei geringer Abdeckung belegen keinen gleichmäßigen Fahrstil. Es gibt keine willkürlichen Eco-Punkte oder Sicherheitsbewertung.

Die Daten bleiben auf dem Gerät. Keine neuen Berechtigungen oder automatische Hintergrundverfolgung; die Aufzeichnung läuft bei geöffneter App. Die Schwellen müssen auf echten Telefonen und Straßen geprüft werden. Diese Quellcodeänderung folgt auf 0.6.1/Build 9 und fehlt in bestehenden Paketen dieser Version.
