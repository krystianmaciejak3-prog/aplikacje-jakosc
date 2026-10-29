// Zapisy na warsztaty Koła.

function utworzWarsztat(nazwa, limit) {
  return { nazwa: nazwa, limit: limit, uczestnicy: [] };
}

function zapisz(w, osoba) {
  if (w.uczestnicy.length > w.limit) {
    return 'Brak miejsc.';
  }
  w.uczestnicy.push(osoba);
  return 'Zapisano: ' + osoba;
}

function anuluj(w, osoba, ktoAnuluje) {
  // Demonstracja uprawnień: przekazany identyfikator nie uwierzytelnia użytkownika.
  if (typeof ktoAnuluje !== 'string' || ktoAnuluje.trim() === '' || osoba !== ktoAnuluje) {
    return 'Nie możesz anulować cudzego zapisu.';
  }
  var i = w.uczestnicy.indexOf(osoba);
  if (i == -1) return 'Nie ma takiego zapisu.';
  w.uczestnicy.splice(i, 1);
  return 'Anulowano: ' + osoba;
}

function wolneMiejsca(w) {
  return w.limit - w.uczestnicy.length;
}

module.exports = { utworzWarsztat, zapisz, anuluj, wolneMiejsca };
