[Polski](2026-11-29-ownership-ledger.md) | [English](2026-11-29-ownership-ledger.en.md) | [Deutsch](2026-11-29-ownership-ledger.de.md)

# Combined ownership cost history

## Goal

Combine saved fuel, service and other expenses into one monthly view with categories, editing and export.

## Design

Retain the current month selection and statistics on Fuel and expenses. A new component replaces the two separate lists and also exposes service costs. The model projects only the selected vehicle and month, orders date descending with ID ties, sums integer cents and offers seven category filters. The first page has 30 records; export covers the entire selection.

## Constraints

No new dependencies, schema, demonstration trips or automatic transmission. Trip fuel estimates, offers and reminders are excluded. Future-dated records remain consistent with existing totals and carry an explicit warning. Rows retain editing/deletion through RecordActions. CSV and PDF/HTML omit VIN, plate, notes, photographs, invoices and GPS; titles and mileage may remain private. No entries does not establish zero expenses.

## Review cases

Vehicle isolation; zero service cost; empty data versus a recorded zero amount; date ties; future dates; incomplete month input; CSV formulas and HTML in titles; export double taps; correct source-kind editing; export beyond the first page.
