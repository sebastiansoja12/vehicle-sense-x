[Polski](2026-11-30-app-themes-ui.md) | [English](2026-11-30-app-themes-ui.en.md) | [Deutsch](2026-11-30-app-themes-ui.de.md)

# App-Designs und Ausrichtung der Oberfläche

Ziel: die Designs Hell, Dunkel und Sport ergänzen und Schaltflächen sowie Texte auf den übrigen Seiten ausrichten. Der Nutzer hat die selbstständige Umsetzung und Veröffentlichung auf main beauftragt.

Entscheidung: gemeinsame Farbpaletten und reaktive Einstellungen mit useSyncExternalStore. Doppelte Seiten würden die Wartung erhöhen; ein erneutes Einhängen der Anwendung könnte Formular- oder Aufzeichnungszustand verlieren. Seiten lesen aktuelle Farben und davon abhängige lokale Stile. Dunkle Instrumententafeln behalten ihren eigenen lesbaren Kontrast.

Umsetzungsplan:

1. Speicherung, Wiederherstellung, Speicherfehler, gleichzeitige Änderungen und Textkontrast testen.
2. Drei Paletten, einen gemeinsamen Zustand und die Auswahl in den Einstellungen ergänzen. Die Einstellung getrennt von Garagendaten speichern. Bei Schreibfehlern das aktive Design erhalten; nach Lesefehlern die weitere Nutzung ermöglichen.
3. Gemeinsame Seiten, Formulare, lokale Stile und Navigation auf die aktive Palette umstellen. Ein Designwechsel darf Zustandsanbieter nicht neu einhängen.
4. OBD-Verbindungsauswahl, Abstände der Diagnoseaktionen, Zubehörfilter und Aktionen, Zurücknavigation und Fotosteuerung ausrichten.
5. Tests, TypeScript, Lint, Dokumentationsprüfung und Web-/iOS-/Android-Exporte mit einem isolierten Änderungssatz ausführen. Kleine und große Ansichten sowie Speicherung und Wiederherstellung prüfen; eine Prüfung beauftragen und anschließend auf main pushen.

Nicht enthalten sind Änderungen an Garagendaten, OBD-Verbindungslogik oder Systemanzeigen für CarPlay/Android Auto. Browserprüfungen ersetzen keinen Test auf einem echten Telefon.
