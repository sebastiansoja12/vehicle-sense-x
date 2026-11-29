[Polski](DRIVING-QUALITY.md) | [English](DRIVING-QUALITY.en.md) | [Deutsch](DRIVING-QUALITY.de.md)

# Jakość danych jazdy

W widoku Styl jazdy nad szczegółami tras znajduje się podsumowanie całej zapisanej historii GPS wybranego samochodu. Wpisy ręczne są zliczane jako pominięte, ponieważ nie dostarczają pomiaru prędkości. Zmiana pojazdu zmienia zakres podsumowania.

Dystans pochodzi wyłącznie z poprawnych ciągłych odcinków po istniejącej filtracji GPS. Odrzucony punkt, jawna przerwa lub przerwa pomiaru ponad 30 sekund rozdzielają odcinki. Pojedynczy poprawny punkt nie daje dystansu; para poprawnych punktów postoju daje zmierzone zero. Pokazujemy liczbę tras bez pomiaru dystansu.

„Czas poprawnego śladu” to suma czasu między kolejnymi przyjętymi punktami w tych samych odcinkach, podzielona przez sumę pełnych zapisanych czasów przejazdów. Pełny czas obejmuje przerwy. „Czas z pomiarem prędkości” uwzględnia tylko pary z obiema zmierzonymi prędkościami w odstępie od 1 do 10 sekund. Te same pary kwalifikują się do istniejącej heurystyki przyspieszeń i hamowań. Pokazujemy procenty i czasy w minutach; nie odtwarzamy przerw.

Średnia prędkość podsumowania to suma dystansów poprawnych odcinków podzielona przez sumę ich czasów. Nie jest to średnia średnich tras ani średnia obejmująca przerwy. Średnie w szczegółach poszczególnych tras nadal obejmują ich cały czas i mają odpowiednią etykietę.

Zdarzenia korzystają z istniejących progów GPS: przyspieszenie co najmniej 2,5 m/s² i hamowanie co najwyżej −3 m/s². Kolejne próbki jednego zdarzenia liczą się jako jeden epizod. Brak kwalifikujących par to „—”, a zmierzone zero zdarzeń pozostaje zerem. Liczba tras ze zmierzonymi zdarzeniami i czas kwalifikujących par pokazują zakres dowodów. Mało zdarzeń przy małym pokryciu nie świadczy o płynnej jeździe. Nie nadajemy arbitralnej punktacji Eco ani oceny bezpieczeństwa.

Dane pozostają na urządzeniu. Nie dodajemy uprawnień ani automatycznego śledzenia w tle; rejestrator działa przy otwartej aplikacji. Progi wymagają sprawdzenia na prawdziwym telefonie i drodze. Ta zmiana źródłowa powstała po 0.6.1/build 9 i nie jest obecna w istniejących pakietach tej wersji.
