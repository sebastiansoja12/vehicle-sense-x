[Polski](2026-11-28-cockpit-telemetry.md) | [English](2026-11-28-cockpit-telemetry.en.md) | [Deutsch](2026-11-28-cockpit-telemetry.de.md)

# Telemetria w kokpicie

Powiększony wybierany parametr, dodatkowe pomiary ECU, wykres i statystyki z rzeczywistych próbek sesji.

Użyć istniejącego katalogu PID, walidacji raportów Live i ograniczenia do 8 wybranych PID. Wybór nowego PID zatrzymuje Live przed zmianą konfiguracji.

Nie mieszać pojazdów, adapterów, ECU, pełnych raportów i Live. Zachować braki, zero, przerwy, chronologię oraz okno 60 próbek / 5 minut.

Najpierw testy danych, następnie komponent i podłączenie do istniejącego kontrolera. TypeScript, lint, testy całości, dokumentacja PL/EN/DE, świeży eksport i kontrola mobilnego UI.

Sprzęt OBD i fizyczny telefon wymagają osobnej weryfikacji.

`mobile/src/cockpit-telemetry.ts`, `mobile/src/CockpitTelemetry.tsx`, `mobile/src/DiagnosticCockpit.tsx`, `mobile/src/cockpit.ts`, `mobile/src/obd/DiagnosticsScreen.tsx`, `mobile/tests/cockpit-telemetry.test.mjs`.

Wynik: przygotowany commit przeszedł 399 testów, TypeScript, lint i kontrolę dokumentacji. Eksport JavaScript web/iOS/Android wykonano z wyczyszczeniem pamięci bundlera. Sprawdzono wybór prędkości, temperatury oleju i napięcia ECU oraz brak odczytu w UI przy 320/390 px i domyślnym widoku desktopowym. Równoległe niezapisane zmiany kontrolera i jego testów nie należą do tego commita.
