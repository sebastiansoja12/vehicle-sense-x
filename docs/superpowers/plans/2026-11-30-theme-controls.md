[Polski](2026-11-30-theme-controls.md) | [English](2026-11-30-theme-controls.en.md) | [Deutsch](2026-11-30-theme-controls.de.md)

# Kontrolki motywów i wykresów

Cel: ujednolicić zaznaczenia i wyrównanie kontrolek w wykresach paliwa, kontroli oleju, historii kosztów, dzienniku tras i Live Data. Wykorzystujemy istniejące style przycisków i palety; bez nowych komponentów ani zmian danych.

Plan:

1. Sprawdzić natywny i przeglądarkowy stan zaznaczenia w testach zakresu wykresu oraz filtrów tras i kosztów.
2. Zastosować wspólne kolory przycisku aktywnego i jego tekstu. Umożliwić etykietom zawijanie i wyrównać szerokości oraz wysokości przycisków.
3. Przeprowadzić testy, TypeScript, lint, kontrolę dokumentacji i eksporty web/iOS/Android z odizolowanego zestawu zmian. Sprawdzić mały podgląd bez modyfikowania danych garażu i opublikować na main.

Ograniczenie: podgląd przeglądarkowy nie zastępuje testów na fizycznym telefonie. Dane wykresów i działanie filtrów pozostają bez zmian.
