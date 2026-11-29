[Polski](TRIP-JOURNAL.md) | [English](TRIP-JOURNAL.en.md) | [Deutsch](TRIP-JOURNAL.de.md)

# Trip journal

In Trips, select a month with the buttons or all history, then GPS / manual source and optionally part of a name. Filters intersect and include only the selected vehicle. Switching vehicles resets filters. Month membership uses the local start date; a trip ending in the next month belongs to its starting month. Changing the phone time zone can change membership near a month boundary.

The list initially shows 30 trips, newest first. The next-trips button reveals another 30. Totals and exports include the entire selection, including rows not yet displayed. Filtering never changes or deletes records.

Distance sums manual entries and valid GPS segments. No usable segment means missing measurement, not zero; a valid stationary measurement has zero distance. Partial data includes a count of trips without measurement. Pauses, rejected points and poor signal can underestimate GPS distance. GPS duration covers the entire saved interval, including pauses; manual duration is declared by the user.

Cost is the fuel estimate saved when adding the trip, not an actual expense. Only known costs are summed, with their coverage relative to all selected trips. A known zero differs from missing data. Fuel history changes do not recalculate existing trip estimates. An unsupported total displays a local error; filters and the recorder remain available.

“Eksportuj wybór CSV” saves the ISO start in UTC, name, source, km, minutes and estimated PLN. Blank distance or cost fields mean missing data. The file uses UTF-8 with BOM and semicolons; names are protected against spreadsheet formulas. “Raport wyboru PDF / HTML” creates PDF in the native app and an HTML file in the browser. The report includes filters, period time zone, totals and all selected rows. Sharing is initiated by the user; data is never sent automatically.

CSV and PDF/HTML summaries contain no coordinates, VIN or plate. The vehicle name and trip labels can still reveal private information. Individual trip details retain separate GPX and full JSON exports with precise location. The report is not a tax log.

This change is in source after release 0.6.1/build 9; existing packages of that release do not contain the new journal. PDF sharing has not been tested on a physical phone.
