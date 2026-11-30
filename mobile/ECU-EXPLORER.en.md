[Polski](ECU-EXPLORER.md) | [English](ECU-EXPLORER.en.md) | [Deutsch](ECU-EXPLORER.de.md)

# ECU controllers after scanning

## Usage

Open the ECU controllers section in diagnostics; in the cockpit use the ECU controllers and their operation button. Each card represents a CAN address that responded to standard OBD2 discovery or a saved report. Selecting a card opens its explanation, diagram and scoped report. Browsing sends no queries and does not change the Live Data source.

Scan discovered ECUs reads every currently discovered controller sequentially: supported measurements, codes, emissions readiness, freeze frame and identification where available. It does not read VIN or clear codes. A separate read action queries the chosen ECU again. Saving completed reports adds them together to history without deleting earlier entries. Failed reconnections preserve completed results; cancellation never publishes an incomplete controller report.

## Names and explanations

Names come from Service 09 0A responses when identification was requested and supported. Acronyms ECM, PCM, TCM, ABS, SRS, BCM and BMS select general role explanations. Unknown acronyms retain the literal reported name and a generic ECU explanation. Addresses 7E8 and 7E9 never automatically identify the engine or transmission. Explanations do not confirm equipment or a diagnosis.

## Animation and data

The diagram shows sensors, ECU processing and actuators. This is an educational illustration without telemetry or component testing. Users can pause it; system reduced motion, focus loss and backgrounding stop animation. History and imports are labeled. No codes in the statuses read does not establish whole-vehicle health. Saved data retains the existing garage format.

## Coverage

Standard OBD2 cannot guarantee discovery of every ECU in a vehicle. ABS, SRS, body modules and other manufacturer functions require verified coverage for that vehicle and an appropriate adapter. Older protocols without addressed CAN continue to use the diagnostic report. A missing card does not prove a missing module. No universal probing of unknown addresses or undocumented manufacturer support was added.

[Standard versus enhanced OBD coverage — OBDLink](https://support.obdlink.com/support/solutions/articles/43000713278) · [CAN response handling — ELM Electronics](https://www.elmelectronics.com/wp-content/uploads/2016/07/ELM327DSH.pdf)
