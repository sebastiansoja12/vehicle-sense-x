[Polski](ADAPTER-CONNECTION.md) | [English](ADAPTER-CONNECTION.en.md) | [Deutsch](ADAPTER-CONNECTION.de.md)

# Adapter connection without identifiers

## Bluetooth

Plug the adapter into OBD2 and switch on the ignition. Select Bluetooth in the app, search and tap the adapter name. The app selects the connection type of the discovered device and discovers its BLE profile. No device identifier or UUID is entered. On Android the list also includes paired Classic adapters; older adapters must first be paired in phone settings.

## Wi-Fi

Join the adapter Wi-Fi network in system settings and return to the app. Automatic connection checks the remembered local profile, then the documented default 192.168.0.10:35000. Only a service identifying as ELM327 through ATI is accepted. The identification probe closes before actual diagnostics; a full scan does not inherit the short probe timeout.

## Advanced settings and limits

Manual details are hidden by default and needed only for a nonstandard Wi-Fi endpoint or ambiguous BLE profile. No full network scan is performed, and an ordinary Bluetooth radio is not assumed to be an OBD adapter. A discovered name or ELM327 response does not establish vehicle compatibility: connection still requires an actual ECU response. Multiple controllers still require a deliberate scope choice. Generic Classic/SPP is not available on iOS.

Cancellation closes probing and prevents later connections after delayed module loading or responses. Profiles are remembered after diagnostics starts successfully. Simply opening the module starts no connection or background scan. The 0.6.1/build 9 packages from source 69bfb29 contain this screen. Physical adapters and phone permissions have not been tested.

[OBDLink default](https://www.obdlink.com/mxwf/troubleshooting-guide/)

[Verification results](../docs/verification/2026-11-28-automatic-adapter.en.md)

[Build report](../docs/verification/2026-11-29-adapter-native-builds.en.md)
