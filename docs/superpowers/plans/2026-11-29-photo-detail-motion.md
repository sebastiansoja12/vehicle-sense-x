[Polski](2026-11-29-photo-detail-motion.md) | [English](2026-11-29-photo-detail-motion.en.md) | [Deutsch](2026-11-29-photo-detail-motion.de.md)

# Detale zdjęcia i przejścia sceny auta

Dodać przełącznik dopasowania i powiększenia 2× z przesuwaniem kadru w obu osiach. Po zmianie zdjęcia i ponowieniu ładowania wracać do całego kadru. Zachować autora, licencję, świadomy wybór i poprzedni zapis przy błędach.

Przejście schematu po zmianie nadwozia i koloru ma objąć całą scenę, zachować geometrię i fazę kół, zatrzymywać się przy ukryciu i pomijać ruch przy ograniczeniu animacji.

Testy przed implementacją: powiększenie dopiero po wczytaniu, rozmiary obrazu, reset przy zmianie i ponowieniu oraz cleanup animacji. Następnie pełne testy, TypeScript, lint, dokumentacja, eksporty web/iOS/Android i kontrola UI 320 px/desktop. Samodzielne wykonanie oraz push na main zgodnie z poleceniem.

Weryfikacja: 463 testy bez błędów, TypeScript, lint, dokumentacja oraz eksporty JavaScript web/iOS/Android. UI sprawdzono przy 320 px i na desktopie: rzeczywiste proporcje BMW G20, wyśrodkowanie, przesuwanie detali, granice kadru i powrót do całego zdjęcia. Sprawdzono również zmianę sylwetki i koloru podczas podglądu oraz zatrzymanie animacji. Web korzysta z odczytu rozmiaru obrazu, jeśli zdarzenie ładowania nie zawiera wymiarów. Uwagi przeglądu dotyczące centrowania i gestów web usunięto. Zachowano równoległe zmiany dziennika tras i statystyk GPS; pełne testy powtórzono po integracji. Fizycznego telefonu ani OBD nie testowano.
