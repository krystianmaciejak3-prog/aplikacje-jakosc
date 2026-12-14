const test = require('node:test');
const assert = require('node:assert/strict');
const { sprawdzHaslo } = require('./haslo.js');

test('poprawne haslo', () => {
    assert.deepEqual(sprawdzHaslo('Test1234'), []);
});

test('haslo z polskimi literami', () => {
    assert.deepEqual(sprawdzHaslo('Żółć1234'), []);
});

test('haslo ma dokladnie 8 znakow', () => {
    assert.deepEqual(sprawdzHaslo('Abc12345'), []);
});

test('haslo jest za krotkie', () => {
    assert.deepEqual(sprawdzHaslo('Ab123'), [
        'Hasło musi mieć co najmniej 8 znaków.'
    ]);
});

test('brak wielkiej litery', () => {
    assert.deepEqual(sprawdzHaslo('test1234'), [
        'Hasło musi zawierać wielką literę.'
    ]);
});

test('brak malej litery', () => {
    assert.deepEqual(sprawdzHaslo('TEST1234'), [
        'Hasło musi zawierać małą literę.'
    ]);
});

test('brak cyfry', () => {
    assert.deepEqual(sprawdzHaslo('Testabcd'), [
        'Hasło musi zawierać cyfrę.'
    ]);
});

test('puste haslo', () => {
    assert.deepEqual(sprawdzHaslo(''), [
        'Hasło musi mieć co najmniej 8 znaków.',
        'Hasło musi zawierać wielką literę.',
        'Hasło musi zawierać cyfrę.',
        'Hasło musi zawierać małą literę.'
    ]);
});

test('haslo nie jest tekstem', () => {
    for (const wartosc of [12345678, null, undefined, [], {}]) {
        assert.throws(() => sprawdzHaslo(wartosc),
            /Hasło musi być tekstem/);
    }
});

test('haslo zawiera tylko cyfry', () => {
    assert.deepEqual(sprawdzHaslo('12345678'), [
        'Hasło musi zawierać wielką literę.',
        'Hasło musi zawierać małą literę.'
    ]);
});
