const test = require('node:test');
const assert = require('node:assert/strict');
const { srednia } = require('./srednia.js');

test('srednia z trzech ocen', () => {
    const oceny = [
        { ocena: 5, waga: 1 },
        { ocena: 4, waga: 1 },
        { ocena: 3, waga: 1 }
    ];
    assert.strictEqual(srednia(oceny), 4);
});

test('srednia wazona', () => {
    assert.strictEqual(srednia([
        { ocena: 5, waga: 3 },
        { ocena: 2, waga: 1 }
    ]), 4.25);
});

test('zaokraglenie do dwoch miejsc', () => {
    assert.strictEqual(srednia([
        { ocena: 5, waga: 2 },
        { ocena: 4, waga: 1 }
    ]), 4.67);
});

test('jedna ocena', () => {
    assert.strictEqual(srednia([
        { ocena: 6, waga: 3 }
    ]), 6);
});

test('pusta lista ocen', () => {
    assert.throws(() => srednia([]), /Brak ocen/);
});

test('ocena poza zakresem', () => {
    for (const ocena of [0, 7, -1]) {
        assert.throws(() => srednia([
            { ocena, waga: 1 }
        ]), /Nieprawidłowa ocena lub waga/);
    }
});

test('nieprawidlowa waga', () => {
    for (const waga of [0, -1, 1.5]) {
        assert.throws(() => srednia([
            { ocena: 5, waga }
        ]), /Nieprawidłowa ocena lub waga/);
    }
});

test('ocena nie jest liczba calkowita', () => {
    for (const ocena of [3.5, '5', NaN]) {
        assert.throws(() => srednia([
            { ocena, waga: 1 }
        ]), /Nieprawidłowa ocena lub waga/);
    }
});

test('nieprawidlowe dane wejsciowe', () => {
    for (const dane of [null, undefined, {}, 'tekst']) {
        assert.throws(() => srednia(dane),
            /Nieprawidłowa ocena lub waga/);
    }
});

test('brak oceny lub wagi', () => {
    for (const element of [{}, null, { ocena: 5 }, { waga: 2 }]) {
        assert.throws(() => srednia([element]),
            /Nieprawidłowa ocena lub waga/);
    }
});
