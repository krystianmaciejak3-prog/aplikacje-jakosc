# Średnia ważona ocen

srednia(oceny) liczy średnią ważoną. Każdy element to obiekt { ocena, waga }.

- Wynik: suma (ocena × waga) podzielona przez sumę wag, zaokrąglona do 2 miejsc po przecinku.
- Pusta lista → błąd „Brak ocen.”.
- Ocena musi być liczbą całkowitą od 1 do 6, waga liczbą całkowitą od 1 wzwyż. Inaczej → błąd „Nieprawidłowa ocena lub waga.”.

Przykład: ocena 5 z wagą 3 i ocena 2 z wagą 1 → (15 + 2) / 4 = 4.25.

## Wprowadzone poprawki

- Poprawiono wzór średniej ważonej.
- Dodano walidację ocen i wag.
- Dodano obsługę pustej listy ocen.
- Dodano obsługę nieprawidłowych danych.
- Rozszerzono zestaw z 1 do 10 testów.

## Wyniki testów

- Liczba testów: 10
- Zaliczone: 10
- Niezaliczone: 0
- Wynik: 100%
- Czas wykonania: 146,66 ms

## Uruchomienie testów

W folderze srednia wykonaj polecenie:

    node --test srednia.test.js

## Technologie

- JavaScript
- Node.js
- Testy jednostkowe
- Walidacja danych
- Obsługa wyjątków

## Podsumowanie

Wszystkie 10 testów modułu zostało zaliczonych.
Potwierdzono poprawność obliczeń oraz obsługi
sprawdzonych przypadków błędnych i granicznych.
