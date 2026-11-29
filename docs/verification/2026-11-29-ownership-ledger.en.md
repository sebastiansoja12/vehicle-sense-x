[Polski](2026-11-29-ownership-ledger.md) | [English](2026-11-29-ownership-ledger.en.md) | [Deutsch](2026-11-29-ownership-ledger.de.md)

# Ownership cost history verification

482 tests, 482 passed, 0 failures and 0 skipped on isolated main base 3d0af7b plus only the cost ledger. Typecheck and lint passed. Web export and Android/iOS Hermes bundles passed from the same source.

16 model, report, component and real-screen tests. Categories, integer cents, zero/empty data, future dates, ordering, export privacy, HTML/CSV, all pages, correct edit source, errors and sharing lock. Review found lock loss on month change; reproduced RED and fixed to GREEN. Independent post-fix review approved the scope.

Other uncommitted modules were kept outside this scope. Earlier failures in their tests are documented in the photo-fix report. Physical-phone PDF was not checked. Existing 0.6.1/build 9 packages do not contain this module.

[Guide](../../mobile/OWNERSHIP-LEDGER.en.md) · [Photo report](2026-11-29-photo-callbacks.en.md)
