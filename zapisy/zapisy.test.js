const test = require('node:test');
const assert = require('node:assert');
const { utworzWarsztat, zapisz, anuluj, wolneMiejsca } = require('./zapisy.js');

test('zapis zmniejsza liczbę wolnych miejsc', () => {
  const w = utworzWarsztat('Git', 12);
  assert.strictEqual(zapisz(w, 'Ola'), 'Zapisano: Ola');
  assert.strictEqual(wolneMiejsca(w), 11);
});

test('nowy warsztat ma wszystkie miejsca wolne', () => {
  const w = utworzWarsztat('HTML', 16);
  assert.strictEqual(wolneMiejsca(w), 16);
});

test('nie można anulować cudzego zapisu ani zwolnić jego miejsca', () => {
  const w = utworzWarsztat('Git', 2);
  zapisz(w, 'Ola');
  zapisz(w, 'Jan');
  assert.strictEqual(anuluj(w, 'Ola', 'Jan'), 'Nie możesz anulować cudzego zapisu.');
  assert.deepStrictEqual(w.uczestnicy, ['Ola', 'Jan']);
  assert.strictEqual(wolneMiejsca(w), 0);
});

test('można anulować własny zapis i zwolnić jedno miejsce', () => {
  const w = utworzWarsztat('Git', 2);
  zapisz(w, 'Ola');
  zapisz(w, 'Jan');
  assert.strictEqual(anuluj(w, 'Ola', 'Ola'), 'Anulowano: Ola');
  assert.deepStrictEqual(w.uczestnicy, ['Jan']);
  assert.strictEqual(wolneMiejsca(w), 1);
});

test('anulowanie własnego nieistniejącego zapisu nie zmienia listy', () => {
  const w = utworzWarsztat('Git', 2);
  assert.strictEqual(anuluj(w, 'Ola', 'Ola'), 'Nie ma takiego zapisu.');
  assert.deepStrictEqual(w.uczestnicy, []);
  assert.strictEqual(wolneMiejsca(w), 2);
});

test('brak tożsamości anulującego nie pozwala usunąć zapisu', () => {
  const w = utworzWarsztat('Git', 2);
  zapisz(w, 'Ola');
  assert.strictEqual(anuluj(w, 'Ola'), 'Nie możesz anulować cudzego zapisu.');
  assert.deepStrictEqual(w.uczestnicy, ['Ola']);
});

test('pusta lub nieprawidłowa tożsamość nie uprawnia do anulowania', () => {
  for (const osoba of [undefined, null, '', '   ', 123]) {
    const w = utworzWarsztat('Git', 2);
    zapisz(w, osoba);
    assert.strictEqual(anuluj(w, osoba, osoba), 'Nie możesz anulować cudzego zapisu.');
    assert.deepStrictEqual(w.uczestnicy, [osoba]);
    assert.strictEqual(wolneMiejsca(w), 1);
  }
});
