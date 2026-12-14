const test = require('node:test');
const assert = require('node:assert');
const { utworzWarsztat, zapisz, anuluj, wolneMiejsca } = require('./zapisy.js');

test('zapis zmniejsza liczbe wolnych miejsc', () => {
    const w = utworzWarsztat('Git', 12);
    assert.strictEqual(zapisz(w, 'Ola'), 'Zapisano: Ola');
    assert.strictEqual(wolneMiejsca(w), 11);
});

test('nowy warsztat ma wszystkie miejsca wolne', () => {
    const w = utworzWarsztat('HTML', 16);
    assert.strictEqual(wolneMiejsca(w), 16);
});

test('nie mozna anulowac cudzego zapisu ani zwolnic jego miejsca', () => {
    const w = utworzWarsztat('Git', 2);
    zapisz(w, 'Ola');
    zapisz(w, 'Jan');
    assert.strictEqual(anuluj(w, 'Ola', 'Jan'), 'Nie możesz anulować cudzego zapisu.');
    assert.deepStrictEqual(w.uczestnicy, ['Ola', 'Jan']);
    assert.strictEqual(wolneMiejsca(w), 0);
});

test('mozna anulowac wlasny zapis i zwolnic jedno miejsce', () => {
    const w = utworzWarsztat('Git', 2);
    zapisz(w, 'Ola');
    zapisz(w, 'Jan');
    assert.strictEqual(anuluj(w, 'Ola', 'Ola'), 'Anulowano: Ola');
    assert.deepStrictEqual(w.uczestnicy, ['Jan']);
    assert.strictEqual(wolneMiejsca(w), 1);
});

test('anulowanie nieistniejacego zapisu nie zmienia listy', () => {
    const w = utworzWarsztat('Git', 2);
    assert.strictEqual(anuluj(w, 'Ola', 'Ola'), 'Nie ma takiego zapisu.');
    assert.deepStrictEqual(w.uczestnicy, []);
    assert.strictEqual(wolneMiejsca(w), 2);
});

test('brak tozsamosci anulujacego nie pozwala usunac zapisu', () => {
    const w = utworzWarsztat('Git', 2);
    zapisz(w, 'Ola');
    assert.strictEqual(anuluj(w, 'Ola'), 'Nie możesz anulować cudzego zapisu.');
    assert.deepStrictEqual(w.uczestnicy, ['Ola']);
});

test('nieprawidlowa tozsamosc nie uprawnia do anulowania', () => {
    for (const osoba of [undefined, null, '', ' ', 123]) {
        const w = utworzWarsztat('Git', 2);
        zapisz(w, osoba);
        assert.strictEqual(anuluj(w, osoba, osoba), 'Nie możesz anulować cudzego zapisu.');
        assert.deepStrictEqual(w.uczestnicy, [osoba]);
        assert.strictEqual(wolneMiejsca(w), 1);
    }
});

// Nowe testy automatyczne

test('nie mozna przekroczyc limitu miejsc', () => {
    const w = utworzWarsztat('Git', 1);
    zapisz(w, 'Ola');
    assert.strictEqual(zapisz(w, 'Jan'), 'Brak miejsc.');
    assert.deepStrictEqual(w.uczestnicy, ['Ola']);
    assert.strictEqual(wolneMiejsca(w), 0);
});

test('nie mozna zapisac tej samej osoby dwa razy', () => {
    const w = utworzWarsztat('Git', 3);
    zapisz(w, 'Ola');
    assert.strictEqual(zapisz(w, 'Ola'), 'Ta osoba jest już zapisana.');
    assert.deepStrictEqual(w.uczestnicy, ['Ola']);
    assert.strictEqual(wolneMiejsca(w), 2);
});

test('limit musi byc dodatnia liczba calkowita', () => {
    for (const limit of [0, -1, 1.5, '5', null, undefined]) {
        assert.throws(
            () => utworzWarsztat('Git', limit),
            /Limit musi być dodatnią liczbą całkowitą/
        );
    }
});
