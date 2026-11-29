[Polski](2026-11-29-photo-callbacks.md) | [English](2026-11-29-photo-callbacks.en.md) | [Deutsch](2026-11-29-photo-callbacks.de.md)

# Photo callback fix

## Result

The original browser photo-proportion test already passes on base 42be4be. Three additional RED cases were reproduced: late previous-photo dimensions, old load/error events and a callback after retry. The fix binds events to the active image attempt and rejects responses after changing photo, zoom, frame size, retrying or closing.

## Verification

All 12 viewer tests pass, including the strengthened stale-error regression after returning to the previous photo. Independent review approved the fix. Typecheck and lint passed. Isolated main base 42be4be with only this fix: 466 tests, 466 passed, 0 failures and 0 skipped.

## Other ongoing work

The full uncommitted-directory run had 651 tests, 636 passed, 15 failed, 0 skipped. All failures concern the parallel server/engine-knowledge.test.mjs development, outside this fix. Test names from that run are below; those unfinished changes are not claimed to pass.

```text
renault-k9k-egr matches Renault Megane 2008 K9K with evidence-aware checks
renault-k9k-egr matches Renault Clio 2010 K9K 766 with evidence-aware checks
psa-dv6-turbo matches Peugeot 307 2007 DV6TED4 with evidence-aware checks
psa-dv6-turbo matches Citroën C4 2008 DV6ATED4 with evidence-aware checks
psa-dv6-turbo matches Citroen Berlingo 2009 DV6 with evidence-aware checks
vw-cbea-cjaa-egr matches VW Jetta Wagon 2009 CBEA with evidence-aware checks
vw-cbea-cjaa-egr matches Volkswagen Golf 2010 CJAA with evidence-aware checks
vw-cbea-cjaa-egr matches VW Jetta SportWagen 2014 CJAA with evidence-aware checks
vw-cbea-cjaa-egr matches VW Beetle Convertible 2013 CJAA with evidence-aware checks
bmw-n55-ventilation matches BMW 335i 2013 N55 with evidence-aware checks
bmw-n55-ventilation matches BMW 535i 2015 N55B30M0 with evidence-aware checks
K9K inhibition statuses are control states rather than DTCs or a failed EGR diagnosis
CBEA/CJAA inspection uses the exact EGR-filter connection and a soot-free result exits the bulletin path
DV6 separates oil-feed restriction, oil-return limitations and other boost causes without trial turbo replacement
N55 ventilation requires a tool-correct pressure result and distinguishes overpressure from excessive vacuum
```

## Limits

No physical-phone or device-browser check was performed. Existing 0.6.1/build 9 packages do not contain this fix. Photo persistence, networking, signing and permissions were not changed.
