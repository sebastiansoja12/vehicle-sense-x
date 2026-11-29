[Polski](2026-11-29-driving-quality.md) | [English](2026-11-29-driving-quality.en.md) | [Deutsch](2026-11-29-driving-quality.de.md)

# Driving analysis data quality

## Goal

Show how much GPS travel was actually measured before the user interprets event counts.

## Scope

Whole-history GPS summary for the selected vehicle above existing details. Exclude manual entries. Sum stored elapsed time, valid continuous-segment time and time between measured-speed pairs 1–10 s apart. Average is valid-segment distance divided by its time without pauses, never a mean of trip averages. Missing segments differ from stationary measurements. Events retain existing thresholds and require measured speed pairs. No Eco Score, new permissions, transmission or schema changes.

## Cases

Another vehicle, no GPS, single point, stationary trace, gap and rejected point, missing speeds, intervals 0.5 / 1 / 10 / 11 s, weighted average and input immutability. Invalid records produce a local message.
