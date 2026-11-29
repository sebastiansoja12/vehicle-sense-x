[Polski](DRIVING-QUALITY.md) | [English](DRIVING-QUALITY.en.md) | [Deutsch](DRIVING-QUALITY.de.md)

# Driving analysis data quality

In Driving style, a whole-history GPS summary for the selected vehicle appears above individual trips. Manual entries are counted as excluded because they provide no speed measurement. Switching vehicles changes the summary scope.

Distance uses only valid continuous segments after the existing GPS filtering. A rejected point, explicit pause or measurement gap longer than 30 seconds separates segments. A single valid point provides no distance; a pair of valid stationary points provides a measured zero. The number of trips without distance measurement is shown.

“Czas poprawnego śladu” is the sum of time between consecutive accepted points in the same segments divided by the sum of full saved trip durations. Full duration includes pauses. “Czas z pomiarem prędkości” includes only pairs with both measured speeds between 1 and 10 seconds apart. These same pairs qualify for the existing acceleration and braking heuristic. Percentages and minutes are shown; gaps are never reconstructed.

The summary average speed divides total valid-segment distance by total segment time. It is neither an average of trip averages nor an average including pauses. Averages in individual trip details still cover each trip’s full duration and retain their explicit label.

Events use existing GPS thresholds: acceleration at least 2.5 m/s² and braking at most −3 m/s². Consecutive samples of one event count as one episode. No qualifying pairs means “—”; a measured zero event count remains zero. Trips with measured events and qualifying-pair duration disclose evidence coverage. Few events with little coverage do not demonstrate smooth driving. No arbitrary Eco score or safety rating is assigned.

Data remains on the device. No permissions or automatic background tracking are added; the recorder runs while the app is open. Thresholds need verification on real phones and roads. This source change follows 0.6.1/build 9 and is absent from existing packages of that release.
