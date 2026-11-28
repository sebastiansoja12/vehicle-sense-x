[Polski](2026-11-28-automatic-adapter.md) | [English](2026-11-28-automatic-adapter.en.md) | [Deutsch](2026-11-28-automatic-adapter.de.md)

# Automatische Verbindung — Prüfung

Der normale Bildschirm zeigt keine Felder für Kennungen, UUIDs, IP-Adresse oder Port. Eine Namensauswahl öffnet den passenden BLE- oder Classic-Transport; Wi-Fi prüft automatisch das gespeicherte oder Standardprofil. Manuelle Konfiguration bleibt in erweiterten Einstellungen.

Alle 500 Tests im lokalen Arbeitsbereich und 39 Verbindungstests bestanden nach Reviewkorrekturen. Die Änderung ergänzt 24 Tests: neun Erkennungs-, sieben Bildschirmablauf- und acht Reviewregressionstests. Die lokale Gesamtzahl umfasst parallele, nicht eingecheckte Änderungen anderer Module. Typen und Lint bestehen; web- und iOS/Android-Hermes-Exporte wurden erzeugt.

Das Review fand fünf Probleme: MAC-Adressen als Namen, verspätete Suchaufrufe nach Abbruch, wiederbelebte Verbindungen nach Fokuswechsel während Aufräumarbeiten, falsch zu Classic geleitete gekoppelte BLE-Geräte und verlorene gespeicherte Wi-Fi-Profile vor Ende des Speicherladens. Acht RED-Tests reproduzierten sie und bestanden nach Korrektur GREEN.

Der TCP-Test nutzt einen echten lokalen Socket und ATI. Physische Adapter, Kopplung, Berechtigungen und Netzwerkauswahl am Telefon wurden nicht geprüft. Kein vollständiger Netzwerkscan, automatischer WLAN-Beitritt oder allgemeines iOS-SPP wurde ergänzt. Bestehende dd64fcd-Pakete enthalten diese spätere Quelländerung nicht und benötigen einen neuen Build.

[Anleitung](../../mobile/ADAPTER-CONNECTION.de.md)
