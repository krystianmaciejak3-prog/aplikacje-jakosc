# Zapisy na warsztaty Koła

Moduł obsługuje zapisy na jeden warsztat. Wymagania (z opisu aplikacji Koło z lekcji 2):

- utworzWarsztat(nazwa, limit): limit musi być dodatnią liczbą całkowitą. W przeciwnym razie funkcja rzuca błąd „Limit musi być dodatnią liczbą całkowitą.”.
- zapisz(warsztat, osoba):
  - gdy brak wolnych miejsc → „Brak miejsc.”,
  - gdy osoba jest już zapisana → „Ta osoba jest już zapisana.”,
  - w przeciwnym razie → „Zapisano: <osoba>”.
- anuluj(warsztat, osoba, ktoAnuluje):
  - można anulować tylko własny zapis; inaczej → „Nie możesz anulować cudzego zapisu.”,
  - gdy osoby nie ma na liście → „Nie ma takiego zapisu.”,
  - w przeciwnym razie → „Anulowano: <osoba>” (zwalnia się jedno miejsce).
- wolneMiejsca(warsztat): limit minus liczba zapisanych.

Uruchom testy: node --test

## Demonstracyjna kontrola uprawnień

Projekt nie ma systemu logowania. Funkcja `anuluj` porównuje `osoba` z
`ktoAnuluje` i odmawia anulowania przy różnicy, braku tożsamości albo
tożsamości innej niż niepusty tekst. Odmowa nie zmienia zapisów.

To rozwiązanie demonstracyjne i nie zapewnia rzeczywistego uwierzytelniania:
wywołujący może podać cudzą tożsamość w obu argumentach. W rzeczywistej
aplikacji tożsamość anulującego musi pochodzić ze zweryfikowanej sesji po
stronie serwera, a porównanie powinno używać unikalnych identyfikatorów
użytkowników zamiast imion.
