# Lekcja 07 – Bezpieczeństwo AI
## Odpowiedzi na pytania rekrutacyjne

### Pytanie 2. Jak przechowujesz klucz API w projekcie?

Klucz API służy do uwierzytelniania aplikacji w zewnętrznej usłudze. Nie wpisuję go bezpośrednio do kodu ani nie publikuję na GitHubie.

W aplikacjach serwerowych przechowuję klucze w zmiennych środowiskowych lub bezpiecznym menedżerze sekretów.

Przykład: W projekcie kolo-warsztaty dodałem plik .gitignore, który wyklucza pliki .env i inne pliki zawierające potencjalne sekrety.

### Pytanie 3. Klucz API trafił do publicznego repozytorium. Co robisz?

Najpierw unieważniam ujawniony klucz u dostawcy i generuję nowy. Następnie usuwam sekret z kodu i sprawdzam historię Git, ponieważ usunięcie go z aktualnego pliku nie usuwa wcześniejszych commitów.

Przykład: Podczas pracy nad kolo-warsztaty sprawdzałem historię Git i skonfigurowałem .gitignore, aby ograniczyć ryzyko przyszłych wycieków.

Na końcu sprawdzam, czy klucz nie został wykorzystany przez nieuprawnione osoby.

### Pytanie 5. Co to jest excessive agency i jak go ograniczyć?

Excessive agency oznacza sytuację, w której agent AI ma więcej uprawnień, niż potrzebuje do wykonania zadania.

Ograniczam to przez stosowanie minimalnych uprawnień, trybu tylko do odczytu i zatwierdzanie ważnych operacji.

Przykład: Podczas przeglądu aplikacje-jakosc najpierw poleciłem Codex tylko sprawdzić kod, bez modyfikowania plików. Dopiero po analizie zleciliśmy poprawki i sprawdziliśmy je testami Node.js.