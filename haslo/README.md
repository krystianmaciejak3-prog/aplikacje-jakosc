# Sprawdzanie hasła

sprawdzHaslo(haslo) zwraca listę problemów. Pusta lista oznacza, że hasło jest dobre.

Wymagania:
- co najmniej 8 znaków → „Hasło musi mieć co najmniej 8 znaków.”,
- co najmniej jedna wielka litera (także polska, np. Ł, Ż) → „Hasło musi zawierać wielką literę.”,
- co najmniej jedna mała litera (także polska) → „Hasło musi zawierać małą literę.”,
- co najmniej jedna cyfra → „Hasło musi zawierać cyfrę.”,
- gdy hasło nie jest tekstem → błąd „Hasło musi być tekstem.”.

Kolejność komunikatów: długość, wielka litera, cyfra, mała litera.

## Wprowadzone poprawki

- Obsługa polskich znaków.
- Walidacja typu danych.
- Zastosowanie wyrażeń regularnych.
- Dodanie 10 testów automatycznych.

## Wyniki testów

- Liczba testów: 10
- Zaliczone: 10
- Niezaliczone: 0
- Wynik: 100%
- Czas wykonania: 149,69 ms

## Uruchomienie testów

W folderze haslo wykonaj polecenie:

    node --test haslo.test.js

## Technologie

- JavaScript
- Node.js
- Testy jednostkowe
- Wyrażenia regularne

## Ograniczenia

Moduł sprawdza zgodność hasła z wymaganiami
ćwiczenia, a nie jego pełne bezpieczeństwo.
