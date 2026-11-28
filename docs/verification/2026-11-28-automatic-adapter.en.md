[Polski](2026-11-28-automatic-adapter.md) | [English](2026-11-28-automatic-adapter.en.md) | [Deutsch](2026-11-28-automatic-adapter.de.md)

# Automatic connection — verification

The normal screen shows no identifier, UUID, IP address or port fields. Selecting a name opens the correct BLE or Classic transport; Wi-Fi automatically verifies the remembered or default profile. Manual configuration remains in advanced settings.

All 500 local workspace tests and 39 focused connection tests passed after review fixes. The change adds 24 tests: nine recognition tests, seven screen-flow tests and eight review regressions. The full local count includes parallel uncommitted changes in other modules. Types and lint pass; web and iOS/Android Hermes exports were produced.

Review found five issues: MAC addresses used as names, delayed discovery calls after cancellation, revived connections after focus changes during cleanup, bonded BLE devices wrongly routed to Classic, and loss of saved Wi-Fi profiles before storage hydration. Eight RED tests reproduced them and passed GREEN after fixes.

The TCP test uses a real local socket and ATI. Physical adapters, pairing, permissions and phone network selection have not been tested. No full network scan, automatic Wi-Fi joining or generic iOS SPP was added. Existing dd64fcd packages do not contain this later source change and need rebuilding.

[Guide](../../mobile/ADAPTER-CONNECTION.en.md)
