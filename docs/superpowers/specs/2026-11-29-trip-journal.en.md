[Polski](2026-11-29-trip-journal.md) | [English](2026-11-29-trip-journal.en.md) | [Deutsch](2026-11-29-trip-journal.de.md)

# Trip journal

## Goal

Extend existing Trips with filtering, a monthly summary and export of the visible selection.

## Design

Local TripRecord data needs no migration. One model selects vehicle, month or all history, source and name. View and exports use identical rows, without coordinates.

## Constraints

No new dependencies, demonstration routes, data transmission or Eco score. Cost is the saved fuel estimate, not an accounting expense. GPS without a valid segment has unknown distance; measured zero remains zero. GPS duration includes pauses. PL/EN/DE documentation; work and push only on main.

## Review focus

Switching cars isolates history; month boundaries use local trip start; zero cost differs from missing cost; export includes results beyond the first page; names cannot execute HTML or CSV formulas.
