[Polski](2026-11-29-driving-quality.md) | [English](2026-11-29-driving-quality.en.md) | [Deutsch](2026-11-29-driving-quality.de.md)

# Driving data quality verification

## Source scope

Base 2d028d9 plus only the 14 files of this change: 456 tests, 456 passed, 0 failures and 0 skipped. Typecheck and lint passed. Web export and Android/iOS Hermes bundles passed from the same isolated source set; these are not new signed store packages.

## Tests and review

The 10 new model/component tests and 16 journal tests also passed independently with the reviewer. Vehicle isolation, manual exclusion, missing/zero, weighted average, gaps, rejected points, incomplete speeds and 1–10 s interval boundaries were checked. Review verdict: approved.

## Parallel working directory

Full current-directory run: 626 tests, 625 passed, 1 failure, 0 skipped. The failure is the separately edited test `browser image-load events provide the same photo proportions as native load events` in mobile/tests/vehicle-photo-viewer.test.mjs. It is outside this change and absent from the verified source scope. Three earlier photo/workshop-progress failures passed rechecking. No claim is made that the entire uncommitted directory passes.

## Limits

No physical-phone test or road calibration of thresholds. The model shows available measurement coverage rather than a safety or vehicle-health rating. Existing 0.6.1/build 9 packages do not contain this change.

[Guide](../../mobile/DRIVING-QUALITY.en.md) · [Plan](../superpowers/plans/2026-11-29-driving-quality.en.md)
